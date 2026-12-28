# shade.design — VPS deploy

The VPS layout this setup is built for:

| Item          | Where                                                                        |
| ------------- | ---------------------------------------------------------------------------- |
| Reverse proxy | `proxy-nginx` container, network `web`, config in `/opt/infra/proxy/conf.d/` |
| SSL           | certbot volumes `proxy_letsencrypt`, `proxy_certbot-webroot`                 |
| Database      | `shared-postgres` container (PostgreSQL 16), network `dbnet`                 |
| App           | `shade_app` container (this repo), folder `/opt/apps/shade`                  |

> ⚠️ Before reloading the proxy, always run `docker exec proxy-nginx nginx -t` first.
> A broken config can take down **every** site on this server.

## 1. DNS

Ask the domain provider to set:

- `A  @    → 76.13.188.204`
- `A  www  → 76.13.188.204`

Do not change MX (email) records. Check from the VPS: `getent hosts shade.design`

## 2. Database (in shared-postgres)

Check that `shared-postgres` is on the `dbnet` network (the app reaches it there):

```bash
docker inspect shared-postgres --format '{{range $k,$v := .NetworkSettings.Networks}}{{$k}} {{end}}'
```

Pick a strong password and replace `STRONG_PASSWORD`:

```bash
docker exec -i shared-postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d postgres' <<'SQL'
CREATE USER shade WITH PASSWORD 'STRONG_PASSWORD';
CREATE DATABASE shade OWNER shade;
SQL
```

## 3. App

The server holds no source code — like the other apps, it runs a prebuilt image
from `ghcr.io/nurulpro/shade-app` (built by GitHub Actions, see below).

`/opt/apps/shade/` contains only:

- `docker-compose.yml` — this repo's `compose.yaml` without the `build: .` line
- `.env` — from `.env.docker.example`, with `DB_PASSWORD` (step 2) and
  `APP_KEY` (`base64:` + `openssl rand -base64 32`) filled in, `chmod 600`

```bash
cd /opt/apps/shade
docker compose pull && docker compose up -d
docker logs --tail 30 shade_app   # look for "Running migrations ... DONE"
```

## 4. Proxy — HTTP first

Copy `deploy/proxy/shade.design.http-only.conf` to
`/opt/infra/proxy/conf.d/shade.design.conf`, then:

```bash
docker exec proxy-nginx nginx -t && docker exec proxy-nginx nginx -s reload
```

Open http://shade.design — the login page should appear (DNS must be pointing here).

## 5. SSL certificate

Replace `YOUR_EMAIL`:

```bash
docker run --rm \
  -v proxy_letsencrypt:/etc/letsencrypt \
  -v proxy_certbot-webroot:/var/www/certbot \
  certbot/certbot certonly --webroot -w /var/www/certbot \
  -d shade.design -d www.shade.design \
  --email YOUR_EMAIL --agree-tos --no-eff-email
```

## 6. Proxy — switch to HTTPS

Copy `deploy/proxy/shade.design.conf` over
`/opt/infra/proxy/conf.d/shade.design.conf`, then:

```bash
docker exec proxy-nginx nginx -t && docker exec proxy-nginx nginx -s reload
```

Open https://shade.design

## Updating later (automatic)

`.github/workflows/deploy.yml` runs after the **tests** workflow passes on `main`:
builds the image → pushes to ghcr → SSHes to the VPS → `docker compose pull && up -d`.
Migrations run automatically when the container starts.

Repository secrets required (GitHub → Settings → Secrets and variables → Actions):

| Secret        | Value                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `VPS_HOST`    | `76.13.188.204`                                                                                      |
| `VPS_USER`    | `deploy`                                                                                             |
| `VPS_SSH_KEY` | the **private** key (`~/.ssh/id_ed25519`, the one whose `.pub` is in the server's `authorized_keys`) |

Manual deploy: GitHub → Actions → deploy → Run workflow.

## Useful

```bash
docker logs --tail 100 shade_app            # app logs
docker exec -it shade_app php artisan tinker
cd /opt/apps/shade && docker compose restart
```

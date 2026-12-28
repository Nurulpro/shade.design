# syntax=docker/dockerfile:1

# Production image: PHP-FPM + Nginx (serversideup/php), listens on port 8080.
FROM serversideup/php:8.4-fpm-nginx AS base
USER root
RUN install-php-extensions intl
USER www-data
WORKDIR /var/www/html

# ---- PHP dependencies ----
FROM base AS vendor
COPY --chown=www-data:www-data composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --no-scripts --no-autoloader

# ---- Frontend build (Wayfinder needs PHP to generate route helpers) ----
FROM vendor AS assets
USER root
COPY --from=node:24-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:24-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm
USER www-data
ENV npm_config_cache=/tmp/.npm
COPY --chown=www-data:www-data package.json .npmrc ./
# No package-lock.json yet: commit one and switch this to `npm ci` for reproducible builds
RUN npm install --no-audit --no-fund
COPY --chown=www-data:www-data . .
RUN mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && composer dump-autoload --no-dev --optimize \
    && npm run build

# ---- Final image ----
FROM base AS production
ENV PHP_OPCACHE_ENABLE=1
COPY --chown=www-data:www-data . .
COPY --chown=www-data:www-data --from=assets /var/www/html/vendor ./vendor
COPY --chown=www-data:www-data --from=assets /var/www/html/bootstrap/cache ./bootstrap/cache
COPY --chown=www-data:www-data --from=assets /var/www/html/public/build ./public/build
RUN mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views \
    storage/logs storage/app/public

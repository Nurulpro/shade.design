import { Photo } from './photo';

const principles = [
    [
        'Identity first',
        'The space speaks the brand’s language through material, form and light.',
    ],
    [
        'Functional zoning',
        'Reception, workspace and display areas flow together as one experience.',
    ],
    [
        'Material consistency',
        'A curated palette of finishes ties every zone into a single narrative.',
    ],
];

export function Commercial() {
    return (
        <section id="commercial" className="bg-espresso text-bone">
            <div className="relative isolate flex min-h-[70svh] items-end overflow-hidden">
                <Photo
                    name="lobby"
                    alt="Reception lobby with a timber slat ceiling and dark marble counter"
                    className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-espresso via-espresso/45 to-espresso/10" />
                <div className="landing-wrap pt-40 pb-12">
                    <h2 className="max-w-[16ch] landing-title">
                        Commercial spaces that carry the brand
                    </h2>
                    <p className="mt-5 text-lg text-bone/90">
                        Offices, showrooms, retail and exhibition spaces.
                    </p>
                </div>
            </div>
            <div className="landing-wrap pt-10 pb-20 lg:pt-16 lg:pb-32">
                <div className="grid gap-x-12 gap-y-8 md:grid-cols-3">
                    {principles.map(([title, text]) => (
                        <div key={title}>
                            <h3 className="font-display text-xl">{title}</h3>
                            <p className="mt-2 text-sand">{text}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-20 grid grid-cols-2 gap-3 lg:mt-28 lg:grid-cols-12 lg:gap-4">
                    <div className="col-span-2 mb-6 flex flex-wrap items-end justify-between gap-4 lg:col-span-12">
                        <h3 className="font-display text-4xl lg:text-5xl">
                            Miele Office
                        </h3>
                        <p className="max-w-sm text-sand">
                            Executive and hospitality spaces in a dark, tailored
                            palette.
                        </p>
                    </div>
                    <Photo
                        name="miele-table"
                        alt="Long ebonised meeting table with bouclé chairs at the Miele office"
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        className="col-span-2 aspect-[3/2] size-full object-cover lg:col-span-7"
                    />
                    <Photo
                        name="miele-meeting"
                        alt="Row of bouclé chairs beneath black pendant lights"
                        className="col-span-2 aspect-[3/2] size-full object-cover lg:col-span-5 lg:aspect-auto lg:h-0 lg:min-h-full"
                    />
                    <Photo
                        name="miele-kitchen"
                        alt="Demonstration kitchen with a white counter and grey bar stools"
                        className="aspect-[4/3] size-full object-cover lg:col-span-5"
                    />
                    <Photo
                        name="miele-lounge"
                        alt="Sculpted lounge chairs beside sheer curtains"
                        className="aspect-[4/3] size-full object-cover lg:col-span-7 lg:aspect-auto lg:h-0 lg:min-h-full"
                    />
                </div>

                <div className="mt-20 grid gap-x-4 gap-y-12 md:grid-cols-2 lg:mt-28">
                    <Project
                        name="portugal"
                        title="Portugal pavilion"
                        text="Exhibition stand built with bamboo, woven panels and azulejo tile patterns."
                    />
                    <Project
                        name="grocery"
                        title="Fresh food market"
                        text="Retail interior with timber stalls, crates and a butcher’s counter."
                    />
                    <Project
                        name="workspace"
                        title="Open workspace"
                        text="Shared desks divided by low planters instead of partitions."
                    />
                    <Project
                        name="office"
                        title="Private offices"
                        text="Glass fronts, black frames and a deep red accent wall."
                    />
                </div>
            </div>
        </section>
    );
}

function Project(props: { name: string; title: string; text: string }) {
    return (
        <figure>
            <Photo
                name={props.name}
                alt={props.title}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-4">
                <span className="font-display text-xl">{props.title}</span>
                <span className="mt-1 block max-w-md text-sand">
                    {props.text}
                </span>
            </figcaption>
        </figure>
    );
}

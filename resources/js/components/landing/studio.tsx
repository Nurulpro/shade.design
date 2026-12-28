import { fees, leaders, moods, services, steps, team } from './data';
import { Photo } from './photo';

export function About() {
    return (
        <section id="about" className="bg-plaster text-espresso">
            <div className="grid lg:grid-cols-2">
                <div className="flex flex-col justify-center landing-inset py-20 lg:py-32">
                    <h2 className="landing-title">
                        A space is never just walls and furniture
                    </h2>
                    <div className="mt-8 max-w-xl space-y-5 text-lg text-espresso/85">
                        <p>
                            It is where families build memories and businesses
                            build futures. We design interiors that reflect the
                            personality and lifestyle of the people who use
                            them.
                        </p>
                        <p>
                            Our team brings innovation and practicality
                            together, with close attention to detail from
                            concept to completion.
                        </p>
                    </div>
                    <p className="mt-12 flex max-w-xl items-center gap-6 border-t border-espresso/25 pt-8">
                        <span className="font-display text-6xl text-clay">
                            4+
                        </span>
                        <span>
                            years of experience, with timely delivery and
                            cost-effective solutions tailored to each client
                        </span>
                    </p>
                </div>
                <Photo
                    name="light"
                    alt="Window light falling across a cream wall, with a chair and a vase"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-[70vw] w-full object-cover object-bottom lg:h-0 lg:min-h-full"
                />
            </div>
        </section>
    );
}

export function Moods() {
    return (
        <section id="moods" className="bg-plaster py-20 text-espresso lg:py-32">
            <div className="landing-wrap">
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
                    <h2 className="landing-title lg:col-span-5">
                        Three moods to begin with
                    </h2>
                    <p className="max-w-xl text-lg text-espresso/85 lg:col-span-7">
                        A palette and a set of materials give every project a
                        starting point. Yours is built from there.
                    </p>
                </div>
                <div className="mt-12 grid gap-x-4 gap-y-14 md:grid-cols-3">
                    {moods.map((mood) => (
                        <article key={mood.name}>
                            <Photo
                                name={mood.image}
                                alt={`Materials from the ${mood.name} mood board`}
                                className="aspect-[4/5] w-full object-cover"
                            />
                            <div aria-hidden="true" className="flex h-14">
                                {mood.palette.map((color) => (
                                    <span
                                        key={color}
                                        className="flex-1"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                            <h3 className="mt-6 font-display text-2xl">
                                {mood.name}
                            </h3>
                            <p className="mt-1 text-clay">{mood.room}</p>
                            <p className="mt-3 max-w-sm text-espresso/85">
                                {mood.materials}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Services() {
    return (
        <section id="services" className="bg-soot py-20 text-bone lg:py-32">
            <div className="landing-wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <Photo
                    name="house"
                    alt="Cutaway model of a three-storey house showing every furnished room"
                    className="mx-auto aspect-[944/884] w-full max-w-lg lg:col-span-5 lg:max-w-none"
                />
                <div className="lg:col-span-7">
                    <h2 className="landing-title">
                        One studio for the whole building
                    </h2>
                    <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                        {services.map((service) => (
                            <li
                                key={service}
                                className="border-t border-bone/20 py-4 text-lg"
                            >
                                {service}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export function Process() {
    return (
        <section id="process" className="bg-linen text-espresso">
            <div className="grid lg:grid-cols-2">
                <div className="landing-inset py-20 lg:py-32">
                    <h2 className="landing-title">
                        Six steps from first meeting to installation
                    </h2>
                    <ol className="mt-12 grid gap-x-10 sm:grid-cols-2">
                        {steps.map(([title, text], index) => (
                            <li
                                key={title}
                                className="flex gap-5 border-t border-espresso/25 py-5"
                            >
                                <span className="font-display text-2xl text-clay">
                                    {index + 1}
                                </span>
                                <span>
                                    <span className="block font-display text-2xl">
                                        {title}
                                    </span>
                                    <span className="mt-1 block text-espresso/85">
                                        {text}
                                    </span>
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
                <Photo
                    name="process"
                    alt="Living room fading from pencil sketch into a finished interior"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-[100vw] w-full object-cover object-bottom lg:h-0 lg:min-h-full"
                />
            </div>
        </section>
    );
}

export function Fees() {
    return (
        <section id="fees" className="bg-umber py-20 text-bone lg:py-28">
            <div className="landing-wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
                <h2 className="landing-title lg:col-span-5">
                    Transparent, flexible fees
                </h2>
                <dl className="lg:col-span-7">
                    {fees.map(([title, text]) => (
                        <div
                            key={title}
                            className="grid gap-x-8 gap-y-1 border-t border-bone/20 py-6 sm:grid-cols-2"
                        >
                            <dt className="font-display text-2xl">{title}</dt>
                            <dd className="text-sand">{text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export function Team() {
    return (
        <section id="team" className="bg-plaster py-20 text-espresso lg:py-32">
            <div className="landing-wrap">
                <h2 className="max-w-[14ch] landing-title">
                    The people behind the work
                </h2>
                <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
                    {leaders.map((leader) => (
                        <figure key={leader.name}>
                            <Photo
                                name={leader.image}
                                alt={leader.name}
                                className="aspect-[4/5] w-full max-w-[314px] object-cover"
                            />
                            <blockquote className="mt-6 max-w-[22ch] font-display text-2xl leading-snug">
                                “{leader.quote}”
                            </blockquote>
                            <figcaption className="mt-5">
                                {leader.name}
                                <span className="block text-clay">
                                    {leader.role}
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <ul className="mt-16 grid gap-x-10 gap-y-6 border-t border-espresso/25 pt-10 sm:grid-cols-2 lg:grid-cols-3">
                    {team.map(([name, department, image]) => (
                        <li key={name} className="flex items-center gap-4">
                            <Photo
                                name={image}
                                alt=""
                                className="size-20 shrink-0 object-cover mix-blend-multiply"
                            />
                            <span>
                                {name}
                                <span className="block text-[15px] text-clay">
                                    {department}
                                </span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

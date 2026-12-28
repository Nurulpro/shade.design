import { contact, navigation } from './data';
import { Logo } from './logo';
import { Photo } from './photo';

export function Contact() {
    return (
        <section id="contact" className="bg-soot text-bone">
            <div className="grid lg:grid-cols-2">
                <Photo
                    name="contact"
                    alt="Open living room and kitchen with a cream corner sofa"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-[80vw] w-full object-cover object-bottom lg:h-0 lg:min-h-full"
                />
                <div className="flex flex-col justify-center landing-inset py-20 lg:py-32">
                    <h2 className="landing-title">Let’s design your space</h2>
                    <p className="mt-6 max-w-md text-lg text-sand">
                        Call us or visit the studio in Gulshan. The first step
                        is a conversation about your brief.
                    </p>
                    <a
                        href={contact.phoneHref}
                        className="mt-10 w-fit font-display text-[clamp(2.25rem,5vw,4rem)] leading-tight text-bronze transition-colors hover:text-bone"
                    >
                        {contact.phone}
                    </a>
                    <address className="mt-8 text-lg not-italic">
                        {contact.address.map((line) => (
                            <span key={line} className="block">
                                {line}
                            </span>
                        ))}
                    </address>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <a href={contact.phoneHref} className="landing-button">
                            Call the studio
                        </a>
                        <a
                            href={contact.mapHref}
                            target="_blank"
                            rel="noreferrer"
                            className="landing-button-quiet"
                        >
                            Get directions
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function SiteFooter() {
    return (
        <footer className="border-t border-bone/15 bg-soot py-10 text-bone">
            <div className="landing-wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
                <Logo />
                <nav
                    aria-label="Footer"
                    className="flex flex-wrap gap-x-6 text-[15px] text-sand"
                >
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="py-2 hover:text-bone"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
                <p className="text-[15px] text-sand">
                    © {new Date().getFullYear()} Shade Design
                </p>
            </div>
        </footer>
    );
}

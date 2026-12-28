import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { contact, navigation } from './data';
import { Logo } from './logo';

export function SiteHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('keydown', onKey);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('keydown', onKey);
        };
    }, []);

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 text-bone transition-colors duration-300',
                scrolled || open ? 'bg-soot' : 'bg-transparent',
            )}
        >
            <div className="landing-wrap flex h-20 items-center justify-between gap-6">
                <a href="#top" aria-label="Shade Design, back to top">
                    <Logo />
                </a>
                <nav aria-label="Main" className="hidden gap-8 lg:flex">
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="py-3 text-[15px] text-bone/80 transition-colors hover:text-bone"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
                <a
                    href={contact.phoneHref}
                    className="hidden border border-bone/50 px-5 py-2.5 text-[15px] transition-colors hover:border-bone hover:bg-bone hover:text-soot lg:block"
                >
                    Contact
                </a>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen(!open)}
                    className="-mr-3 px-3 py-3 lg:hidden"
                >
                    {open ? 'Close' : 'Menu'}
                </button>
            </div>
            <nav
                id="mobile-menu"
                aria-label="Mobile"
                hidden={!open}
                className="landing-wrap h-[calc(100dvh-5rem)] overflow-y-auto pt-6 pb-10 lg:hidden"
            >
                {[
                    ...navigation,
                    { label: 'Contact', href: contact.phoneHref },
                ].map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block border-b border-bone/15 py-4 font-display text-3xl"
                    >
                        {item.label}
                    </a>
                ))}
                <a
                    href={contact.phoneHref}
                    className="mt-8 inline-block py-2 text-bronze"
                >
                    Call {contact.phone}
                </a>
            </nav>
        </header>
    );
}

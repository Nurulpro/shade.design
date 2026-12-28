import { useEffect, useRef } from 'react';
import { contact } from './data';
import { Photo } from './photo';

/** Window panes of light, cut out of a sheet of shade. */
const panes = [0, 1, 2]
    .flatMap((column) =>
        [0, 1].map((row) => {
            const x = 985 + column * 185 - row * 150;
            const y = 165 + row * 390 + column * 34;

            return `M${x} ${y}l165 30l-138 360l-165 -30z`;
        }),
    )
    .join('');

export function Hero() {
    const shade = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const still = window.matchMedia(
            '(prefers-reduced-motion: reduce), (hover: none)',
        );

        if (still.matches) {
            return;
        }

        let frame = 0;
        const onMove = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const x = event.clientX / window.innerWidth - 0.5;
                const y = event.clientY / window.innerHeight - 0.5;

                if (shade.current) {
                    shade.current.style.transform = `translate3d(${x * 5}%, ${y * 4}%, 0)`;
                }
            });
        };

        window.addEventListener('pointermove', onMove, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
        };
    }, []);

    return (
        <section
            id="top"
            className="relative isolate flex h-svh max-h-[1100px] min-h-[620px] overflow-hidden bg-umber text-bone"
        >
            <Photo
                name="hero"
                alt="Low cream sofas against a plaster wall, lit through a window"
                loading="eager"
                fetchPriority="high"
                sizes="(max-aspect-ratio: 20/7) 286vh, 100vw"
                className="absolute inset-0 -z-20 size-full object-cover object-[72%_50%]"
            />
            <div
                ref={shade}
                aria-hidden="true"
                className="absolute -inset-[12%] -z-10 transition-transform duration-1000 ease-out"
            >
                <div className="landing-light size-full">
                    <svg
                        viewBox="0 0 1600 1000"
                        preserveAspectRatio="xMidYMid slice"
                        className="size-full"
                    >
                        <defs>
                            <filter id="shade-soft">
                                <feGaussianBlur stdDeviation="5" />
                            </filter>
                        </defs>
                        <path d={panes} fill="#ffd9a0" opacity="0.16" />
                        <path
                            d={`M-800 -600H2400V1600H-800z${panes}`}
                            fill="#140e0a"
                            fillRule="evenodd"
                            opacity="0.7"
                            filter="url(#shade-soft)"
                        />
                    </svg>
                </div>
            </div>
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-soot/90 via-soot/55 via-55% to-transparent sm:bg-linear-to-r sm:from-soot/60 sm:via-soot/15 sm:to-transparent"
            />
            <div className="landing-wrap flex flex-col justify-end pt-28 pb-12 sm:pb-16">
                <h1 className="max-w-[11ch] font-display text-[clamp(2.75rem,6.4vw,6.25rem)] leading-[1.02] text-balance">
                    Where creativity meets functionality
                </h1>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
                    <p className="max-w-md text-lg text-bone/90">
                        Shade Design is a Dhaka studio for residential and
                        commercial interiors, from first drawing to finished
                        room.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <a href={contact.phoneHref} className="landing-button">
                            Start a project
                        </a>
                        {/* <a href="#residential" className="landing-button-quiet">
                            See our work
                        </a> */}
                    </div>
                </div>
            </div>
        </section>
    );
}

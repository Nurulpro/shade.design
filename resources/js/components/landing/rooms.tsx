import { useState } from 'react';
import { cn } from '@/lib/utils';
import { rooms } from './data';
import { Photo } from './photo';

export function Rooms() {
    const [active, setActive] = useState(0);
    const room = rooms[active];

    return (
        <section
            id="residential"
            className="bg-espresso py-20 text-bone lg:py-32"
        >
            <div className="landing-wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col lg:col-span-5">
                    <h2 className="landing-title">
                        Rooms measured around the people in them
                    </h2>
                    <div
                        role="group"
                        aria-label="Choose a room"
                        className="mt-8 flex flex-wrap gap-x-6 lg:mt-12 lg:flex-col lg:items-start"
                    >
                        {rooms.map((item, index) => (
                            <button
                                key={item.name}
                                type="button"
                                aria-pressed={index === active}
                                onClick={() => setActive(index)}
                                className={cn(
                                    'py-2 text-left font-display text-xl transition-colors lg:text-3xl',
                                    index === active
                                        ? 'text-bronze'
                                        : 'text-bone/60 hover:text-bone',
                                )}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                    <dl
                        aria-live="polite"
                        className="mt-8 hidden lg:mt-auto lg:block"
                    >
                        <Facts facts={room.facts} />
                    </dl>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden bg-umber lg:col-span-7 lg:aspect-[7/8]">
                    {rooms.map((item, index) => (
                        <Photo
                            key={item.name}
                            name={item.image}
                            alt={index === active ? item.alt : ''}
                            aria-hidden={index !== active}
                            sizes="(min-width: 1024px) 55vw, 100vw"
                            className={cn(
                                'absolute inset-0 size-full object-cover transition-opacity duration-700 motion-reduce:transition-none',
                                index === active ? 'opacity-100' : 'opacity-0',
                            )}
                        />
                    ))}
                </div>
                <dl className="lg:hidden">
                    <Facts facts={room.facts} />
                </dl>
            </div>
        </section>
    );
}

function Facts({ facts }: { facts: (typeof rooms)[number]['facts'] }) {
    return facts.map(([value, text]) => (
        <div
            key={value}
            className="grid grid-cols-[8.5rem_1fr] items-baseline gap-4 border-t border-bone/20 py-4"
        >
            <dt className="font-display text-2xl text-bone">{value}</dt>
            <dd className="text-sand">{text}</dd>
        </div>
    ));
}

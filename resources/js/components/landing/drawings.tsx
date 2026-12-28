import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { sheets } from './data';
import { Photo } from './photo';

export function Drawings() {
    const [sheetIndex, setSheetIndex] = useState(0);
    const [spot, setSpot] = useState<number | null>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const sheet = sheets[sheetIndex];

    /** On small screens the drawing is wider than the page: bring the detail into view. */
    const select = (index: number) => {
        const box = scroller.current;
        setSpot(index);

        if (box) {
            box.scrollLeft =
                (sheet.key[index][1] / 100) * box.scrollWidth -
                box.clientWidth / 2;
        }
    };

    return (
        <section id="drawings" className="bg-soot py-20 text-bone lg:py-32">
            <div className="landing-wrap">
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
                    <h2 className="landing-title lg:col-span-5">
                        From drawing to reality
                    </h2>
                    <p className="max-w-xl text-lg text-sand lg:col-span-7">
                        Every surface is drawn, dimensioned and named before
                        anything is built. Pick a detail from the key to find it
                        on the elevation.
                    </p>
                </div>
                <div
                    role="group"
                    aria-label="Choose a drawing"
                    className="mt-10 flex flex-wrap gap-x-8 border-b border-bone/20"
                >
                    {sheets.map((item, index) => (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={index === sheetIndex}
                            onClick={() => {
                                setSheetIndex(index);
                                setSpot(null);
                            }}
                            className={cn(
                                '-mb-px border-b py-3 transition-colors',
                                index === sheetIndex
                                    ? 'border-bronze text-bone'
                                    : 'border-transparent text-bone/60 hover:text-bone',
                            )}
                        >
                            {item.name}
                        </button>
                    ))}
                </div>
                <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-12">
                    <div className="min-w-0 lg:col-span-8">
                        <div ref={scroller} className="overflow-x-auto">
                            <div className="relative min-w-[620px]">
                                <Photo
                                    key={sheet.id}
                                    name={`elevation-${sheet.id}`}
                                    alt={`Dimensioned elevation drawing of the ${sheet.name.toLowerCase()}`}
                                    sizes="(min-width: 1024px) 65vw, 100vw"
                                    className="aspect-[1433/724] w-full"
                                />
                                {spot !== null && (
                                    <span
                                        aria-hidden="true"
                                        className="landing-spot"
                                        style={{
                                            left: `${sheet.key[spot][1]}%`,
                                            top: `${sheet.key[spot][2]}%`,
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                        <ol className="mt-8 grid gap-x-10 sm:grid-cols-2">
                            {sheet.key.map(([label], index) => (
                                <li key={label}>
                                    <button
                                        type="button"
                                        aria-pressed={spot === index}
                                        onClick={() => select(index)}
                                        onFocus={() => select(index)}
                                        onPointerEnter={(event) => {
                                            if (event.pointerType === 'mouse') {
                                                setSpot(index);
                                            }
                                        }}
                                        className={cn(
                                            'flex min-h-12 w-full items-center gap-4 border-t border-bone/15 py-2 text-left transition-colors',
                                            spot === index
                                                ? 'text-bone'
                                                : 'text-sand',
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'flex size-7 shrink-0 items-center justify-center rounded-full border border-bronze text-sm transition-colors',
                                                spot === index
                                                    ? 'bg-bronze text-soot'
                                                    : 'text-bronze',
                                            )}
                                        >
                                            {index + 1}
                                        </span>
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                        <figure>
                            <Photo
                                key={sheet.id}
                                name={sheet.render}
                                alt={`Render of the finished ${sheet.name.toLowerCase()}`}
                                sizes="(min-width: 1024px) 30vw, 100vw"
                                className="aspect-square w-full object-cover"
                            />
                            <figcaption className="mt-3 text-sm text-sand">
                                As designed, render
                            </figcaption>
                        </figure>
                        <figure>
                            <Photo
                                key={sheet.id}
                                name={`plan-${sheet.id}`}
                                alt={`Floor plan of the ${sheet.name.toLowerCase()}`}
                                className="aspect-[724/519] w-full"
                            />
                            <figcaption className="mt-3 text-sm text-sand">
                                Illustrative plan, {sheet.size}
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    );
}

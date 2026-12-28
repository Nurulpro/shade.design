import type { ComponentProps } from 'react';
import widths from '../../../images/landing/widths.json';

const files = import.meta.glob<string>('../../../images/landing/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
});

const url = (name: string) => files[`../../../images/landing/${name}.webp`];

export type PhotoName = keyof typeof widths;

type Props = Omit<ComponentProps<'img'>, 'src' | 'srcSet'> & {
    name: string;
    alt: string;
};

/** A portfolio image, with the 800px version offered to small screens. */
export function Photo({ name, sizes = '100vw', ...props }: Props) {
    const small = url(`${name}-800`);
    const width = widths[name as PhotoName];

    return (
        <img
            loading="lazy"
            decoding="async"
            sizes={small ? sizes : undefined}
            srcSet={small ? `${small} 800w, ${url(name)} ${width}w` : undefined}
            src={url(name)}
            {...props}
        />
    );
}

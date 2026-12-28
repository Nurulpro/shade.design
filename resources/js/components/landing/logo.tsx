export function Logo() {
    return (
        <span className="flex items-center gap-3">
            <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center gap-1.5 border border-current text-sm"
            >
                S<span className="h-5 w-px bg-current" />D
            </span>
            <span className="font-display text-lg">Shade Design</span>
        </span>
    );
}

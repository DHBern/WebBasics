export type ButtonVariant = 'primary' | 'secondary';

const base =
	'inline-flex items-center justify-center gap-[0.4rem] rounded-[0.65rem] px-4 py-[0.7rem] [font-size:0.875rem] font-[650] no-underline transition-[background-color] duration-[120ms] ease-[ease]';

export function buttonStyles(variant: ButtonVariant): string {
	return variant === 'primary'
		? `${base} button-primary border border-brand bg-brand text-white [&:hover:not(:disabled)]:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50`
		: `${base} button-secondary cursor-pointer border border-control-border bg-white text-ink-muted [&:hover]:bg-[#f1f5f9]`;
}

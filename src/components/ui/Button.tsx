import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "gold" | "bordeaux" | "outline" | "outline-light" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  gold: "btn-gold",
  bordeaux: "btn-bordeaux",
  outline: "btn-outline",
  "outline-light": "btn-outline-light",
  ghost: "btn-ghost",
};
const sizes: Record<ButtonSize, string> = { sm: "px-5 py-2.5 text-[11px]", md: "", lg: "px-9 py-4" };

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  full?: boolean;
  className?: string;
  children: ReactNode;
}
type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = BaseProps & { href: string; target?: string; rel?: string; onClick?: () => void; prefetch?: boolean; disabled?: boolean };

/**
 * The LA EDEL button: rectilinear, tracked capitals, 500 ms luxe easing.
 * Renders a Next link when `href` is given. `loading` shows the monogram pulse
 * and disables interaction.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps | LinkProps>(function Button(props, ref) {
  const { variant = "primary", size = "md", loading = false, full = false, className, children } = props;
  const cls = cn(variants[variant], sizes[size], full && "w-full", loading && "pointer-events-none opacity-70", className);
  const content = loading ? (
    <span className="inline-flex items-center gap-2"><span className="h-3 w-3 animate-breathe rounded-full border border-current" aria-hidden />{children}</span>
  ) : children;
  if ("href" in props && props.href) {
    const { href, target, rel, onClick, prefetch, disabled } = props as LinkProps;
    // A disabled link renders as inert text so it cannot be followed by keyboard or pointer.
    if (disabled) return <span className={cn(cls, "pointer-events-none opacity-50")} aria-disabled="true">{content}</span>;
    return <Link href={href} target={target} rel={rel} onClick={onClick} prefetch={prefetch} className={cls} aria-busy={loading || undefined}>{content}</Link>;
  }
  const rest = Object.fromEntries(Object.entries(props).filter(([k]) => !["href", "variant", "size", "loading", "full", "className", "children"].includes(k))) as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button ref={ref} className={cls} aria-busy={loading || undefined} disabled={loading || rest.disabled} {...rest}>{content}</button>;
});

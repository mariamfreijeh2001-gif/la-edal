import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Tracked-capitals text link with the hairline underline that draws on hover. */
export function TextLink({ href, children, className, tone = "green", onClick }: { href: string; children: ReactNode; className?: string; tone?: "green" | "gold" | "ivory"; onClick?: () => void }) {
  const tones = { green: "text-green", gold: "text-ivory/80 hover:text-ivory", ivory: "text-ivory/80 hover:text-ivory" };
  return <Link href={href} onClick={onClick} className={cn("link-underline caps-sm inline-block", tones[tone], className)}>{children}</Link>;
}

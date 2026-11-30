import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";

export function PageHeader({ eyebrow, title, body, crumbs, tone = "ivory" }: { eyebrow?: string; title: string; body?: string; crumbs?: Array<{ label: string; href?: string }>; tone?: "ivory" | "green" }) {
  const green = tone === "green";
  return (
    <section className={green ? "bg-green text-ivory" : "bg-ivory-deep/60"}>
      <div className="container-edel py-14 lg:py-20">
        {crumbs && <Breadcrumbs items={crumbs} light={green} />}
        <Reveal className="mt-8 max-w-2xl">
          {eyebrow && <p className={`eyebrow ${green ? "text-gold-soft" : ""}`}>{eyebrow}</p>}
          <h1 className={`display-lg mt-4 ${green ? "text-ivory" : "text-green"}`}>{title}</h1>
          {body && <p className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${green ? "text-ivory/80" : "text-stone"}`}>{body}</p>}
        </Reveal>
      </div>
    </section>
  );
}

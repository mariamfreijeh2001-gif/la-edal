import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";

export function PageHeader({ eyebrow, title, body, crumbs, tone = "ivory" }: { eyebrow?: string; title: string; body?: string; crumbs?: Array<{ label: string; href?: string }>; tone?: "ivory" | "green" }) {
  const green = tone === "green";
  return (
    <section className={green ? "bg-green text-ivory" : "bg-ivory"}>
      <div className="container-edel pb-10 pt-6 lg:pb-14 lg:pt-8">
        {crumbs && <Breadcrumbs items={crumbs} light={green} />}
        <Reveal className="mt-10 max-w-2xl">
          {eyebrow && <p className={`eyebrow ${green ? "text-ivory/60" : ""}`}>{eyebrow}</p>}
          <h1 className={`display-lg mt-4 ${green ? "text-ivory" : "text-green"}`}>{title}</h1>
          {body && <p className={`prose-edel mt-5 max-w-xl ${green ? "text-ivory/80" : "text-stone"}`}>{body}</p>}
        </Reveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

/**
 * The hero of a listing page, in the language of the home hero: one wide
 * campaign photograph, a woman in the dress seen from behind or in profile,
 * composed with the figure whole and the left two-thirds calm. It fills the
 * screen under the header: fitted by height, so the figure is never cut and
 * only the calm sides are trimmed on narrower screens, with the crop kept
 * on the figure. The words sit over the lower edge on a soft green shade.
 * On phones it takes seven-tenths of the screen.
 */
export function ListingHero({ image, imagePhone, eyebrow, title, body, crumbs, focus = "50%", count }: {
  image: string;
  /** A portrait photograph for phones, where the wide image would crop too far; the wide one serves from md. */
  imagePhone?: string;
  eyebrow: string; title: string; body?: string; crumbs: { label: string; href?: string }[];
  /** Where the figure stands across the width, so a narrower screen crops toward her: "50%" centred, "78%" to the right. */
  focus?: "50%" | "78%"; count?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-green-deep text-ivory">
      <div className="relative h-[70svh] min-h-[480px] w-full md:h-[calc(100svh-108px)] md:min-h-[560px]">
        <Image src={image} alt="" fill priority sizes="100vw" className={cn("object-cover", focus === "78%" ? "object-[78%_50%]" : "object-[50%_50%]", imagePhone && "max-md:hidden")} />
        {imagePhone && <Image src={imagePhone} alt="" fill priority sizes="100vw" className="object-cover object-[50%_30%] md:hidden" />}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-deep/80 via-green-deep/20 to-transparent sm:via-green-deep/10" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-edel pb-8 md:pb-12">
            <div className="max-md:hidden"><Breadcrumbs light items={crumbs} /></div>
            <div className="md:mt-6 md:flex md:items-end md:justify-between md:gap-10">
              <div className="max-w-2xl">
                <p className="eyebrow text-ivory/70">{eyebrow}</p>
                <h1 className="display-xl mt-2 text-ivory">{title}</h1>
                {count && <p className="caps-xs mt-3 text-ivory/70">{count}</p>}
              </div>
              {body && <p className="prose-edel mt-4 max-w-md text-ivory/85 max-md:line-clamp-2 md:mt-0">{body}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

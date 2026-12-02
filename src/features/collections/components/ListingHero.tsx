import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

/**
 * The hero of a listing page, in the language of the home hero: one wide
 * photograph composed with air above and floor below, full-bleed, 7:3 where
 * the screen allows and capped at three-quarters of the screen's height, so
 * the dresses stay whole on a laptop, a wide monitor or a tablet; the words
 * sit over its lower edge on a soft green shade. On phones the same
 * photograph fills a 4:5 frame, focused on the dresses.
 */
export function ListingHero({ image, eyebrow, title, body, crumbs, focus = "50%", count }: {
  image: string; eyebrow: string; title: string; body?: string; crumbs: { label: string; href?: string }[];
  /** Where the dresses stand across the width, for the phone's crop: "50%" centred, "78%" to the right. */
  focus?: "50%" | "78%"; count?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-green-deep text-ivory">
      <div className="relative aspect-[4/5] w-full sm:aspect-[7/3] sm:max-h-[76svh] sm:min-h-[440px]">
        <Image src={image} alt="" fill priority sizes="100vw" className={cn("object-cover sm:object-[50%_45%]", focus === "78%" ? "object-[78%_50%]" : "object-[50%_50%]")} />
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

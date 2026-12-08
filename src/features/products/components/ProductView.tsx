"use client";
import { useEffect, useState, type ReactNode } from "react";
import { getColorway } from "@/features/products/catalogue";
import type { Product } from "@/types/index";
import { Gallery } from "@/features/products/components/Gallery";
import { PurchasePanel } from "@/features/products/components/PurchasePanel";

/** Product page body: a 7/5 split, the gallery stacked on the left, the panel sticky on the right; the gallery follows the selected colourway. */
export function ProductView({ product, categoryName, whatsapp, sampleNote, children }: { product: Product; categoryName: string; whatsapp?: string; sampleNote: string; children?: ReactNode }) {
  const [colorSlug, setColorSlug] = useState(product.colorways[0]?.slug ?? product.color.slug);
  // A listing card can send the customer straight to a colour (?colour=slug); read it once the page is on the client so the page stays static.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("colour");
    if (wanted && product.colorways.some((c) => c.slug === wanted)) setColorSlug(wanted);
  }, [product.colorways]);
  const colorway = getColorway(product, colorSlug);
  return (
    <section className="container-edel grid gap-8 pb-8 pt-2 lg:grid-cols-12 lg:gap-6 lg:py-10">
      <div className="lg:col-span-7">
        <Gallery key={colorway.slug} images={colorway.images} sampleNote={sampleNote} />
      </div>
      <div className="lg:col-span-4 lg:col-start-9 lg:sticky lg:top-28 lg:self-start">
        <PurchasePanel product={product} categoryName={categoryName} whatsapp={whatsapp} colorSlug={colorSlug} onColorChange={setColorSlug} />
        {children}
      </div>
    </section>
  );
}

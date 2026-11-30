"use client";
import { useState, type ReactNode } from "react";
import { getColorway } from "@/features/products/catalogue";
import type { Product } from "@/types/index";
import { Gallery } from "@/features/products/components/Gallery";
import { PurchasePanel } from "@/features/products/components/PurchasePanel";

/** Product page body: the gallery follows the selected colourway. */
export function ProductView({ product, categoryName, whatsapp, sampleNote, children }: { product: Product; categoryName: string; whatsapp?: string; sampleNote: string; children?: ReactNode }) {
  const [colorSlug, setColorSlug] = useState(product.colorways[0]?.slug ?? product.color.slug);
  const colorway = getColorway(product, colorSlug);
  return (
    <section className="container-edel grid gap-8 pb-8 pt-2 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-12 xl:gap-24">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Gallery key={colorway.slug} images={colorway.images} sampleNote={sampleNote} />
      </div>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <PurchasePanel product={product} categoryName={categoryName} whatsapp={whatsapp} colorSlug={colorSlug} onColorChange={setColorSlug} />
        {children}
      </div>
    </section>
  );
}

import { describe, expect, it } from "vitest";
import { applyFilters, colorsForSize, colorwayInStock, parseFilters, searchProducts, stockFor } from "@/features/products/catalogue";
import { products } from "@/services/data/seed/products";

const p = products[0];

describe("catalogue helpers", () => {
  it("parses filters from search params with safe defaults", () => {
    const f = parseFilters({ size: "M,XL,bogus", color: "bordeaux", min: "50", max: "abc", sort: "nope" });
    expect(f.sizes).toEqual(["M", "XL"]);
    expect(f.colors).toEqual(["bordeaux"]);
    expect(f.minPrice).toBe(50);
    expect(f.maxPrice).toBeUndefined();
    expect(f.sort).toBe("featured");
  });

  it("sorts by price and filters by size availability", () => {
    const asc = applyFilters(products, { sort: "price-asc" });
    for (let i = 1; i < asc.length; i++) expect(asc[i].price).toBeGreaterThanOrEqual(asc[i - 1].price);
    const s = applyFilters(products, { sizes: ["S"] });
    expect(s.every((x) => x.variants.some((v) => v.size === "S" && v.stock > 0))).toBe(true);
  });

  it("searches names in both languages, ignoring accents", () => {
    expect(searchProducts(products, "elodie").some((x) => x.slug === "elodie-dress")).toBe(true);
    expect(searchProducts(products, p.name.ar.slice(0, 5)).length).toBeGreaterThan(0);
  });

  it("links size availability to the chosen colourway", () => {
    const colour = p.colorways[0].slug;
    const size = p.sizes[0];
    expect(stockFor(p, colour, size)).toBe(p.variants.find((v) => v.colorSlug === colour && v.size === size)?.stock);
    expect(stockFor(p, "no-such-colour", size)).toBe(0);
    expect(colorwayInStock(p, colour)).toBe(p.variants.some((v) => v.colorSlug === colour && v.stock > 0));
    expect(colorsForSize(p, size).every((c) => stockFor(p, c.slug, size) > 0)).toBe(true);
  });
});

import Link from "next/link";
import { Monogram } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="container-edel flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Monogram className="h-14 w-14 text-gold" />
      <h1 className="display-md mt-8 text-green">This page could not be found.</h1>
      <p className="lede mt-4 max-w-md">The page you are looking for may have moved. Discover the collection or return home.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/en/shop" className="btn-primary">Discover the Collection</Link>
        <Link href="/en" className="btn-outline">Home</Link>
      </div>
    </section>
  );
}

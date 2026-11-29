import "./globals.css";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import { Monogram } from "@/components/brand/Logo";

export default function RootNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-ivory text-ink">
        <section className="container-edel flex min-h-screen flex-col items-center justify-center text-center">
          <Monogram className="h-14 w-14 text-gold" />
          <h1 className="display-md mt-8 text-green">This page could not be found.</h1>
          <p className="lede mt-4 max-w-md">The page you are looking for may have moved. Discover the collection or return home.</p>
          <div className="mt-8 flex gap-4"><Link href="/en/shop" className="btn-primary">Discover the Collection</Link><Link href="/en" className="btn-outline">Home</Link></div>
        </section>
      </body>
    </html>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block overflow-hidden rounded-lg border border-imperial/20 bg-rice shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-champagne">
        <Image src={product.image} alt={product.name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-ink">{product.name}</h3>
            <p className="mt-1 text-xs uppercase text-ink/45">{product.englishName}</p>
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-cinnabar" />
        </div>
        <p className="mt-4 text-sm leading-7 text-ink/68">{product.shortDescription}</p>
      </div>
    </Link>
  );
}

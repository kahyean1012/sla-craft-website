import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getProductBySlug, products } from "@/data/products";

type ProductDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductDetailPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {};
  }

  return {
    title: `${product.name} | SLA CRAFT 昇珑艺创`,
    description: product.shortDescription
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="bg-rice px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-cinnabar">
          <ChevronLeft className="h-4 w-4" />
          返回产品系列
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-champagne shadow-soft">
            <Image src={product.image} alt={product.name} fill priority className="object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className="rounded-lg border border-imperial/20 bg-champagne p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase text-cinnabar">{product.englishName}</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">{product.shortDescription}</p>
            <div className="mt-8 rounded-lg bg-rice p-5">
              <p className="font-semibold text-ink">产品寓意</p>
              <p className="mt-3 text-sm leading-7 text-ink/68">{product.meaning}</p>
            </div>
            <div className="mt-6">
              <p className="font-semibold text-ink">制作特点</p>
              <div className="mt-4 grid gap-3">
                {product.details.map((detail) => (
                  <div key={detail} className="flex gap-3 text-sm text-ink/72">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cinnabar" />
                    {detail}
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-sm text-ink/60">适合用途：{product.occasion}</p>
            <div className="mt-8">
              <WhatsAppButton label="询问这款作品" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

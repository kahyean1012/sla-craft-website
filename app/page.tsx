import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { HeroArtwork } from "@/components/HeroArtwork";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { craftProcess, site, steps } from "@/data/site";
import { products } from "@/data/products";

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 8);

  return (
    <>
      <section className="relative bg-rice">
        <HeroArtwork />
        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl pt-10 text-rice">
              <p className="mb-5 inline-flex rounded-full border border-imperial/60 bg-ink/34 px-4 py-2 text-sm font-semibold text-imperial backdrop-blur">
                住家手工制作 · 原创设计 · 限量接单
              </p>
              <h1 className="font-serif text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">{site.name}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-rice/82">{site.tagline}，为供奉、节庆、开业与家宅祈福制作有祝福感的纸艺作品。</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <WhatsAppButton />
                <Link href="/products" className="inline-flex items-center gap-2 rounded-full border border-rice/30 px-5 py-3 text-sm font-semibold text-rice transition hover:bg-rice hover:text-ink">
                  查看产品系列
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-rice px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Brand Story"
            title="把传统祝福，做成可以被珍藏的手作"
            description="SLA CRAFT 昇珑艺创服务 Kajang、Balakong、Cheras、Semenyih 与 Klang Valley。我们坚持住家手工制作，以原创设计和限量排期保留作品的仪式感。"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {["手工", "文化", "祝福"].map((item) => (
              <div key={item} className="rounded-lg border border-imperial/20 bg-champagne p-6">
                <Sparkles className="h-7 w-7 text-cinnabar" />
                <p className="mt-5 font-serif text-2xl font-semibold text-ink">{item}</p>
                <p className="mt-3 text-sm leading-7 text-ink/64">从折制、组合到修整，每一步都围绕寓意和作品完整度。</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-champagne px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Featured" title="热门产品" description="先以静态资料展示系列方向，真实尺寸、排期与客制细节可通过 WhatsApp 确认。" />
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-cinnabar">
              全部产品
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rice px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Meaning" title="不只是摆设，更是祝愿" description="每个系列都从传统寓意出发，搭配金红色系、层次折纸和祝福元素，适合供奉、收藏与赠礼。" />
            <div className="mt-8 grid gap-4">
              {["聚财纳福", "步步高升", "家宅平安", "事业顺遂"].map((meaning) => (
                <div key={meaning} className="flex items-center gap-3 rounded-lg border border-imperial/20 bg-rice p-4">
                  <CheckCircle2 className="h-5 w-5 text-cinnabar" />
                  <span className="font-medium text-ink">{meaning}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-ink p-8 text-rice">
            <p className="font-serif text-3xl font-semibold text-imperial">制作流程</p>
            <div className="mt-8 grid gap-5">
              {craftProcess.map((item, index) => (
                <div key={item} className="flex gap-4 border-b border-rice/12 pb-5 last:border-0 last:pb-0">
                  <span className="font-serif text-2xl text-imperial">{String(index + 1).padStart(2, "0")}</span>
                  <p className="pt-1 text-rice/78">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cinnabar px-4 py-20 text-rice sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading align="center" eyebrow="Order" title="客户订购步骤" description="由于作品为手工排期制作，请尽早联系确认日期。不接急单，是为了让每件作品都有足够时间完成。" />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step} className="rounded-lg border border-rice/18 bg-rice/8 p-6">
                <span className="font-serif text-3xl text-imperial">{index + 1}</span>
                <p className="mt-5 text-sm leading-7 text-rice/84">{step}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <WhatsAppButton label="现在 WhatsApp 询问排期" className="bg-imperial text-ink hover:bg-rice" />
          </div>
        </div>
      </section>
    </>
  );
}

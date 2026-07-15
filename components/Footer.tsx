import Link from "next/link";
import { Facebook, Instagram, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Footer() {
  return (
    <footer className="bg-ink text-rice">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold text-imperial">{site.name}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-rice/72">
            马来西亚手工敬神折纸、祈福福品和传统文化手作。每件作品以寓意、手感和排期认真制作。
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-rice/72">
            <MapPin className="h-4 w-4 text-imperial" />
            {site.regions}
          </div>
        </div>
        <div>
          <p className="font-semibold text-imperial">浏览</p>
          <div className="mt-4 grid gap-3 text-sm text-rice/72">
            <Link href="/products">产品系列</Link>
            <Link href="/order">订购流程</Link>
            <Link href="/faq">常见问题</Link>
            <Link href="/contact">联系我们</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-imperial">联系</p>
          <p className="mt-4 text-sm leading-7 text-rice/72">欢迎先通过 WhatsApp 说明用途、日期和预算，我们会确认排期后回复。</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <WhatsAppButton label="WhatsApp" className="bg-imperial text-ink hover:bg-champagne" />
            <a href={site.facebookUrl} aria-label="Facebook" className="rounded-full border border-rice/20 p-3 text-rice/80">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={site.instagramUrl} aria-label="Instagram" className="rounded-full border border-rice/20 p-3 text-rice/80">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-rice/10 px-4 py-5 text-center text-xs text-rice/50">
        © {new Date().getFullYear()} SLA CRAFT 昇珑艺创. 静态展示网站，不含付款系统。
      </div>
    </footer>
  );
}

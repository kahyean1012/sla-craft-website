import Link from "next/link";
import { Instagram, Facebook, Languages } from "lucide-react";
import { site } from "@/data/site";

const navigation = [
  { href: "/", label: "首页" },
  { href: "/products", label: "产品系列" },
  { href: "/about", label: "关于我们" },
  { href: "/order", label: "订购流程" },
  { href: "/faq", label: "常见问题" },
  { href: "/contact", label: "联系我们" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-imperial/20 bg-rice/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-imperial/60 bg-cinnabar text-lg font-serif font-bold text-imperial">
            昇
          </span>
          <span>
            <span className="block font-serif text-lg font-semibold tracking-normal text-ink">{site.name}</span>
            <span className="hidden text-xs text-ink/62 sm:block">住家手工制作 · 原创设计 · 限量接单</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-ink/76 transition hover:text-cinnabar">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.facebookUrl} aria-label="Facebook" className="rounded-full p-2 text-ink/70 transition hover:bg-champagne hover:text-cinnabar">
            <Facebook className="h-4 w-4" />
          </a>
          <a href={site.instagramUrl} aria-label="Instagram" className="rounded-full p-2 text-ink/70 transition hover:bg-champagne hover:text-cinnabar">
            <Instagram className="h-4 w-4" />
          </a>
          <button className="inline-flex items-center gap-1 rounded-full border border-imperial/40 px-3 py-2 text-xs font-semibold text-ink/72" type="button">
            <Languages className="h-4 w-4" />
            中 / EN
          </button>
        </div>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-imperial/15 px-4 py-3 text-sm text-ink/72 lg:hidden">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 font-medium">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

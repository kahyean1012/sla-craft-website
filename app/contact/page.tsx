import { Facebook, Instagram, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/data/site";

export default function ContactPage() {
  return (
    <section className="bg-rice px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Contact"
          title="联系我们"
          description="欢迎通过 WhatsApp 询问作品、排期、用途和配送安排。Facebook 与 Instagram 位置已预留，可替换成品牌正式链接。"
        />
        <div className="rounded-lg border border-imperial/20 bg-champagne p-8">
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 h-5 w-5 text-cinnabar" />
            <div>
              <p className="font-semibold text-ink">主要服务地区</p>
              <p className="mt-2 text-sm leading-7 text-ink/68">{site.regions}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <WhatsAppButton label="WhatsApp 联系" />
            <a href={site.facebookUrl} className="inline-flex items-center gap-2 rounded-full border border-imperial/40 px-5 py-3 text-sm font-semibold text-ink">
              <Facebook className="h-4 w-4" />
              Facebook
            </a>
            <a href={site.instagramUrl} className="inline-flex items-center gap-2 rounded-full border border-imperial/40 px-5 py-3 text-sm font-semibold text-ink">
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
          <div className="mt-8 rounded-lg bg-rice p-5 text-sm leading-7 text-ink/68">
            询问时可以先提供：想要的产品、用途、日期、预算范围、摆放空间尺寸，以及是否需要祝福牌。这样比较容易确认排期与制作方向。
          </div>
        </div>
      </div>
    </section>
  );
}

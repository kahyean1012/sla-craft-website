import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export default function AboutPage() {
  return (
    <section className="bg-rice px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          eyebrow="About"
          title="关于 SLA CRAFT 昇珑艺创"
          description="我们专注马来西亚手工敬神折纸、祈福福品和传统文化手作，希望把传统祝福做得更细致、更有收藏感。"
        />
        <div className="space-y-6 text-base leading-8 text-ink/72">
          <p>
            品牌以住家手工制作为核心，不追求大量生产，而是根据用途、寓意和摆放空间慢慢完成作品。每件作品都需要排期，所以我们坚持限量接单、不接急单。
          </p>
          <p>
            主要服务地区包括 {site.regions}。从开业、乔迁、神诞、年节到家宅祈福，我们希望作品不只是热闹的装饰，也能成为带有心意的文化手作。
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {["原创设计", "住家手作", "限量接单", "不接急单"].map((item) => (
              <div key={item} className="rounded-lg border border-imperial/20 bg-champagne p-5 font-serif text-xl font-semibold text-ink">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

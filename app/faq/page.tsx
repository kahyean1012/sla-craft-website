import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/site";

export default function FaqPage() {
  return (
    <section className="bg-rice px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading align="center" eyebrow="FAQ" title="常见问题" description="这里先整理订购前最常被问到的问题，后续可以继续扩充。" />
        <div className="mt-12 divide-y divide-imperial/20 rounded-lg border border-imperial/20 bg-champagne">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-6">
              <h2 className="font-serif text-xl font-semibold text-ink">{faq.question}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/68">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

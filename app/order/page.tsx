import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { steps } from "@/data/site";

export default function OrderPage() {
  return (
    <section className="bg-rice px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          align="center"
          eyebrow="How To Order"
          title="订购流程"
          description="网站目前不连接数据库或付款系统。所有订购、排期、尺寸、价格与交付安排，都会通过 WhatsApp 沟通确认。"
        />
        <div className="mt-12 grid gap-5">
          {steps.map((step, index) => (
            <div key={step} className="grid gap-4 rounded-lg border border-imperial/20 bg-champagne p-6 sm:grid-cols-[80px_1fr] sm:items-center">
              <span className="font-serif text-4xl font-semibold text-cinnabar">{String(index + 1).padStart(2, "0")}</span>
              <p className="text-base leading-8 text-ink/72">{step}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-lg bg-ink p-8 text-center text-rice">
          <p className="font-serif text-2xl font-semibold text-imperial">温馨提醒</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-rice/72">手工制作需要时间，请尽早询问排期。临近节庆、神诞与农历新年前后，排期可能更满。</p>
          <div className="mt-6">
            <WhatsAppButton label="WhatsApp 确认排期" className="bg-imperial text-ink hover:bg-rice" />
          </div>
        </div>
      </div>
    </section>
  );
}

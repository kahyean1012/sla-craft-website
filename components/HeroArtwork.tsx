import Image from "next/image";

export function HeroArtwork() {
  return (
    <div className="relative min-h-[520px] overflow-hidden bg-ink lg:min-h-[660px]">
      <Image src="/placeholders/hero-blessing.svg" alt="SLA CRAFT 昇珑艺创手工敬神折纸主视觉" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/86 via-ink/42 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-rice to-transparent" />
    </div>
  );
}

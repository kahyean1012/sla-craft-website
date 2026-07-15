import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

type WhatsAppButtonProps = {
  label?: string;
  className?: string;
};

export function WhatsAppButton({ label = "WhatsApp 询问订购", className = "" }: WhatsAppButtonProps) {
  return (
    <a
      href={site.whatsappUrl}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-cinnabar px-5 py-3 text-sm font-semibold text-rice shadow-soft transition hover:bg-vermilion ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

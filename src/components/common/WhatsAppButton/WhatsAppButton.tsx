import { MessageCircle } from "lucide-react";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { cn } from "@/lib/utils";
import styles from "./WhatsAppButton.module.css";

export interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "inline" | "floating";
  className?: string;
}

export function WhatsAppButton({
  message = "Hello LifeCare Surgicals, I would like to enquire about your medical and surgical products.",
  label = "Enquire on WhatsApp",
  variant = "inline",
  className,
}: WhatsAppButtonProps) {
  const href = whatsappService.buildChatUrl(message);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(styles.floating, className)}
        aria-label="Chat on WhatsApp with LifeCare Surgicals"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(styles.inline, className)}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

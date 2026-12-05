import { MapPin, Phone } from "lucide-react";
import { BUSINESS_CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import styles from "./AnnouncementBar.module.css";

export interface AnnouncementBarProps {
  className?: string;
}

export function AnnouncementBar({ className }: AnnouncementBarProps) {
  return (
    <div className={cn(styles.root, className)}>
      <div className={cn("container", styles.inner)}>
        <span className={styles.item}>
          <MapPin size={14} aria-hidden="true" className={styles.icon} />
          <span className={styles.addressText}>{BUSINESS_CONTACT.address}</span>
        </span>
        <a href={BUSINESS_CONTACT.phoneHref} className={styles.phoneLink}>
          <Phone size={14} aria-hidden="true" className={styles.icon} />
          <span>{BUSINESS_CONTACT.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}

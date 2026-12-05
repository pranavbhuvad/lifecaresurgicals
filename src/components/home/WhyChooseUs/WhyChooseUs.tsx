import {
  BadgeCheck,
  IndianRupee,
  Headset,
  HeartHandshake,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { cn } from "@/lib/utils";
import styles from "./WhyChooseUs.module.css";

export interface WhyChooseUsProps {
  className?: string;
}

const FEATURES = [
  {
    icon: BadgeCheck,
    title: "Quality-Focused Products",
    description:
      "Carefully sourced surgical, orthopedic, and patient-care essentials for clinical and home use.",
  },
  {
    icon: IndianRupee,
    title: "Competitive Pricing",
    description:
      "Fair, transparent pricing tailored for individual buyers, clinics, and hospital procurement.",
  },
  {
    icon: Headset,
    title: "Expert Support",
    description:
      "Personal assistance over phone and WhatsApp to help you select the right size and product.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description:
      "Dedicated service focused on comfort, recovery needs, and prompt order coordination.",
  },
  {
    icon: Tag,
    title: "Affordable Solutions",
    description:
      "Cost-effective healthcare options without compromising on everyday usability and care.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Service",
    description:
      "Dependable local supply in Pune for both single-unit retail and institutional bulk orders.",
  },
] as const;

export function WhyChooseUs({ className }: WhyChooseUsProps) {
  return (
    <section id="why-choose-us" className={cn(styles.section, className)}>
      <div className="container">
        <SectionHeading
          eyebrow="Our Commitment"
          title="Why Choose LifeCare Surgicals"
          subtitle="Supporting healthcare professionals, clinics, and families with dependable surgical and patient-care supplies."
          align="center"
        />

        <div className={styles.grid}>
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <article key={title} className={styles.card}>
              <div className={styles.iconBox} aria-hidden="true">
                <Icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDescription}>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

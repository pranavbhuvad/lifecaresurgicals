import type { Metadata } from "next";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { BrandWatermark } from "@/components/common/BrandWatermark/BrandWatermark";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  isPreviewEnvironment,
} from "@/lib/seo";
import { categoriesService } from "@/services/categories.service";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Surgical & Medical Equipment Supplier in Pune`,
    template: `%s`,
  },
  description:
    "LifeCare Surgicals is a surgical products wholesaler and medical equipment supplier in Sadashiv Peth, Pune, offering orthopedic supports, mobility aids, and patient-care essentials.",
  robots: isPreviewEnvironment()
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await categoriesService.getAll();

  return (
    <html lang="en">
      <body>
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
        <BrandWatermark />
        <Header categories={categories} />
        <main style={{ position: "relative", zIndex: 1 }}>{children}</main>
        <Footer categories={categories} />
        <WhatsAppButton variant="floating" />
      </body>
    </html>
  );
}

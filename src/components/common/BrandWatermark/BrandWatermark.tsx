import { assetUrl } from "@/lib/constants";
import styles from "./BrandWatermark.module.css";

export function BrandWatermark() {
  return (
    <div className={styles.watermarkLayer} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetUrl("/images/branding/lifecare-logo.png")}
        alt=""
        className={styles.watermarkImage}
      />
    </div>
  );
}

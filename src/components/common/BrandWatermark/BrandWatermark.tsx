import styles from "./BrandWatermark.module.css";

export function BrandWatermark() {
  return (
    <div className={styles.watermarkLayer} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/branding/lifecare-logo.png"
        alt=""
        className={styles.watermarkImage}
      />
    </div>
  );
}

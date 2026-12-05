"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./ProductQuantity.module.css";

export interface ProductQuantityProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
}

export function ProductQuantity({
  value,
  min = 1,
  max = 999,
  onChange,
  className,
}: ProductQuantityProps) {
  const safeMin = Math.max(1, min);

  function decrement() {
    onChange(Math.max(safeMin, value - 1));
  }

  function increment() {
    onChange(Math.min(max, value + 1));
  }

  return (
    <div className={cn(styles.root, className)}>
      <button
        type="button"
        onClick={decrement}
        disabled={value <= safeMin}
        className={styles.btn}
        aria-label="Decrease quantity"
      >
        <Minus size={15} />
      </button>

      <input
        type="number"
        min={safeMin}
        max={max}
        value={value}
        onChange={(event) => {
          const parsed = Number.parseInt(event.target.value, 10);
          if (!Number.isNaN(parsed)) {
            onChange(Math.min(max, Math.max(safeMin, parsed)));
          }
        }}
        className={styles.input}
        aria-label="Product quantity"
      />

      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        className={styles.btn}
        aria-label="Increase quantity"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}

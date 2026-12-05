export interface CategorySeoInfo {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  relatedSlugs: string[];
}

export const CATEGORY_SEO_MAP: Record<string, CategorySeoInfo> = {
  "mobility-aids": {
    seoTitle: "Mobility Aids in Pune — Wheelchairs, Walkers & Sticks | LifeCare Surgicals",
    seoDescription:
      "Shop wheelchairs, folding walkers, quadripod & tripod sticks, elbow crutches, and commode chairs in Pune from Vissco, Tynor, Flamingo, Easy Care, and Hero Ecomed.",
    intro:
      "Explore mobility aids in Pune including manual wheelchairs, aluminum walkers, quadripod and tripod walking sticks, elbow crutches, and bedside commode chairs for safe home care and clinical recovery.",
    relatedSlugs: ["orthopedic-supports", "adult-hygiene", "medical-equipment"],
  },
  "orthopedic-supports": {
    seoTitle: "Orthopedic Supports & Braces in Pune | LifeCare Surgicals",
    seoDescription:
      "Browse orthopedic supports, shoulder immobilizers, arm slings, Taylor's braces, and rehabilitation cushions in Pune from Tynor, Vissco, and Flamingo.",
    intro:
      "Find orthopedic supports, shoulder immobilizers, pouch arm slings, posture braces, and coccyx or ring cushions sourced from established orthopedic brands for everyday comfort and post-injury support.",
    relatedSlugs: ["knee-supports", "back-support-belts", "wrist-supports"],
  },
  "adult-hygiene": {
    seoTitle: "Adult Diapers, Underpads & Patient Hygiene in Pune | LifeCare Surgicals",
    seoDescription:
      "Order adult tape diapers, pant-style diapers, disposable underpads, and patient-care wipes in Pune with WhatsApp support from LifeCare Surgicals.",
    intro:
      "Shop adult tape and pant-style diapers, absorbent disposable underpads, and patient hygiene wipes in multiple sizes for home care, nursing homes, and hospital wards.",
    relatedSlugs: ["mobility-aids", "surgical-accessories", "medical-equipment"],
  },
  "medical-equipment": {
    seoTitle: "Medical Equipment Suppliers in Pune — BP Monitors & Oximeters | LifeCare Surgicals",
    seoDescription:
      "Buy digital BP monitors, pulse oximeters, nebulizers, thermometers, stethoscopes, and suction machines in Pune from Omron, Beurer, Dr. Trust, and Easy Care.",
    intro:
      "Discover clinical and home-use diagnostic equipment in Pune including upper-arm blood pressure monitors, fingertip pulse oximeters, compressor nebulizers, infrared thermometers, and stethoscopes.",
    relatedSlugs: ["mobility-aids", "surgical-accessories", "adult-hygiene"],
  },
  "knee-supports": {
    seoTitle: "Knee Supports, Hinged Braces & Knee Caps in Pune | LifeCare Surgicals",
    seoDescription:
      "Shop hinged knee braces, neoprene knee wraps, open-patella knee caps, and ROM braces in Pune from Tynor, Vissco, and Flamingo.",
    intro:
      "Browse knee caps, open-patella sleeves, hinged neoprene knee stabilizers, and ROM knee braces available across multiple sizes with sizing assistance from our Pune team.",
    relatedSlugs: ["orthopedic-supports", "ankle-supports", "back-support-belts"],
  },
  "back-support-belts": {
    seoTitle: "Back Support Belts & Lumbo-Sacral Braces in Pune | LifeCare Surgicals",
    seoDescription:
      "Order lumbo-sacral belts, abdominal belts, hernia belts, rib belts, and posture correctors in Pune from Tynor, Vissco, and Flamingo.",
    intro:
      "Explore lumbo-sacral belts with double strapping, abdominal supports, rib belts, hernia belts, and posture correctors designed for lower back and torso stability.",
    relatedSlugs: ["orthopedic-supports", "cervical-collars", "knee-supports"],
  },
  "cervical-collars": {
    seoTitle: "Cervical Collars & Neck Supports in Pune | LifeCare Surgicals",
    seoDescription:
      "Buy soft cervical collars, chin-support collars, and cervical pillows in Pune from Vissco, Tynor, and Flamingo.",
    intro:
      "Find contoured soft cervical collars, chin-support collars, and ergonomic cervical pillows in multiple sizes for neck support and daily comfort.",
    relatedSlugs: ["back-support-belts", "orthopedic-supports", "wrist-supports"],
  },
  "wrist-supports": {
    seoTitle: "Wrist Supports, Forearm Splints & Elbow Braces in Pune | LifeCare Surgicals",
    seoDescription:
      "Shop wrist braces with thumb support, forearm splints, thumb spicas, and tennis elbow supports in Pune from Tynor, Vissco, and Flamingo.",
    intro:
      "Browse wrist wraps, neoprene wrist and thumb braces, cock-up splints, forearm braces, and tennis elbow supports for left, right, and universal sizing.",
    relatedSlugs: ["orthopedic-supports", "ankle-supports", "cervical-collars"],
  },
  "ankle-supports": {
    seoTitle: "Ankle Supports, Compression Stockings & Insoles in Pune | LifeCare Surgicals",
    seoDescription:
      "Order ankle binders, walker boots, cast shoes, silicone heel cushions, and compression stockings in Pune from Tynor, Vissco, and Flamingo.",
    intro:
      "Discover ankle binders, neoprene ankle wraps, cast shoes, air walker boots, silicone heel pads, and medical compression stockings for foot, ankle, and leg care.",
    relatedSlugs: ["knee-supports", "orthopedic-supports", "mobility-aids"],
  },
  "surgical-accessories": {
    seoTitle: "Surgical Gloves, Masks & Clinical Consumables in Pune | LifeCare Surgicals",
    seoDescription:
      "Buy nitrile and latex examination gloves, surgical gloves, face masks, absorbent cotton, and hospital consumables in Pune from LifeCare Surgicals.",
    intro:
      "Source surgical and clinical consumables in Pune including nitrile and latex gloves, 3-ply face masks, absorbent cotton, bandages, bed pans, and ward accessories.",
    relatedSlugs: ["medical-equipment", "adult-hygiene", "mobility-aids"],
  },
};

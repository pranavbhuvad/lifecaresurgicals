export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME || "LifeCare Surgicals";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://your-domain.com";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const CURRENCY_CODE = "INR" as const;
export const CURRENCY_LOCALE = "en-IN" as const;
export const PAISE_PER_RUPEE = 100;

export const BUSINESS_CONTACT = {
  name: "LifeCare Surgicals",
  address:
    "Opposite Visawa Maruti Mandir, 46, Near Poona Hospital, Sadashiv Peth, Pune, Maharashtra 411030, India",
  streetAddress: "Opposite Visawa Maruti Mandir, 46, Near Poona Hospital, Sadashiv Peth",
  city: "Pune",
  state: "Maharashtra",
  postalCode: "411030",
  countryCode: "IN",
  phoneDisplay: "+91 88041 38804",
  phoneHref: "tel:+918804138804",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918804138804",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=LifeCare+Surgicals+Sadashiv+Peth+Pune+411030",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Opposite+Visawa+Maruti+Mandir,+46,+Near+Poona+Hospital,+Sadashiv+Peth,+Pune,+Maharashtra+411030&output=embed",
  googleRating: "5.0",
  googleReviewCount: 21,
} as const;

export const WHATSAPP_NUMBER = BUSINESS_CONTACT.whatsappNumber;

export const ROUTES = {
  home: "/",
  shop: "/shop",
  rentals: "/rentals",
  rentalDetail: (slug: string) => `/rentals/${slug}`,
  category: (slug: string) => `/category/${slug}`,
  product: (slug: string) => `/product/${slug}`,
  cart: "/cart",
  checkout: "/checkout",
  wishlist: "/wishlist",
  about: "/about",
  contact: "/contact",
  services: "/services",
  hospitals: "/hospitals",
  faq: "/faq",
} as const;

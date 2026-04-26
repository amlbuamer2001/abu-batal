import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const ARABIC_MONTHS: Record<string, number> = {
  "يناير": 0, "فبراير": 1, "مارس": 2, "أبريل": 3, "إبريل": 3,
  "مايو": 4, "يونيو": 5, "يوليو": 6, "أغسطس": 7,
  "سبتمبر": 8, "أكتوبر": 9, "نوفمبر": 10, "ديسمبر": 11,
};

const ENGLISH_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const ARABIC_MONTHS_LIST = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];

/**
 * Formats a date string or Date object to either Arabic or English
 * and adds a +3 hours offset.
 * Handles both API Arabic format (e.g. "2026 فبراير 10 , 2:33 ص")
 * and standard ISO strings/Date objects.
 */
export function localizedOrderDate(dateInput: string | Date | null | undefined, locale: string): string | undefined {
  if (!dateInput) return undefined;

  let date: Date;

  if (dateInput instanceof Date) {
    date = new Date(dateInput.getTime());
  } else {
    const dateStr = dateInput.trim();
    const cleaned = dateStr.replace(/,/g, "").replace(/\s+/g, " ");
    const parts = cleaned.split(" ");

    // Check if it's the specific Arabic format: ["2026", "فبراير", "10", "2:33", "ص"]
    if (parts.length === 5 && ARABIC_MONTHS[parts[1]] !== undefined) {
      const year = parseInt(parts[0]);
      const monthName = parts[1];
      const day = parseInt(parts[2]);
      const timeParts = parts[3].split(":");
      let hours = parseInt(timeParts[0]);
      const minutes = parseInt(timeParts[1]);
      const amPm = parts[4]; // ص or م

      const monthIndex = ARABIC_MONTHS[monthName];
      if (amPm === "م" && hours !== 12) hours += 12;
      if (amPm === "ص" && hours === 12) hours = 0;
      
      date = new Date(year, monthIndex, day, hours, minutes);
    } else {
      // Try standard parsing
      // Handle "ص" and "م" in case they are there but not in the 5-part format
      let standardStr = dateStr.replace("ص", "AM").replace("م", "PM");
      date = new Date(standardStr);
    }
  }

  if (isNaN(date.getTime())) return typeof dateInput === 'string' ? dateInput : undefined;

  // Add 3 hours
  date.setHours(date.getHours() + 3);

  const isAr = locale === "ar";
  const resYear = date.getFullYear();
  const resMonth = isAr ? ARABIC_MONTHS_LIST[date.getMonth()] : ENGLISH_MONTHS[date.getMonth()];
  const resDay = date.getDate();
  let resHours = date.getHours();
  const resMinutes = date.getMinutes().toString().padStart(2, "0");
  const resAmPm = isAr 
    ? (resHours >= 12 ? "م" : "ص") 
    : (resHours >= 12 ? "PM" : "AM");

  if (resHours > 12) resHours -= 12;
  if (resHours === 0) resHours = 12;

  if (isAr) {
    return `${resDay} ${resMonth} ${resYear} , ${resHours}:${resMinutes} ${resAmPm}`;
  } else {
    return `${resDay} ${resMonth} ${resYear} , ${resHours}:${resMinutes} ${resAmPm}`;
}
  }
export function createSlug(text: string | null | undefined): string {
  if (!text) return "product";
  
  return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-\u0600-\u06FF]+/g, '') // Remove all non-word chars except Arabic unicode range and hyphens
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
}

/**
 * Normalize order-product model value for UI rendering.
 * Backend may return model as string, "-", null, or an object like { id, product_id, title, price }.
 */
export function getOrderProductModelLabel(model: unknown): string | null {
  if (typeof model === "string") {
    const trimmed = model.trim();
    if (!trimmed || trimmed === "-") return null;
    return trimmed;
  }

  if (model && typeof model === "object") {
    const title =
      "title" in model ? (model as { title?: unknown }).title : undefined;

    if (typeof title === "string" && title.trim() && title.trim() !== "-") {
      return title.trim();
    }
  }

  return null;
}

/**
 * Check if an address is in Jordan based on country title.
 * Handles Arabic (with/without hamza) and English variants.
 */
export function isJordanCountry(countryTitle: string | null | undefined): boolean {
  if (!countryTitle) return false;
  const normalized = countryTitle.trim();
  return normalized === "الاردن" || normalized === "الأردن" || normalized === "Jordan";
}

/**
 * Returns a valid product display image URL.
 * Uses the main `image` field as primary source, falls back to `images[]` array,
 * and filters out the backend's broken default placeholder (/default/no_image.png).
 */
export function getProductImage(product: {
  image?: string;
  images?: Array<{ image: string }>;
}): string {
  const fallback = "/placeholder-product.png";
  const broken = "/default/no_image.png";

  // Use the main image field as primary source (this is the correct main product image)
  if (product.image && !product.image.includes(broken)) return product.image;

  // Fall back to first image from the images array
  const firstRealImage = product.images?.[0]?.image;
  if (firstRealImage && !firstRealImage.includes(broken)) return firstRealImage;

  return fallback;
}

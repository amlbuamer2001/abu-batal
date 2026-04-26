import Link from "next/link";
import { Category } from "@/lib/api/types";

interface FooterCategoriesProps {
  categories: Category[];
  translations: any;
  locale: string;
}

export function FooterCategories({ categories, translations, locale }: FooterCategoriesProps) {
  if (!categories || categories.length === 0) return null;

  // Split categories for 2 columns if needed, or just list them
  // The user prompt mentioned 4 columns total footer, so categories usually take 1 or 2.
  // Original footer had 2 columns for categories.
  const col1 = categories.slice(0, 5);
  const col2 = categories.slice(5, 10);

  return (
    <>
      <div className="space-y-4">
        <h4 className="font-bold text-lg text-primary-foreground">
          {translations.categoriesTitle}
        </h4>
        <ul className="space-y-3">
          {col1.map((cat) => (
            <li key={cat.id}>
              <Link 
                href={`/${locale}/categories/${cat.id}`}
                className="text-sm text-primary-foreground/80 hover:text-white transition-colors"
              >
                {cat.title || cat.name}
              </Link>
            </li>
          ))}
          <li>
            <Link 
              href={`/${locale}/#categories-section`}
              className="text-sm text-primary-foreground/80 hover:text-white transition-colors font-medium border-b border-primary-foreground/30 pb-0.5"
            >
              {translations.viewMore}
            </Link>
          </li>
        </ul>
      </div>

    </>
  );
}

import Link from "next/link";

interface FooterPoliciesProps {
  translations: any;
  locale: string;
}

export function FooterPolicies({ translations, locale }: FooterPoliciesProps) {
  const policies = [
    { key: "termsConditions", tab: "termsConditions" },
    { key: "returnPolicy", tab: "returnPolicy" },
    { key: "shippingPolicy", tab: "shippingPolicy" },
    { key: "privacyPolicy", tab: "privacyPolicy" },
  ];

  return (
    <div className="space-y-4">
      <h4 className="font-bold text-lg text-primary-foreground">
        {translations.title}
      </h4>
      <ul className="space-y-3">
        {policies.map((policy) => (
          <li key={policy.key}>
            <Link
              href={`/${locale}/policies?tab=${policy.tab}`}
              className="text-sm text-primary-foreground/80 hover:text-white transition-colors"
            >
              {translations.tabs[policy.key]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

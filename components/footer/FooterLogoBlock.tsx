import Image from "next/image";

interface FooterLogoBlockProps {
  logo: string | null;
  description: string | null;
  translations: any;
}

export function FooterLogoBlock({ logo, description, translations }: FooterLogoBlockProps) {
  if (!logo && !description) return null;

  return (
    <div className="space-y-6">
      {logo && (
        <div className="flex items-center gap-3">
          <Image 
            src={logo} 
            alt="Logo" 
            width={120} 
            height={40} 
            className="object-contain"
          />
        </div>
      )}
      
      {description && (
        <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-xs">
          {description}
        </p>
      )}
    </div>
  );
}

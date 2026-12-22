import { ArrowUpRight } from 'lucide-react';
import { BRAND_SHOWCASE, type FrameCategory } from '../data/siteData';
import { BRAND_SHOWCASE_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogos';

interface BrandsSectionProps {
  onSelectBrandFilter?: (query: string, category?: FrameCategory) => void;
}

export function BrandsSection({ onSelectBrandFilter }: BrandsSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="marques" className="bg-[#F6F6F8] ambient-soft py-16 lg:py-22 border-y border-[#E6E6EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase mb-2.5">
              {isEn ? 'Our Brands & Lens Partners' : 'Nos marques & partenaires verriers'}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.5vw,3.1rem)] font-semibold leading-[1.08] text-[#0D0D10]">
              {isEn ? 'Recognized signatures & labels' : 'Des logos & signatures reconnus'}
            </h2>
          </div>
          <p className="text-sm text-[#4A4A52] max-w-sm">
            {isEn
              ? 'All eyewear brands and partner labs available across our 4 Cristalys Optic agencies.'
              : "Toutes les maisons d'optique et laboratoires partenaires disponibles dans nos 04 agences Cristalys Optic."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_SHOWCASE.map((brand) => {
            const en = isEn ? BRAND_SHOWCASE_EN[brand.name] : undefined;
            return (
              <button
                key={brand.name}
                type="button"
                onClick={() => {
                  if (brand.filterBrand) {
                    onSelectBrandFilter?.(brand.filterBrand, 'Toutes');
                    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group text-left glass-card-light rounded-[10px] hover:border-[#E30613] p-5 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 pb-4 mb-4 border-b border-[#EFEFF3]">
                    <div className="h-11 flex items-center">
                      <BrandLogo name={brand.name} className="h-10 w-auto max-w-[165px]" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9A9AA4] group-hover:text-[#E30613] transition-colors shrink-0 mt-1" />
                  </div>
                  <p className="text-xs font-semibold text-[#E30613]">
                    {en ? en.origin : brand.origin}
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A52]">
                  {en ? en.specialty : brand.specialty}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

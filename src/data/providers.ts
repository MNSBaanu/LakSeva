import type { Language } from '@/context/LanguageContext';

type Localized = Record<Language, string>;

export interface Provider {
  name: Localized;
  service: string; // English category label, matches translations.en.categories.items
  location: Localized;
  rating: number;
  reviews: number;
}

const L = (en: string, si: string, ta: string): Localized => ({ en, si, ta });

const places = {
  colombo: L('Colombo', 'කොළඹ', 'கொழும்பு'),
  kandy: L('Kandy', 'මහනුවර', 'கண்டி'),
  galle: L('Galle', 'ගාල්ල', 'காலி'),
  jaffna: L('Jaffna', 'යාපනය', 'யாழ்ப்பாணம்'),
  matara: L('Matara', 'මාතර', 'மாத்தறை'),
  negombo: L('Negombo', 'මීගමුව', 'நீர்கொழும்பு'),
};

export const providers: Provider[] = [
  { name: L('Kamal Perera', 'කමල් පෙරේරා', 'கமல் பெரேரா'), service: 'Electrical', location: places.colombo, rating: 4.9, reviews: 84 },
  { name: L('Nimal Silva', 'නිමල් සිල්වා', 'நிமல் சில்வா'), service: 'Vehicle Repair', location: places.kandy, rating: 4.8, reviews: 61 },
  { name: L('Sanduni Fernando', 'සඳුනි ප්‍රනාන්දු', 'சந்துனி பெர்னாண்டோ'), service: 'Beauty & Salon', location: places.galle, rating: 5.0, reviews: 112 },
  { name: L('Ruwan Jayasinghe', 'රුවන් ජයසිංහ', 'ருவன் ஜயசிங்க'), service: 'Photography', location: places.colombo, rating: 4.7, reviews: 47 },
  { name: L('Dilani Rajapaksa', 'දිලානි රාජපක්ෂ', 'திலானி ராஜபக்ஷ'), service: 'Tutoring', location: places.kandy, rating: 4.9, reviews: 98 },
  { name: L('Suresh Kumar', 'සුරේෂ් කුමාර්', 'சுரேஷ் குமார்'), service: 'Catering', location: places.jaffna, rating: 4.6, reviews: 39 },
  { name: L('Malini Weerasinghe', 'මාලිනී වීරසිංහ', 'மாலினி வீரசிங்க'), service: 'Tailoring', location: places.matara, rating: 4.8, reviews: 55 },
  { name: L('Chamara Bandara', 'චාමර බණ්ඩාර', 'சாமர பண்டார'), service: 'Cleaning', location: places.negombo, rating: 4.5, reviews: 33 },
];

export const featuredProviders = providers.slice(0, 4);

/** All spellings of a field, so search matches English, Sinhala or Tamil input. */
export const allSpellings = (v: Localized) => Object.values(v);

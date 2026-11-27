'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type SupportedLang = 'en' | 'hi' | 'kn' | 'ta' | 'te' | 'mr' | 'bn';

export const LANGUAGES: Array<{ code: SupportedLang; label: string; native: string }> = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
];

type TranslationKeys = {
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDesc: string;
  getToken: string;
  exploreOrgs: string;
  staffTerminal: string;
  navHome: string;
  navExplore: string;
  navBook: string;
  navTrack: string;
  navStaff: string;
  signIn: string;
  signOut: string;
  offlineBanner: string;
};

export const TRANSLATIONS: Record<SupportedLang, TranslationKeys> = {
  en: {
    tagline: 'Your Time. Your Turn Is.',
    heroTitle: 'Your Time.',
    heroHighlight: 'Your Turn Is.',
    heroDesc:
      'Skip crowded waiting rooms. Book a verified digital queue token for hospitals, banks, government offices, and temples—and track your turn in real time.',
    getToken: 'Get Your Token',
    exploreOrgs: 'Explore Organizations',
    staffTerminal: 'Staff Terminal',
    navHome: 'Home',
    navExplore: 'Explore',
    navBook: 'Book Token',
    navTrack: 'Track Queue',
    navStaff: 'Staff Terminal',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    offlineBanner: 'You are offline — queue-changing actions are paused until reconnected.',
  },
  hi: {
    tagline: 'आपका समय। आपकी बारी।',
    heroTitle: 'आपका समय।',
    heroHighlight: 'आपकी बारी।',
    heroDesc:
      'भीड़-भाड़ वाले प्रतीक्षा कक्षों से बचें। अस्पतालों, बैंकों, सरकारी कार्यालयों और मंदिरों के लिए डिजिटल टोकन बुक करें और लाइव स्थिति देखें।',
    getToken: 'टोकन प्राप्त करें',
    exploreOrgs: 'संस्थान खोजें',
    staffTerminal: 'स्टाफ टर्मिनल',
    navHome: 'होम',
    navExplore: 'खोजें',
    navBook: 'टोकन बुक करें',
    navTrack: 'कतार ट्रैक करें',
    navStaff: 'स्टाफ टर्मिनल',
    signIn: 'साइन इन',
    signOut: 'साइन आउट',
    offlineBanner: 'आप ऑफ़लाइन हैं — पुनः कनेक्ट होने तक कतार बदलाव रुके हुए हैं।',
  },
  kn: {
    tagline: 'ನಿಮ್ಮ ಸಮಯ. ನಿಮ್ಮ ಸರದಿ.',
    heroTitle: 'ನಿಮ್ಮ ಸಮಯ.',
    heroHighlight: 'ನಿಮ್ಮ ಸರದಿ.',
    heroDesc:
      'ದಟ್ಟಣೆಯ ಕಾಯುವ ಕೊಠಡಿಗಳನ್ನು ತಪ್ಪಿಸಿ. ಆಸ್ಪತ್ರೆಗಳು, ಬ್ಯಾಂಕುಗಳು, ಸರ್ಕಾರಿ ಕಚೇರಿಗಳು ಮತ್ತು ದೇವಸ್ಥಾನಗಳಿಗೆ ಡಿಜಿಟಲ್ ಟೋಕನ್ ಬುಕ್ ಮಾಡಿ.',
    getToken: 'ಟೋಕನ್ ಪಡೆಯಿರಿ',
    exploreOrgs: 'ಸಂಸ್ಥೆಗಳನ್ನು ಹುಡುಕಿ',
    staffTerminal: 'ಸಿಬ್ಬಂದಿ ಟರ್ಮಿನಲ್',
    navHome: 'ಮುಖಪುಟ',
    navExplore: 'ಹುಡುಕಿ',
    navBook: 'ಟೋಕನ್ ಬುಕ್',
    navTrack: 'ಸರದಿ ಟ್ರ್ಯಾಕ್',
    navStaff: 'ಸಿಬ್ಬಂದಿ',
    signIn: 'ಸೈನ್ ಇನ್',
    signOut: 'ಸೈನ್ ಔಟ್',
    offlineBanner: 'ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ — ಮರುಸಂಪರ್ಕಿಸುವವರೆಗೆ ಬದಲಾವಣೆಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ.',
  },
  ta: {
    tagline: 'உங்கள் நேரம். உங்கள் முறை.',
    heroTitle: 'உங்கள் நேரம்.',
    heroHighlight: 'உங்கள் முறை.',
    heroDesc:
      'நெரிசலான காத்திருப்பு அறைகளைத் தவிர்க்கவும். மருத்துவமனைகள், வங்கிகள், அரசு அலுவலகங்கள் மற்றும் கோயில்களுக்கு டிஜிட்டல் டோக்கன் பதிவு செய்யுங்கள்.',
    getToken: 'டோக்கன் பெறுக',
    exploreOrgs: 'நிறுவனங்களைப் பார்',
    staffTerminal: 'பணியாளர் முனையம்',
    navHome: 'முகப்பு',
    navExplore: 'ஆராய்',
    navBook: 'டோக்கன் பதிவு',
    navTrack: 'வரிசை நிலை',
    navStaff: 'பணியாளர்',
    signIn: 'உள்நுழை',
    signOut: 'வெளியேறு',
    offlineBanner: 'நீங்கள் ஆஃப்லைனில் உள்ளீர்கள் — மீண்டும் இணையும் வரை மாற்றங்கள் இடைநிறுத்தப்பட்டுள்ளன.',
  },
  te: {
    tagline: 'మీ సమయం. మీ వంతు.',
    heroTitle: 'మీ సమయం.',
    heroHighlight: 'మీ వంతు.',
    heroDesc:
      'రద్దీగా ఉండే వెయిటింగ్ రూమ్‌లను నివారించండి. ఆసుపత్రులు, బ్యాంకులు, ప్రభుత్వ కార్యాలయాలు మరియు దేవాలయాల కోసం డిజిటల్ టోకెన్ బుక్ చేయండి.',
    getToken: 'టోకెన్ పొందండి',
    exploreOrgs: 'సంస్థలను చూడండి',
    staffTerminal: 'సిబ్బంది టెర్మినల్',
    navHome: 'హోమ్',
    navExplore: 'అన్వేషించండి',
    navBook: 'టోకెన్ బుక్',
    navTrack: 'క్యూ ట్రాక్',
    navStaff: 'సిబ్బంది',
    signIn: 'సైన్ ఇన్',
    signOut: 'సైన్ అవుట్',
    offlineBanner: 'మీరు ఆఫ్‌లైన్‌లో ఉన్నారు — తిరిగి కనెక్ట్ అయ్యే వరకు మార్పులు నిలిపివేయబడ్డాయి.',
  },
  mr: {
    tagline: 'तुमचा वेळ. तुमची पाळी.',
    heroTitle: 'तुमचा वेळ.',
    heroHighlight: 'तुमची पाळी.',
    heroDesc:
      'गर्दीच्या प्रतीक्षागृहांपासून दूर राहा. रुग्णालये, बँका, सरकारी कार्यालये आणि मंदिरांसाठी डिजिटल टोकन बुक करा.',
    getToken: 'टोकन मिळवा',
    exploreOrgs: 'संस्था पहा',
    staffTerminal: 'स्टाफ टर्मिनल',
    navHome: 'मुख्यपृष्ठ',
    navExplore: 'पहा',
    navBook: 'टोकन बुक',
    navTrack: 'रांग पहा',
    navStaff: 'स्टाफ',
    signIn: 'साइन इन',
    signOut: 'साइन आउट',
    offlineBanner: 'तुम्ही ऑफलाइन आहात — पुन्हा कनेक्ट होईपर्यंत बदल थांबवले आहेत.',
  },
  bn: {
    tagline: 'আপনার সময়। আপনার পালা।',
    heroTitle: 'আপনার সময়।',
    heroHighlight: 'আপনার পালা।',
    heroDesc:
      'ভিড় এড়িয়ে চলুন। হাসপাতাল, ব্যাংক, সরকারি অফিস এবং মন্দিরের জন্য ডিজিটাল টোকেন বুক করুন এবং রিয়েল-টাইমে অবস্থান দেখুন।',
    getToken: 'টোকেন নিন',
    exploreOrgs: 'প্রতিষ্ঠান দেখুন',
    staffTerminal: 'স্টাফ টার্মিনাল',
    navHome: 'হোম',
    navExplore: 'খুঁজুন',
    navBook: 'টোকেন বুক',
    navTrack: 'লাইন ট্র্যাক',
    navStaff: 'স্টাফ',
    signIn: 'সাইন ইন',
    signOut: 'সাইন আউট',
    offlineBanner: 'আপনি অফলাইনে আছেন — পুনরায় সংযুক্ত না হওয়া পর্যন্ত পরিবর্তন বন্ধ রয়েছে।',
  },
};

interface I18nState {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set) => ({
      lang: 'en',
      setLang: (lang) => set({ lang }),
    }),
    { name: 'mediturn-lang' }
  )
);

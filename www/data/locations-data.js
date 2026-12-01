// ============================================================================
// SUNNAH 24 — DATA MODULE: REGIONAL PRAYER PROFILES, IANA TIMEZONE REGISTRY,
// BANGLADESH 8 DIVISIONS / 64 DISTRICTS / UPAZILAS & 195+ GLOBAL COUNTRIES
// ============================================================================

const GEO_LOCATION_CACHE_KEY = "SUNNAH_24_X_GEO_COORDS_V1";
const MADHAB_STORAGE_KEY = "SUNNAH_24_ASR_MADHAB_PREF_V1";
const BD_SELECTED_LOC_STORAGE_KEY = "SUNNAH_24_BD_SELECTED_LOCATION_V1";
const GLOBAL_SELECTED_LOC_STORAGE_KEY = "SUNNAH_24_GLOBAL_LOCATION_V3";

const REGIONAL_PRAYER_PROFILES = deepFreeze({
  bn: {
    regionCode: "BD",
    subRegion: "SOUTH_ASIA",
    regionName_bn: "বাংলাদেশ ও দক্ষিণ এশিয়া (ইসলামিক ফাউন্ডেশন ঋতুভিত্তিক সময়সূচী)",
    regionName_ar: "بنغلاديش وجنوب آسيا (التوقيت الموسمي - المؤسسة الإسلامية)",
    regionName_en: "Bangladesh & South Asia (Islamic Foundation Seasonal Waqt)",
    lat: 23.8103,
    lon: 90.4125,
    tzHours: 6.0,
    fajrAngle: 18.0,
    ishaAngle: 18.0,
    ishaFixedMins: 0,
    asrShadowFactor: 2 // Region-Matched Default: Hanafi (Mithl-e-Thani, 2x shadow) for South Asia
  },
  ar: {
    regionCode: "ME",
    subRegion: "MIDDLE_EAST",
    regionName_bn: "মধ্যপ্রাচ্য ও আরব বিশ্ব (উম্মুল কুরা ঋতুভিত্তিক সময়সূচী)",
    regionName_ar: "الشرق الأوسط (تقويم أم القرى الموسمي)",
    regionName_en: "Middle East (Umm al-Qura Seasonal Waqt)",
    lat: 21.4225,
    lon: 39.8262,
    tzHours: 3.0,
    fajrAngle: 18.5,
    ishaAngle: 0,
    ishaFixedMins: 90, // Umm al-Qura 90 mins after Maghrib
    asrShadowFactor: 1 // Region-Matched Default: Standard / Jumhur (Mithl-e-Awwal, 1x shadow) for Middle East
  },
  en: {
    regionCode: "WEST",
    subRegion: "WESTERN",
    regionName_bn: "পশ্চিমা বিশ্ব ও আন্তর্জাতিক (ISNA/MWL ঋতুভিত্তিক সময়সূচী)",
    regionName_ar: "الدول الغربية (التوقيت الموسمي ISNA/MWL)",
    regionName_en: "Western Countries (ISNA/MWL Seasonal Waqt)",
    lat: 40.7128,
    lon: -74.006,
    tzHours: -5.0,
    fajrAngle: 15.0,
    ishaAngle: 15.0,
    ishaFixedMins: 0,
    asrShadowFactor: 1 // Region-Matched Default: Standard / Jumhur (Mithl-e-Awwal, 1x shadow) for Western profiles
  }
});

// Comprehensive IANA Timezone -> Exact Geographic Hub & Calculation Authority Registry
// Region-Matched Defaults:
// - South Asia, Central Asia & Turkey -> asrShadowFactor: 2 (Hanafi)
// - Middle East, Africa, Southeast Asia & Western Countries -> asrShadowFactor: 1 (Standard / Shafi'i, Maliki, Hanbali)
const IANA_GEO_TIMEZONE_REGISTRY = deepFreeze({
  // --- SOUTH ASIA (Islamic Foundation / Karachi Hanafi Standard: 18° Fajr/Isha, asrShadowFactor = 2) ---
  "asia/dhaka": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 23.8103, lon: 90.4125, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/dacca": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 23.8103, lon: 90.4125, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/kolkata": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 22.5726, lon: 88.3639, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/calcutta": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 22.5726, lon: 88.3639, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/karachi": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 24.8607, lon: 67.0011, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/colombo": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 6.9271, lon: 79.8612, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/kathmandu": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 27.7172, lon: 85.324, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/katmandu": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 27.7172, lon: 85.324, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "indian/maldives": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 4.1755, lon: 73.5093, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/thimphu": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 27.4728, lon: 89.6393, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/kabul": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 34.5553, lon: 69.2075, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/yangon": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 16.8409, lon: 96.1735, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/rangoon": { regionCode: "BD", subRegion: "SOUTH_ASIA", lat: 16.8409, lon: 96.1735, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2 },

  // --- CENTRAL ASIA & TURKEY (Hanafi Regional Default: asrShadowFactor = 2) ---
  "asia/tashkent": { regionCode: "ME", subRegion: "CENTRAL_ASIA", lat: 41.2995, lon: 69.2401, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/almaty": { regionCode: "ME", subRegion: "CENTRAL_ASIA", lat: 43.222, lon: 76.8512, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/bishkek": { regionCode: "ME", subRegion: "CENTRAL_ASIA", lat: 42.8746, lon: 74.5698, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/dushanbe": { regionCode: "ME", subRegion: "CENTRAL_ASIA", lat: 38.5598, lon: 68.787, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/ashgabat": { regionCode: "ME", subRegion: "CENTRAL_ASIA", lat: 37.9601, lon: 58.3261, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "asia/baku": { regionCode: "ME", subRegion: "CENTRAL_ASIA", lat: 40.4093, lon: 49.8671, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },
  "europe/istanbul": { regionCode: "ME", subRegion: "TURKEY", lat: 41.0082, lon: 28.9784, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2 },

  // --- MIDDLE EAST, GULF & AFRICA (Standard / Shafi'i, Maliki, Hanbali Default: asrShadowFactor = 1) ---
  "asia/riyadh": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 21.4225, lon: 39.8262, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMins: 90, asrShadowFactor: 1 },
  "asia/makkah": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 21.4225, lon: 39.8262, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMins: 90, asrShadowFactor: 1 },
  "asia/aden": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 15.3694, lon: 44.191, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMins: 90, asrShadowFactor: 1 },
  "asia/kuwait": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 29.3759, lon: 47.9774, fajrAngle: 18.0, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/qatar": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 25.2854, lon: 51.531, fajrAngle: 18.0, ishaAngle: 0, ishaFixedMins: 90, asrShadowFactor: 1 },
  "asia/bahrain": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 26.2285, lon: 50.586, fajrAngle: 18.0, ishaAngle: 0, ishaFixedMins: 90, asrShadowFactor: 1 },
  "asia/dubai": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 25.2048, lon: 55.2708, fajrAngle: 18.2, ishaAngle: 18.2, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/muscat": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 23.588, lon: 58.3829, fajrAngle: 18.2, ishaAngle: 18.2, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/baghdad": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 33.3152, lon: 44.3661, fajrAngle: 19.5, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/amman": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 31.9454, lon: 35.9284, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/jerusalem": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 31.7683, lon: 35.2137, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/beirut": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 33.8938, lon: 35.5018, fajrAngle: 18.0, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/damascus": { regionCode: "ME", subRegion: "MIDDLE_EAST", lat: 33.5138, lon: 36.2765, fajrAngle: 18.0, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/cairo": { regionCode: "ME", subRegion: "AFRICA", lat: 30.0444, lon: 31.2357, fajrAngle: 19.5, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/casablanca": { regionCode: "ME", subRegion: "AFRICA", lat: 33.5731, lon: -7.5898, fajrAngle: 19.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/algiers": { regionCode: "ME", subRegion: "AFRICA", lat: 36.7538, lon: 3.0588, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/tunis": { regionCode: "ME", subRegion: "AFRICA", lat: 36.8065, lon: 10.1815, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/lagos": { regionCode: "ME", subRegion: "AFRICA", lat: 6.5244, lon: 3.3792, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/nairobi": { regionCode: "ME", subRegion: "AFRICA", lat: -1.2921, lon: 36.8219, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "africa/johannesburg": { regionCode: "ME", subRegion: "AFRICA", lat: -26.2041, lon: 28.0473, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },

  // --- SOUTHEAST ASIA (20° Fajr, 18° Isha, Standard Shafi'i Asr Default: asrShadowFactor = 1) ---
  "asia/kuala_lumpur": { regionCode: "ME", subRegion: "SE_ASIA", lat: 3.139, lon: 101.6869, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/singapore": { regionCode: "ME", subRegion: "SE_ASIA", lat: 1.3521, lon: 103.8198, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/jakarta": { regionCode: "ME", subRegion: "SE_ASIA", lat: -6.2088, lon: 106.8456, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "asia/brunei": { regionCode: "ME", subRegion: "SE_ASIA", lat: 4.9031, lon: 114.9398, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1 },

  // --- WESTERN COUNTRIES: EUROPE (MWL 18° Fajr, 17° Isha, Standard Asr Default: asrShadowFactor = 1) ---
  "europe/london": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 51.5074, lon: -0.1278, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/dublin": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 53.3498, lon: -6.2603, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/paris": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 48.8566, lon: 2.3522, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/berlin": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 52.52, lon: 13.405, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/rome": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 41.9028, lon: 12.4964, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/madrid": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 40.4168, lon: -3.7038, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/amsterdam": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 52.3676, lon: 4.9041, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/brussels": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 50.8503, lon: 4.3517, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/zurich": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 47.3769, lon: 8.5417, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/vienna": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 48.2082, lon: 16.3738, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/stockholm": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 59.3293, lon: 18.0686, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/oslo": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 59.9139, lon: 10.7522, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/copenhagen": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 55.6761, lon: 12.5683, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/athens": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 37.9838, lon: 23.7275, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/lisbon": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 38.7223, lon: -9.1393, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "europe/warsaw": { regionCode: "WEST", subRegion: "WESTERN_EUROPE", lat: 52.2297, lon: 21.0122, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },

  // --- WESTERN COUNTRIES: NORTH AMERICA (ISNA 15° Fajr, 15° Isha, Standard Asr Default: asrShadowFactor = 1) ---
  "america/new_york": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 40.7128, lon: -74.006, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/toronto": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 43.6532, lon: -79.3832, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/chicago": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 41.8781, lon: -87.6298, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/winnipeg": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 49.8951, lon: -97.1384, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/denver": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 39.7392, lon: -104.9903, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/edmonton": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 53.5461, lon: -113.4938, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/los_angeles": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 34.0522, lon: -118.2437, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/vancouver": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 49.2827, lon: -123.1207, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/detroit": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 42.3314, lon: -83.0458, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/halifax": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 44.6488, lon: -63.5752, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "america/phoenix": { regionCode: "WEST", subRegion: "NORTH_AMERICA", lat: 33.4484, lon: -112.074, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1 },

  // --- WESTERN COUNTRIES: OCEANIA (MWL 18° Fajr, 17° Isha, Standard Asr Default: asrShadowFactor = 1) ---
  "australia/sydney": { regionCode: "WEST", subRegion: "OCEANIA", lat: -33.8688, lon: 151.2093, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "australia/melbourne": { regionCode: "WEST", subRegion: "OCEANIA", lat: -37.8136, lon: 144.9631, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "australia/brisbane": { regionCode: "WEST", subRegion: "OCEANIA", lat: -27.4705, lon: 153.026, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "australia/perth": { regionCode: "WEST", subRegion: "OCEANIA", lat: -31.9505, lon: 115.8605, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "australia/adelaide": { regionCode: "WEST", subRegion: "OCEANIA", lat: -34.9285, lon: 138.6007, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 },
  "pacific/auckland": { regionCode: "WEST", subRegion: "OCEANIA", lat: -36.8485, lon: 174.7633, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1 }
});

let cachedDeviceGeoCoords = null;
let lastObservedTimezoneId = "";


const BD_GEO_HIERARCHY = deepFreeze([
  {
    id: "dhaka",
    name_bn: "ঢাকা বিভাগ",
    name_en: "Dhaka Division",
    name_ar: "إقليم دكا",
    districts: [
      { id: "dhaka", name_bn: "ঢাকা", name_en: "Dhaka", lat: 23.8103, lon: 90.4125, upazilas: ["ঢাকা সদর (Dhaka)", "সাভার (Savar)", "ধামরাই (Dhamrai)", "কেরানীগঞ্জ (Keraniganj)", "নবাবগঞ্জ (Nawabganj)", "দোহার (Dohar)", "ধানমন্ডি (Dhanmondi)", "মিরপুর (Mirpur)", "উত্তরা (Uttara)", "গুলশান (Gulshan)", "মতিঝিল (Motijheel)", "মোহাম্মদপুর (Mohammadpur)", "তেজগাঁও (Tejgaon)", "লালবাগ (Lalbagh)", "কোতোয়ালী (Kotwali)", "রমনা (Ramna)", "খিলগাঁও (Khilgaon)", "বাড্ডা (Badda)", "পল্লবী (Pallabi)", "যাত্রাবাড়ী (Jatrabari)"] },
      { id: "gazipur", name_bn: "গাজীপুর", name_en: "Gazipur", lat: 23.9999, lon: 90.4203, upazilas: ["গাজীপুর সদর (Gazipur Sadar)", "কালিয়াকৈর (Kaliakair)", "কালীগঞ্জ (Kaliganj)", "কাপাসিয়া (Kapasia)", "শ্রীপুর (Sreepur)", "টঙ্গী (Tongi)"] },
      { id: "narayanganj", name_bn: "নারায়ণগঞ্জ", name_en: "Narayanganj", lat: 23.6238, lon: 90.5000, upazilas: ["নারায়ণগঞ্জ সদর (Narayanganj Sadar)", "বন্দর (Bandar)", "আড়াইহাজার (Araihazar)", "রূপগঞ্জ (Rupganj)", "সোনারগাঁও (Sonargaon)", "সিদ্ধিরগঞ্জ (Siddhirganj)", "ফতুল্লা (Fatullah)"] },
      { id: "tangail", name_bn: "টাঙ্গাইল", name_en: "Tangail", lat: 24.2513, lon: 89.9167, upazilas: ["টাঙ্গাইল সদর (Tangail Sadar)", "সখিপুর (Sakhipur)", "বাসাইল (Basail)", "মধুপুর (Madhupur)", "ঘাটাইল (Ghatail)", "কালিহাতী (Kalihati)", "নাগরপুর (Nagarpur)", "মির্জাপুর (Mirzapur)", "গোপালপুর (Gopalpur)", "দেলদুয়ার (Delduar)", "ভূঞাপুর (Bhuapur)", "ধনবাড়ী (Dhanbari)"] },
      { id: "manikganj", name_bn: "মানিকগঞ্জ", name_en: "Manikganj", lat: 23.8644, lon: 90.0047, upazilas: ["মানিকগঞ্জ সদর (Manikganj Sadar)", "সিংগাইর (Singair)", "শিবালয় (Shibalaya)", "সাটুরিয়া (Saturia)", "হরিরামপুর (Harirampur)", "ঘিওর (Ghior)", "দৌলতপুর (Daulatpur)"] },
      { id: "munshiganj", name_bn: "মুন্সীগঞ্জ", name_en: "Munshiganj", lat: 23.5422, lon: 90.5305, upazilas: ["মুন্সীগঞ্জ সদর (Munshiganj Sadar)", "শ্রীনগর (Sreenagar)", "সিরাজদিখান (Sirajdikhan)", "লৌহজং (Lohajang)", "গজারিয়া (Gazaria)", "টঙ্গীবাড়ী (Tongibari)"] },
      { id: "narsingdi", name_bn: "নরসিংদী", name_en: "Narsingdi", lat: 23.9229, lon: 90.7177, upazilas: ["নরসিংদী সদর (Narsingdi Sadar)", "বেলাবো (Belabo)", "মনোহরদী (Monohardi)", "পলাশ (Palash)", "রায়পুরা (Raipura)", "শিবপুর (Shibpur)"] },
      { id: "kishoreganj", name_bn: "কিশোরগঞ্জ", name_en: "Kishoreganj", lat: 24.4449, lon: 90.7766, upazilas: ["কিশোরগঞ্জ সদর (Kishoreganj Sadar)", "অষ্টগ্রাম (Austagram)", "বাজিতপুর (Bajitpur)", "ভৈরব (Bhairab)", "হোসেনপুর (Hossainpur)", "ইটনা (Itna)", "করিমগঞ্জ (Karimganj)", "কতিয়াদী (Katiadi)", "কুলিয়ারচর (Kuliarchar)", "মিঠামইন (Mithamain)", "নিকলী (Nikli)", "পাকুন্দিয়া (Pakundia)", "তাড়াইল (Tarail)"] },
      { id: "faridpur", name_bn: "ফরিদপুর", name_en: "Faridpur", lat: 23.6070, lon: 89.8429, upazilas: ["ফরিদপুর সদর (Faridpur Sadar)", "আলফাডাঙ্গা (Alfadanga)", "বোয়ালমারী (Boalmari)", "সদরপুর (Sadarpur)", "নগরকান্দা (Nagarkanda)", "ভাঙ্গা (Bhanga)", "চরভদ্রাসন (Charbhadrasan)", "মধুখালী (Madhukhali)", "সালথা (Saltha)"] },
      { id: "gopalganj", name_bn: "গোপালগঞ্জ", name_en: "Gopalganj", lat: 23.0051, lon: 89.8266, upazilas: ["গোপালগঞ্জ সদর (Gopalganj Sadar)", "কাশিয়ানী (Kashiani)", "কোটালীপাড়া (Kotalipara)", "মুকসুদপুর (Muksudpur)", "টুঙ্গিপাড়া (Tungipara)"] },
      { id: "madaripur", name_bn: "মাদারীপুর", name_en: "Madaripur", lat: 23.1641, lon: 90.1897, upazilas: ["মাদারীপুর সদর (Madaripur Sadar)", "শিবচর (Shibchar)", "কালকিনি (Kalkini)", "রাজৈর (Rajoir)", "ডাসার (Dasar)"] },
      { id: "rajbari", name_bn: "রাজবাড়ী", name_en: "Rajbari", lat: 23.7574, lon: 89.6445, upazilas: ["রাজবাড়ী সদর (Rajbari Sadar)", "গোয়ালন্দ (Goalanda)", "পাংশা (Pangsha)", "বালিয়াকান্দি (Baliakandi)", "কালুখালী (Kalukhali)"] },
      { id: "shariatpur", name_bn: "শরীয়তপুর", name_en: "Shariatpur", lat: 23.2423, lon: 90.4348, upazilas: ["শরীয়তপুর সদর (Shariatpur Sadar)", "নড়িয়া (Naria)", "জাজিরা (Zajira)", "গোসাইরহাট (Gosairhat)", "ভেদরগঞ্জ (Bhedarganj)", "ডামুড্যা (Damudya)"] }
    ]
  },
  {
    id: "chattogram",
    name_bn: "চট্টগ্রাম বিভাগ",
    name_en: "Chattogram Division",
    name_ar: "إقليم شيتاغونغ",
    districts: [
      { id: "chattogram", name_bn: "চট্টগ্রাম", name_en: "Chattogram", lat: 22.3569, lon: 91.7832, upazilas: ["কোতোয়ালী (Kotwali)", "পাঁচলাইশ (Panchlaish)", "চান্দগাঁও (Chandgaon)", "বন্দর (Bandar)", "পতেঙ্গা (Patenga)", "হালিশহর (Halishahar)", "ডবলমুরিং (Double Mooring)", "পাহাড়তলী (Pahartali)", "আনোয়ারা (Anwara)", "বাঁশখালী (Banshkhali)", "বোয়ালখালী (Boalkhali)", "চন্দনাইশ (Chandanaish)", "ফটিকছড়ি (Fatikchhari)", "হাটহাজারী (Hathazari)", "লোহাগাড়া (Lohagara)", "মীরসরাই (Mirsharai)", "পটিয়া (Patiya)", "রাঙ্গুনিয়া (Rangunia)", "রাউজান (Raozan)", "সন্দ্বীপ (Sandwip)", "সাতকানিয়া (Satkania)", "সীতাকুণ্ড (Sitakunda)", "কর্ণফুলী (Karnaphuli)"] },
      { id: "coxsbazar", name_bn: "কক্সবাজার", name_en: "Cox's Bazar", lat: 21.4272, lon: 92.0058, upazilas: ["কক্সবাজার সদর (Cox's Bazar Sadar)", "চকরিয়া (Chakaria)", "কুতুবদিয়া (Kutubdia)", "উখিয়া (Ukhia)", "মহেশখালী (Maheshkhali)", "পেকুয়া (Pekua)", "রামু (Ramu)", "টেকনাফ (Teknaf)", "ঈদগাঁও (Eidgaon)"] },
      { id: "cumilla", name_bn: "কুমিল্লা", name_en: "Cumilla", lat: 23.4607, lon: 91.1809, upazilas: ["কুমিল্লা আদর্শ সদর (Cumilla Adarsha Sadar)", "কুমিল্লা সদর দক্ষিণ (Cumilla Sadar Dakshin)", "বরুড়া (Barura)", "ব্রাহ্মণপাড়া (Brahmanpara)", "বুড়িচং (Burichang)", "চান্দিনা (Chandina)", "চৌদ্দগ্রাম (Chauddagram)", "দাউদকান্দি (Daudkandi)", "দেবিদ্বার (Debidwar)", "হোমনা (Homna)", "লাকসাম (Laksam)", "মুরাদনগর (Muradnagar)", "নাঙ্গলকোট (Nangalkot)", "মেঘনা (Meghna)", "তিতাস (Titas)", "মনোহরগঞ্জ (Monohorgonj)", "লালমাই (Lalmai)"] },
      { id: "brahmanbaria", name_bn: "ব্রাহ্মণবাড়িয়া", name_en: "Brahmanbaria", lat: 23.9571, lon: 91.1119, upazilas: ["ব্রাহ্মণবাড়িয়া সদর (Brahmanbaria Sadar)", "আশুগঞ্জ (Ashuganj)", "নাসিরনগর (Nasirnagar)", "নবীনগর (Nabinagar)", "সরাইল (Sarail)", "কসবা (Kasba)", "আখাউড়া (Akhaura)", "বাঞ্ছারামপুর (Bancharampur)", "বিজয়নগর (Bijoynagar)"] },
      { id: "chandpur", name_bn: "চাঁদপুর", name_en: "Chandpur", lat: 23.2332, lon: 90.6712, upazilas: ["চাঁদপুর সদর (Chandpur Sadar)", "ফরিদগঞ্জ (Faridganj)", "হাইমচর (Haimchar)", "হাজীগঞ্জ (Hajiganj)", "কচুয়া (Kachua)", "মতলব উত্তর (Matlab Uttar)", "মতলব দক্ষিণ (Matlab Dakshin)", "শাহরাস্তি (Shahrasti)"] },
      { id: "noakhali", name_bn: "নোয়াখালী", name_en: "Noakhali", lat: 22.8696, lon: 91.0995, upazilas: ["নোয়াখালী সদর / সুধারাম (Noakhali Sadar)", "বেগমগঞ্জ (Begumganj)", "চাটখিল (Chatkhil)", "কোম্পানীগঞ্জ (Companiganj)", "হাতিয়া (Hatiya)", "সেনবাগ (Senbagh)", "সুবর্ণচর (Subarnachar)", "সোনাইমুড়ী (Sonaimuri)", "কবিরহাট (Kabirhat)"] },
      { id: "feni", name_bn: "ফেনী", name_en: "Feni", lat: 23.0159, lon: 91.3976, upazilas: ["ফেনী সদর (Feni Sadar)", "ছাগলনাইয়া (Chhagalnaiya)", "দাগনভূঞা (Daganbhuiyan)", "পরশুরাম (Parshuram)", "ফুলগাজী (Fulgazi)", "সোনাগাজী (Sonagazi)"] },
      { id: "lakshmipur", name_bn: "লক্ষ্মীপুর", name_en: "Lakshmipur", lat: 22.9447, lon: 90.8282, upazilas: ["লক্ষ্মীপুর সদর (Lakshmipur Sadar)", "রায়পুর (Raipur)", "রামগঞ্জ (Ramganj)", "রামগতি (Ramgati)", "কমলনগর (Kamalnagar)"] },
      { id: "rangamati", name_bn: "রাঙ্গামাটি", name_en: "Rangamati", lat: 22.6533, lon: 92.1789, upazilas: ["রাঙ্গামাটি সদর (Rangamati Sadar)", "বেলাইছড়ি (Belaichhari)", "বাঘাইছড়ি (Bagaichhari)", "বরকল (Barkal)", "জুরাছড়ি (Juraichhari)", "রাজস্থলী (Rajasthali)", "কাপ্তাই (Kaptai)", "লংগদু (Langadu)", "নানিয়ারচর (Naniarchar)", "কাউখালী (Kawkhali)"] },
      { id: "khagrachhari", name_bn: "খাগড়াছড়ি", name_en: "Khagrachhari", lat: 23.1193, lon: 91.9847, upazilas: ["খাগড়াছড়ি সদর (Khagrachhari Sadar)", "দীঘিনালা (Dighinala)", "পানছড়ি (Panchhari)", "লক্ষ্মীছড়ি (Lakshmichhari)", "মহালছড়ি (Mahalchhari)", "মানিকছড়ি (Manikchhari)", "রামগড় (Ramgarh)", "মাটিরাঙ্গা (Matiranga)", "গুইমারা (Guimara)"] },
      { id: "bandarban", name_bn: "বান্দরবান", name_en: "Bandarban", lat: 22.1953, lon: 92.2184, upazilas: ["বান্দরবান সদর (Bandarban Sadar)", "থানচি (Thanchi)", "লামা (Lama)", "নাইক্ষ্যংছড়ি (Naikhongchhari)", "আলীকদম (Alikadam)", "রোয়াংছড়ি (Rowangchhari)", "রুমা (Ruma)"] }
    ]
  },
  {
    id: "rajshahi",
    name_bn: "রাজশাহী বিভাগ",
    name_en: "Rajshahi Division",
    name_ar: "إقليم راجشاهي",
    districts: [
      { id: "rajshahi", name_bn: "রাজশাহী", name_en: "Rajshahi", lat: 24.3745, lon: 88.6042, upazilas: ["বোয়ালিয়া (Boalia)", "মতিহার / রুয়েট (Motihar / RUET)", "রাজপাড়া (Rajpara)", "শাহ মখদুম (Shah Makhdum)", "পবা (Paba)", "বাঘা (Bagha)", "বাগমারা (Bagmara)", "চারঘাট (Charghat)", "দুর্গাপুর (Durgapur)", "গোদাগাড়ী (Godagari)", "মোহনপুর (Mohanpur)", "পুঠিয়া (Puthia)", "তানোর (Tanore)"] },
      { id: "bogura", name_bn: "বগুড়া", name_en: "Bogura", lat: 24.8481, lon: 89.3730, upazilas: ["বগুড়া সদর (Bogura Sadar)", "আদমদীঘি (Adamdighi)", "ধুনট (Dhunat)", "দুপচাঁচিয়া (Dupchanchia)", "গাবতলী (Gabtali)", "কাহালু (Kahaloo)", "নন্দীগ্রাম (Nandigram)", "সারিয়াকান্দি (Sariakandi)", "শাজাহানপুর (Shajahanpur)", "শেরপুর (Sherpur)", "শিবগঞ্জ (Shibganj)", "সোনাতলা (Sonatala)"] },
      { id: "pabna", name_bn: "পাবনা", name_en: "Pabna", lat: 24.0063, lon: 89.2372, upazilas: ["পাবনা সদর (Pabna Sadar)", "আটঘরিয়া (Atgharia)", "বেড়া (Bera)", "ভাঙ্গুড়া (Bhangura)", "চাটমোহর (Chatmohar)", "ফরিদপুর (Faridpur)", "ঈশ্বরদী (Ishwardi)", "সাঁথিয়া (Santhia)", "সুজানগর (Sujanagar)"] },
      { id: "sirajganj", name_bn: "সিরাজগঞ্জ", name_en: "Sirajganj", lat: 24.4534, lon: 89.7007, upazilas: ["সিরাজগঞ্জ সদর (Sirajganj Sadar)", "বেলকুচি (Belkuchi)", "চৌহালী (Chauhali)", "কামারখন্দ (Kamarkhanda)", "কাজীপুর (Kazipur)", "রায়গঞ্জ (Raiganj)", "শাহজাদপুর (Shahjadpur)", "তাড়াশ (Tarash)", "উল্লাপাড়া (Ullahpara)"] },
      { id: "naogaon", name_bn: "নওগাঁ", name_en: "Naogaon", lat: 24.7936, lon: 88.9318, upazilas: ["নওগাঁ সদর (Naogaon Sadar)", "আত্রাই (Atrai)", "বদলগাছী (Badalgachhi)", "মান্দা (Manda)", "ধামইরহাট (Dhamoirhat)", "মহাদেবপুর (Mohadevpur)", "নিয়ামতপুর (Niamatpur)", "পত্নীতলা (Patnitala)", "পোরশা (Porsha)", "রাণীনগর (Raninagar)", "সাপাহার (Sapahar)"] },
      { id: "natore", name_bn: "নাটোর", name_en: "Natore", lat: 24.4206, lon: 89.0006, upazilas: ["নাটোর সদর (Natore Sadar)", "বাগাতিপাড়া (Bagatipara)", "বড়াইগ্রাম (Baraigram)", "গুরুদাসপুর (Gurudaspur)", "লালপুর (Lalpur)", "সিংড়া (Singra)", "নলডাঙ্গা (Naldanga)"] },
      { id: "chapainawabganj", name_bn: "চাঁপাইনবাবগঞ্জ", name_en: "Chapainawabganj", lat: 24.5965, lon: 88.2775, upazilas: ["চাঁপাইনবাবগঞ্জ সদর (Chapainawabganj Sadar)", "ভোলাহাট (Bholahat)", "গোমস্তাপুর (Gomastapur)", "নাচোল (Nachole)", "শিবগঞ্জ (Shibganj)"] },
      { id: "joypurhat", name_bn: "জয়পুরহাট", name_en: "Joypurhat", lat: 25.0968, lon: 89.0227, upazilas: ["জয়পুরহাট সদর (Joypurhat Sadar)", "আক্কেলপুর (Akkelpur)", "কালাই (Kalai)", "ক্ষেতলাল (Khetlal)", "পাঁচবিবি (Panchbibi)"] }
    ]
  },
  {
    id: "khulna",
    name_bn: "খুলনা বিভাগ",
    name_en: "Khulna Division",
    name_ar: "إقليم خولنا",
    districts: [
      { id: "khulna", name_bn: "খুলনা", name_en: "Khulna", lat: 22.8456, lon: 89.5403, upazilas: ["খুলনা সদর (Khulna Sadar)", "সোনাডাঙ্গা (Sonadanga)", "খালিশপুর (Khalishpur)", "দৌলতপুর (Daulatpur)", "খান জাহান আলী (Khan Jahan Ali)", "বটিয়াঘাটা (Batiaghata)", "দাকোপ (Dacope)", "ডুমুরিয়া (Dumuria)", "দিঘলিয়া (Dighalia)", "কয়রা (Koyra)", "পাইকগাছা (Paikgachha)", "ফুলতলা (Phultala)", "রূপসা (Rupsha)", "তেরখাদা (Terokhada)"] },
      { id: "jashore", name_bn: "যশোর", name_en: "Jashore", lat: 23.1664, lon: 89.2081, upazilas: ["যশোর সদর (Jashore Sadar)", "অভয়নগর (Abhaynagar)", "বাঘারপাড়া (Bagherpara)", "চৌগাছা (Chaugachha)", "ঝিকরগাছা (Jhikargachha)", "কেশবপুর (Keshabpur)", "মণিরামপুর (Manirampur)", "শার্শা (Sharsha)"] },
      { id: "kushtia", name_bn: "কুষ্টিয়া", name_en: "Kushtia", lat: 23.9013, lon: 89.1204, upazilas: ["কুষ্টিয়া সদর (Kushtia Sadar)", "কুমারখালী (Kumarkhali)", "খোকসা (Khoksa)", "মিরপুর (Mirpur)", "দৌলতপুর (Daulatpur)", "ভেড়ামারা (Bheramara)"] },
      { id: "satkhira", name_bn: "সাতক্ষীরা", name_en: "Satkhira", lat: 22.7185, lon: 89.0705, upazilas: ["সাতক্ষীরা সদর (Satkhira Sadar)", "আশাশুনি (Assasuni)", "দেবহাটা (Debhata)", "কলারোয়া (Kalaroa)", "কালীগঞ্জ (Kaliganj)", "শ্যামনগর (Shyamnagar)", "তালা (Tala)"] },
      { id: "bagerhat", name_bn: "বাগেরহাট", name_en: "Bagerhat", lat: 22.6516, lon: 89.7859, upazilas: ["বাগেরহাট সদর (Bagerhat Sadar)", "চিতলমারী (Chitalmari)", "ফকিরহাট (Fakirhat)", "কচুয়া (Kachua)", "মোল্লাহাট (Mollahat)", "মোংলা (Mongla)", "মোরেলগঞ্জ (Morrelganj)", "রামপাল (Rampal)", "শরণখোলা (Sarankhola)"] },
      { id: "jhenaidah", name_bn: "ঝিনাইদহ", name_en: "Jhenaidah", lat: 23.5450, lon: 89.1726, upazilas: ["ঝিনাইদহ সদর (Jhenaidah Sadar)", "হরিণাকুণ্ডু (Harinakunda)", "কালীগঞ্জ (Kaliganj)", "কোটচাঁদপুর (Kotchandpur)", "মহেশপুর (Maheshpur)", "শৈলকুপা (Shailkupa)"] },
      { id: "chuadanga", name_bn: "চুয়াডাঙ্গা", name_en: "Chuadanga", lat: 23.6402, lon: 88.8418, upazilas: ["চুয়াডাঙ্গা সদর (Chuadanga Sadar)", "আলমডাঙ্গা (Alamdanga)", "দামুড়হুদা (Damurhuda)", "জীবননগর (Jibannagar)"] },
      { id: "magura", name_bn: "মাগুরা", name_en: "Magura", lat: 23.4873, lon: 89.4199, upazilas: ["মাগুরা সদর (Magura Sadar)", "মহম্মদপুর (Mohammadpur)", "শালিখা (Shalikha)", "শ্রীপুর (Sreepur)"] },
      { id: "meherpur", name_bn: "মেহেরপুর", name_en: "Meherpur", lat: 23.7622, lon: 88.6318, upazilas: ["মেহেরপুর সদর (Meherpur Sadar)", "গাংনী (Gangni)", "মুজিবনগর (Mujibnagar)"] },
      { id: "narail", name_bn: "নড়াইল", name_en: "Narail", lat: 23.1725, lon: 89.5127, upazilas: ["নড়াইল সদর (Narail Sadar)", "কালিয়া (Kalia)", "লোহাগড়া (Lohagara)"] }
    ]
  },
  {
    id: "sylhet",
    name_bn: "সিলেট বিভাগ",
    name_en: "Sylhet Division",
    name_ar: "إقليم سيلهيت",
    districts: [
      { id: "sylhet", name_bn: "সিলেট", name_en: "Sylhet", lat: 24.8949, lon: 91.8687, upazilas: ["সিলেট সদর / সাস্ট (Sylhet Sadar / SUST)", "বালাগঞ্জ (Balaganj)", "বিয়ানীবাজার (Beanibazar)", "বিশ্বনাথ (Bishwanath)", "কোম্পানীগঞ্জ (Companiganj)", "ফেঞ্চুগঞ্জ (Fenchuganj)", "গোলাপগঞ্জ (Golapganj)", "গোয়াইনঘাট (Gowainghat)", "জৈন্তাপুর (Jaintiapur)", "কানাইঘাট (Kanaighat)", "জকিগঞ্জ (Zakiganj)", "দক্ষিণ সুরমা (Dakshin Surma)", "ওসমানীনগর (Osmaninagar)"] },
      { id: "moulvibazar", name_bn: "মৌলভীবাজার", name_en: "Moulvibazar", lat: 24.4829, lon: 91.7774, upazilas: ["মৌলভীবাজার সদর (Moulvibazar Sadar)", "বড়লেখা (Barlekha)", "জুড়ী (Juri)", "কমলগঞ্জ (Kamalganj)", "কুলাউড়া (Kulaura)", "রাজনগর (Rajnagar)", "শ্রীমঙ্গল (Sreemangal)"] },
      { id: "habiganj", name_bn: "হবিগঞ্জ", name_en: "Habiganj", lat: 24.3749, lon: 91.4155, upazilas: ["হবিগঞ্জ সদর (Habiganj Sadar)", "আজমিরীগঞ্জ (Ajmiriganj)", "বাহুবল (Bahubal)", "বানিয়াচং (Baniachong)", "চুনারুঘাট (Chunarughat)", "লাখাই (Lakhai)", "মাধবপুর (Madhabpur)", "নবীগঞ্জ (Nabiganj)", "শায়েস্তাগঞ্জ (Shayestaganj)"] },
      { id: "sunamganj", name_bn: "সুনামগঞ্জ", name_en: "Sunamganj", lat: 25.0658, lon: 91.3950, upazilas: ["সুনামগঞ্জ সদর (Sunamganj Sadar)", "বিশ্বম্ভরপুর (Bishwamvarpur)", "ছাতক (Chhatak)", "দিরাই (Derai)", "ধর্মপাশা (Dharamapasha)", "দোয়ারাবাজার (Dowarabazar)", "জগন্নাথপুর (Jagannathpur)", "জামালগঞ্জ (Jamalganj)", "শাল্লা (Shalla)", "তাহিরপুর (Tahirpur)", "শান্তিগঞ্জ (Shantiganj)", "মধ্যনগর (Madhyanagar)"] }
    ]
  },
  {
    id: "rangpur",
    name_bn: "রংপুর বিভাগ",
    name_en: "Rangpur Division",
    name_ar: "إقليم رانغبور",
    districts: [
      { id: "rangpur", name_bn: "রংপুর", name_en: "Rangpur", lat: 25.7439, lon: 89.2752, upazilas: ["রংপুর সদর (Rangpur Sadar)", "বদরগঞ্জ (Badarganj)", "গঙ্গাচড়া (Gangachara)", "কাউনিয়া (Kaunia)", "মিঠাপুকুর (Mithapukur)", "পীরগাছা (Pirgachha)", "পীরগঞ্জ (Pirganj)", "তারাগঞ্জ (Taraganj)"] },
      { id: "dinajpur", name_bn: "দিনাজপুর", name_en: "Dinajpur", lat: 25.6279, lon: 88.6332, upazilas: ["দিনাজপুর সদর (Dinajpur Sadar)", "বীরগঞ্জ (Birganj)", "খানসামা (Khansama)", "চিরিরবন্দর (Chirirbandar)", "পার্বতীপুর (Parbatipur)", "ফুলবাড়ী (Phulbari)", "বিরামপুর (Birampur)", "বোচাগঞ্জ (Bochaganj)", "কাহারোল (Kaharole)", "কোটালীপাড়া / নবাবগঞ্জ (Nawabganj)", "ঘোড়াঘাট (Ghoraghat)", "হাকিমপুর (Hakimpur)", "বিরল (Biral)"] },
      { id: "kurigram", name_bn: "কুড়িগ্রাম", name_en: "Kurigram", lat: 25.8054, lon: 89.6362, upazilas: ["কুড়িগ্রাম সদর (Kurigram Sadar)", "ভূরুঙ্গামারী (Bhurungamari)", "চর রাজিবপুর (Char Rajibpur)", "চিলমারী (Chilmari)", "ফুলবাড়ী (Phulbari)", "নাগেশ্বরী (Nageshwari)", "রাজারহাট (Rajarhat)", "রৌমারী (Raomari)", "উলিপুর (Ulipur)"] },
      { id: "gaibandha", name_bn: "গাইবান্ধা", name_en: "Gaibandha", lat: 25.3288, lon: 89.5281, upazilas: ["গাইবান্ধা সদর (Gaibandha Sadar)", "ফুলছড়ি (Fulchhari)", "গোবিন্দগঞ্জ (Gobindaganj)", "পলাশবাড়ী (Palashbari)", "সাদুল্লাপুর (Sadullapur)", "সাঘাটা (Saghata)", "সুন্দরগঞ্জ (Sundarganj)"] },
      { id: "nilphamari", name_bn: "নীলফামারী", name_en: "Nilphamari", lat: 25.9318, lon: 88.8561, upazilas: ["নীলফামারী সদর (Nilphamari Sadar)", "সৈয়দপুর (Saidpur)", "ডোমার (Domar)", "ডিমলা (Dimla)", "জলঢাকা (Jaldhaka)", "কিশোরগঞ্জ (Kishoreganj)"] },
      { id: "panchagarh", name_bn: "পঞ্চগড়", name_en: "Panchagarh", lat: 26.3411, lon: 88.5542, upazilas: ["পঞ্চগড় সদর (Panchagarh Sadar)", "আটোয়ারী (Atwari)", "বোদা (Boda)", "দেবীগঞ্জ (Debiganj)", "তেঁতুলিয়া (Tetulia)"] },
      { id: "thakurgaon", name_bn: "ঠাকুরগাঁও", name_en: "Thakurgaon", lat: 26.0337, lon: 88.4617, upazilas: ["ঠাকুরগাঁও সদর (Thakurgaon Sadar)", "বালিয়াডাঙ্গী (Baliadangi)", "হরিপুর (Haripur)", "পীরগঞ্জ (Pirganj)", "রাণীশংকৈল (Ranisankail)"] },
      { id: "lalmonirhat", name_bn: "লালমনিরহাট", name_en: "Lalmonirhat", lat: 25.9165, lon: 89.4532, upazilas: ["লালমনিরহাট সদর (Lalmonirhat Sadar)", "আদিতমারী (Aditmari)", "হাতীবান্ধা (Hatibandha)", "কালীগঞ্জ (Kaliganj)", "পাটগ্রাম (Patgram)"] }
    ]
  },
  {
    id: "barishal",
    name_bn: "বরিশাল বিভাগ",
    name_en: "Barishal Division",
    name_ar: "إقليم باريشال",
    districts: [
      { id: "barishal", name_bn: "বরিশাল", name_en: "Barishal", lat: 22.7010, lon: 90.3535, upazilas: ["বরিশাল সদর (Barishal Sadar)", "আগৈলঝাড়া (Agailjhara)", "বাবুগঞ্জ (Babuganj)", "বাকেরগঞ্জ (Bakerganj)", "বানারীপাড়া (Banaripara)", "গৌরনদী (Gournadi)", "হিজলা (Hizla)", "মেহেন্দিগঞ্জ (Mehendiganj)", "মুলাদী (Muladi)", "উজিরপুর (Wazirpur)"] },
      { id: "bhola", name_bn: "ভোলা", name_en: "Bhola", lat: 22.6859, lon: 90.6482, upazilas: ["ভোলা সদর (Bhola Sadar)", "বোরহানউদ্দিন (Borhanuddin)", "চরফ্যাশন (Char Fasson)", "দৌলতখান (Daulatkhan)", "লালমোহন (Lalmohan)", "মনপুরা (Manpura)", "তজুমদ্দিন (Tazumuddin)"] },
      { id: "patuakhali", name_bn: "পটুয়াখালী", name_en: "Patuakhali", lat: 22.3596, lon: 90.3299, upazilas: ["পটুয়াখালী সদর (Patuakhali Sadar)", "বাউফল (Bauphal)", "দশমিনা (Dashmina)", "গলাচিপা (Galachipa)", "কলাপাড়া (Kalapara)", "মির্জাগঞ্জ (Mirzaganj)", "দুমকি (Dumki)", "রাঙ্গাবালী (Rangabali)"] },
      { id: "pirojpur", name_bn: "পিরোজপুর", name_en: "Pirojpur", lat: 22.5841, lon: 89.9720, upazilas: ["পিরোজপুর সদর (Pirojpur Sadar)", "ভাণ্ডারিয়া (Bhandaria)", "কাউখালী (Kawkhali)", "মঠবাড়িয়া (Mathbaria)", "নাজিরপুর (Nazirpur)", "নেছারাবাদ / স্বরূপকাঠি (Nesarabad)", "ইন্দুরকানী (Indurkani)"] },
      { id: "barguna", name_bn: "বরগুনা", name_en: "Barguna", lat: 22.1592, lon: 90.1259, upazilas: ["বরগুনা সদর (Barguna Sadar)", "আমতলী (Amtali)", "বামনা (Bamna)", "বেতাগী (Betagi)", "পাথরঘাটা (Patharghata)", "তালতলী (Taltali)"] },
      { id: "jhalokati", name_bn: "ঝালকাঠি", name_en: "Jhalokati", lat: 22.6406, lon: 90.1987, upazilas: ["ঝালকাঠি সদর (Jhalokati Sadar)", "কাঁঠালিয়া (Kathalia)", "নলছিটি (Nalchity)", "রাজাপুর (Rajapur)"] }
    ]
  },
  {
    id: "mymensingh",
    name_bn: "ময়মনসিংহ বিভাগ",
    name_en: "Mymensingh Division",
    name_ar: "إقليم ميمنسينغ",
    districts: [
      { id: "mymensingh", name_bn: "ময়মনসিংহ", name_en: "Mymensingh", lat: 24.7471, lon: 90.4203, upazilas: ["ময়মনসিংহ সদর (Mymensingh Sadar)", "ভালুকা (Bhaluka)", "ত্রিশাল (Trishal)", "হালুয়াঘাট (Haluaghat)", "মুক্তাগাছা (Muktagachha)", "ধোবাউড়া (Dhobaura)", "ফুলবাড়িয়া (Fulbaria)", "গফরগাঁও (Gaffargaon)", "গৌরীপুর (Gauripur)", "ঈশ্বরগঞ্জ (Ishwarganj)", "নান্দাইল (Nandail)", "ফুলপুর (Phulpur)", "তারাকান্দা (Tarakanda)"] },
      { id: "jamalpur", name_bn: "জামালপুর", name_en: "Jamalpur", lat: 24.9375, lon: 89.9378, upazilas: ["জামালপুর সদর (Jamalpur Sadar)", "বকশীগঞ্জ (Baksiganj)", "দেওয়ানগঞ্জ (Dewanganj)", "ইসলামপুর (Islampur)", "মাদারগঞ্জ (Madarganj)", "মেলান্দহ (Melandaha)", "সরিষাবাড়ী (Sarishabari)"] },
      { id: "netrokona", name_bn: "নেত্রকোণা", name_en: "Netrokona", lat: 24.8709, lon: 90.7279, upazilas: ["নেত্রকোণা সদর (Netrokona Sadar)", "আটপাড়া (Atpara)", "বারহাট্টা (Barhatta)", "দুর্গাপুর (Durgapur)", "কলমাকান্দা (Kalmakanda)", "কেন্দুয়া (Kendua)", "খালিয়াজুরী (Khaliajuri)", "মদন (Madan)", "মোহনগঞ্জ (Mohanganj)", "পূর্বধলা (Purbadhala)"] },
      { id: "sherpur", name_bn: "শেরপুর", name_en: "Sherpur", lat: 25.0205, lon: 90.0153, upazilas: ["শেরপুর সদর (Sherpur Sadar)", "ঝিনাইগাতী (Jhenaigati)", "নকলা (Nakla)", "নালিতাবাড়ী (Nalitabari)", "শ্রীবরদী (Sreebardi)"] }
    ]
  }
]);

const GLOBAL_COUNTRIES_DIRECTORY = deepFreeze([
  { code: "BD", name: "Bangladesh", isBangladeshSpecial: true },
  {
    code: "AF", name: "Afghanistan", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 4.5, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Kabul", lat: 34.5553, lon: 69.2075 },
      { name: "Kandahar", lat: 31.6289, lon: 65.7372 },
      { name: "Herat", lat: 34.3529, lon: 62.2040 },
      { name: "Mazar-i-Sharif", lat: 36.7069, lon: 67.1147 },
      { name: "Jalalabad", lat: 34.4198, lon: 70.4474 },
      { name: "Kunduz", lat: 36.7286, lon: 68.8681 },
      { name: "Ghazni", lat: 33.5451, lon: 68.4174 },
      { name: "Baghlan", lat: 36.1393, lon: 68.7083 },
      { name: "Khost", lat: 33.3338, lon: 69.9372 },
      { name: "Bamyan", lat: 34.8100, lon: 67.8212 },
      { name: "Farah", lat: 32.3745, lon: 62.1164 },
      { name: "Lashkar Gah", lat: 31.5938, lon: 64.3716 },
      { name: "Taloqan", lat: 36.7360, lon: 69.5345 },
      { name: "Fayzabad", lat: 37.1166, lon: 70.5800 },
      { name: "Sheberghan", lat: 36.6676, lon: 65.7529 },
      { name: "Maymana", lat: 35.9214, lon: 64.7836 },
      { name: "Gardez", lat: 33.5974, lon: 69.2259 },
      { name: "Asadabad", lat: 34.8731, lon: 71.1469 },
      { name: "Zaranj", lat: 30.9596, lon: 61.8604 }
    ]
  },
  {
    code: "AL", name: "Albania", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tirana", lat: 41.3275, lon: 19.8187 },
      { name: "Durrës", lat: 41.3246, lon: 19.4565 },
      { name: "Vlorë", lat: 40.4661, lon: 19.4914 },
      { name: "Shkodër", lat: 42.0693, lon: 19.5033 },
      { name: "Elbasan", lat: 41.1125, lon: 20.0822 },
      { name: "Korçë", lat: 40.6186, lon: 20.7808 },
      { name: "Berat", lat: 40.7058, lon: 19.9522 }
    ]
  },
  {
    code: "DZ", name: "Algeria", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Algiers", lat: 36.7538, lon: 3.0588 },
      { name: "Oran", lat: 35.6971, lon: -0.6308 },
      { name: "Constantine", lat: 36.3650, lon: 6.6147 },
      { name: "Annaba", lat: 36.9000, lon: 7.7667 },
      { name: "Batna", lat: 35.5559, lon: 6.1741 },
      { name: "Sétif", lat: 36.1898, lon: 5.4108 },
      { name: "Tlemcen", lat: 34.8828, lon: -1.3167 },
      { name: "Béjaïa", lat: 36.7509, lon: 5.0567 },
      { name: "Biskra", lat: 34.8504, lon: 5.7280 },
      { name: "Ghardaïa", lat: 32.4909, lon: 3.6735 },
      { name: "Tamanrasset", lat: 22.7850, lon: 5.5228 },
      { name: "Ouargla", lat: 31.9493, lon: 5.3250 },
      { name: "Béchar", lat: 31.6167, lon: -2.2167 },
      { name: "Tindouf", lat: 27.6711, lon: -8.1474 },
      { name: "Skikda", lat: 36.8762, lon: 6.9092 },
      { name: "Jijel", lat: 36.8206, lon: 5.7667 },
      { name: "Mostaganem", lat: 35.9312, lon: 0.0892 },
      { name: "Sidi Bel Abbès", lat: 35.1899, lon: -0.6309 },
      { name: "Tiaret", lat: 35.3710, lon: 1.3170 },
      { name: "Djelfa", lat: 34.6728, lon: 3.2630 },
      { name: "Tébessa", lat: 35.4042, lon: 8.1242 },
      { name: "El Oued", lat: 33.3561, lon: 6.8632 },
      { name: "Adrar", lat: 27.8742, lon: -0.2939 }
    ]
  },
  {
    code: "AD", name: "Andorra", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Andorra la Vella", lat: 42.5063, lon: 1.5218 }]
  },
  {
    code: "AO", name: "Angola", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Luanda", lat: -8.8390, lon: 13.2894 }]
  },
  {
    code: "AG", name: "Antigua and Barbuda", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "St. John's", lat: 17.1274, lon: -61.8468 }]
  },
  {
    code: "AR", name: "Argentina", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -3.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Buenos Aires", lat: -34.6037, lon: -58.3816 },
      { name: "Córdoba", lat: -31.4201, lon: -64.1888 },
      { name: "Rosario", lat: -32.9442, lon: -60.6505 },
      { name: "Mendoza", lat: -32.8895, lon: -68.8458 },
      { name: "San Miguel de Tucumán", lat: -26.8083, lon: -65.2176 },
      { name: "La Plata", lat: -34.9205, lon: -57.9536 },
      { name: "Mar del Plata", lat: -38.0055, lon: -57.5426 },
      { name: "Salta", lat: -24.7821, lon: -65.4232 },
      { name: "Ushuaia", lat: -54.8019, lon: -68.3030 }
    ]
  },
  {
    code: "AM", name: "Armenia", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 4.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Yerevan", lat: 40.1792, lon: 44.4991 }]
  },
  {
    code: "AU", name: "Australia", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 10.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Sydney", lat: -33.8688, lon: 151.2093, tzHours: 10.0 },
      { name: "Melbourne", lat: -37.8136, lon: 144.9631, tzHours: 10.0 },
      { name: "Brisbane", lat: -27.4705, lon: 153.0260, tzHours: 10.0 },
      { name: "Perth", lat: -31.9505, lon: 115.8605, tzHours: 8.0 },
      { name: "Adelaide", lat: -34.9285, lon: 138.6007, tzHours: 9.5 },
      { name: "Canberra", lat: -35.2809, lon: 149.1300, tzHours: 10.0 },
      { name: "Gold Coast", lat: -28.0167, lon: 153.4000, tzHours: 10.0 },
      { name: "Newcastle", lat: -32.9283, lon: 151.7817, tzHours: 10.0 },
      { name: "Wollongong", lat: -34.4278, lon: 150.8931, tzHours: 10.0 },
      { name: "Hobart", lat: -42.8821, lon: 147.3272, tzHours: 10.0 },
      { name: "Darwin", lat: -12.4634, lon: 130.8456, tzHours: 9.5 },
      { name: "Cairns", lat: -16.9186, lon: 145.7781, tzHours: 10.0 },
      { name: "Townsville", lat: -19.2590, lon: 146.8169, tzHours: 10.0 },
      { name: "Geelong", lat: -38.1499, lon: 144.3617, tzHours: 10.0 },
      { name: "Alice Springs", lat: -23.6980, lon: 133.8807, tzHours: 9.5 },
      { name: "Sunshine Coast", lat: -26.6500, lon: 153.0667, tzHours: 10.0 },
      { name: "Toowoomba", lat: -27.5598, lon: 151.9507, tzHours: 10.0 },
      { name: "Ballarat", lat: -37.5622, lon: 143.8503, tzHours: 10.0 },
      { name: "Bendigo", lat: -36.7570, lon: 144.2794, tzHours: 10.0 },
      { name: "Launceston", lat: -41.4332, lon: 147.1441, tzHours: 10.0 },
      { name: "Mackay", lat: -21.1425, lon: 149.1821, tzHours: 10.0 },
      { name: "Rockhampton", lat: -23.3791, lon: 150.5100, tzHours: 10.0 },
      { name: "Bunbury", lat: -33.3271, lon: 115.6414, tzHours: 8.0 },
      { name: "Broome", lat: -17.9614, lon: 122.2359, tzHours: 8.0 }
    ]
  },
  {
    code: "AT", name: "Austria", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Vienna", lat: 48.2082, lon: 16.3738 },
      { name: "Graz", lat: 47.0707, lon: 15.4395 },
      { name: "Salzburg", lat: 47.8095, lon: 13.0550 },
      { name: "Linz", lat: 48.3069, lon: 14.2858 },
      { name: "Innsbruck", lat: 47.2692, lon: 11.4041 },
      { name: "Klagenfurt", lat: 46.6365, lon: 14.3122 }
    ]
  },
  {
    code: "AZ", name: "Azerbaijan", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 4.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Baku", lat: 40.4093, lon: 49.8671 },
      { name: "Ganja", lat: 40.6828, lon: 46.3606 },
      { name: "Lankaran", lat: 38.7529, lon: 48.8475 },
      { name: "Mingachevir", lat: 40.7703, lon: 47.0496 },
      { name: "Nakhchivan", lat: 39.2089, lon: 45.4122 },
      { name: "Shaki", lat: 41.1975, lon: 47.1706 }
    ]
  },
  {
    code: "BS", name: "Bahamas", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Nassau", lat: 25.0443, lon: -77.3504 },
      { name: "Freeport", lat: 26.5285, lon: -78.6966 }
    ]
  },
  {
    code: "BH", name: "Bahrain", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 0.0, ishaFixedMins: 90, asrShadowFactor: 1,
    cities: [
      { name: "Manama", lat: 26.2285, lon: 50.5860 },
      { name: "Muharraq", lat: 26.2572, lon: 50.6119 },
      { name: "Riffa", lat: 26.1300, lon: 50.5550 }
    ]
  },
  {
    code: "BB", name: "Barbados", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Bridgetown", lat: 13.0975, lon: -59.6145 }]
  },
  {
    code: "BY", name: "Belarus", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Minsk", lat: 53.9006, lon: 27.5590 }]
  },
  {
    code: "BE", name: "Belgium", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Brussels", lat: 50.8503, lon: 4.3517 },
      { name: "Antwerp", lat: 51.2194, lon: 4.4025 },
      { name: "Ghent", lat: 51.0543, lon: 3.7174 },
      { name: "Charleroi", lat: 50.4108, lon: 4.4446 },
      { name: "Liège", lat: 50.6326, lon: 5.5797 },
      { name: "Bruges", lat: 51.2093, lon: 3.2247 }
    ]
  },
  {
    code: "BZ", name: "Belize", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Belmopan", lat: 17.2510, lon: -88.7590 },
      { name: "Belize City", lat: 17.5046, lon: -88.1962 }
    ]
  },
  {
    code: "BJ", name: "Benin", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Porto-Novo", lat: 6.4969, lon: 2.6289 },
      { name: "Parakou", lat: 9.3372, lon: 2.6303 }
    ]
  },
  {
    code: "BT", name: "Bhutan", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 6.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [{ name: "Thimphu", lat: 27.4728, lon: 89.6393 }]
  },
  {
    code: "BO", name: "Bolivia", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "La Paz", lat: -16.4897, lon: -68.1193 },
      { name: "Santa Cruz de la Sierra", lat: -17.7833, lon: -63.1821 },
      { name: "Cochabamba", lat: -17.4140, lon: -66.1653 }
    ]
  },
  {
    code: "BA", name: "Bosnia and Herzegovina", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Sarajevo", lat: 43.8563, lon: 18.4131 },
      { name: "Mostar", lat: 43.3438, lon: 17.8078 },
      { name: "Tuzla", lat: 44.5384, lon: 18.6763 },
      { name: "Banja Luka", lat: 44.7722, lon: 17.1910 },
      { name: "Zenica", lat: 44.2017, lon: 17.9040 },
      { name: "Bihać", lat: 44.8120, lon: 15.8686 }
    ]
  },
  {
    code: "BW", name: "Botswana", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Gaborone", lat: -24.6282, lon: 25.9231 },
      { name: "Francistown", lat: -21.1661, lon: 27.5144 }
    ]
  },
  {
    code: "BR", name: "Brazil", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -3.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "São Paulo", lat: -23.5505, lon: -46.6333 },
      { name: "Rio de Janeiro", lat: -22.9068, lon: -43.1729 },
      { name: "Brasília", lat: -15.7975, lon: -47.8919 },
      { name: "Salvador", lat: -12.9714, lon: -38.5014, tzHours: -3.0 },
      { name: "Fortaleza", lat: -3.7172, lon: -38.5433, tzHours: -3.0 },
      { name: "Belo Horizonte", lat: -19.9167, lon: -43.9345, tzHours: -3.0 },
      { name: "Manaus", lat: -3.1190, lon: -60.0217, tzHours: -4.0 },
      { name: "Curitiba", lat: -25.4284, lon: -49.2733, tzHours: -3.0 },
      { name: "Recife", lat: -8.0476, lon: -34.8770, tzHours: -3.0 },
      { name: "Porto Alegre", lat: -30.0346, lon: -51.2177, tzHours: -3.0 },
      { name: "Foz do Iguaçu", lat: -25.5163, lon: -54.5854, tzHours: -3.0 },
      { name: "Belém", lat: -1.4558, lon: -48.4902, tzHours: -3.0 },
      { name: "Goiânia", lat: -16.6869, lon: -49.2648, tzHours: -3.0 },
      { name: "Campinas", lat: -22.9099, lon: -47.0626, tzHours: -3.0 },
      { name: "São Luís", lat: -2.5307, lon: -44.3068, tzHours: -3.0 },
      { name: "Maceió", lat: -9.6658, lon: -35.7353, tzHours: -3.0 },
      { name: "Natal", lat: -5.7945, lon: -35.2110, tzHours: -3.0 },
      { name: "Campo Grande", lat: -20.4697, lon: -54.6201, tzHours: -4.0 },
      { name: "Cuiabá", lat: -15.6014, lon: -56.0979, tzHours: -4.0 },
      { name: "Florianópolis", lat: -27.5954, lon: -48.5480, tzHours: -3.0 }
    ]
  },
  {
    code: "BN", name: "Brunei Darussalam", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bandar Seri Begawan", lat: 4.9031, lon: 114.9398 },
      { name: "Kuala Belait", lat: 4.5836, lon: 114.2312 },
      { name: "Tutong", lat: 4.8028, lon: 114.6492 }
    ]
  },
  {
    code: "BG", name: "Bulgaria", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Sofia", lat: 42.6977, lon: 23.3219 }]
  },
  {
    code: "BF", name: "Burkina Faso", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Ouagadougou", lat: 12.3714, lon: -1.5197 },
      { name: "Bobo-Dioulasso", lat: 11.1771, lon: -4.2979 }
    ]
  },
  {
    code: "BI", name: "Burundi", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Gitega", lat: -3.4271, lon: 29.9246 },
      { name: "Bujumbura", lat: -3.3614, lon: 29.3599 }
    ]
  },
  {
    code: "CV", name: "Cabo Verde", regionCode: "ME", subRegion: "AFRICA", tzHours: -1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Praia", lat: 14.9330, lon: -23.5133 },
      { name: "Mindelo", lat: 16.8901, lon: -24.9804 }
    ]
  },
  {
    code: "KH", name: "Cambodia", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 7.0, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Phnom Penh", lat: 11.5564, lon: 104.9282 }]
  },
  {
    code: "CM", name: "Cameroon", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Yaoundé", lat: 3.8480, lon: 11.5021 },
      { name: "Douala", lat: 4.0511, lon: 9.7679 }
    ]
  },
  {
    code: "CA", name: "Canada", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Toronto", lat: 43.6532, lon: -79.3832, tzHours: -5.0 },
      { name: "Montreal", lat: 45.5017, lon: -73.5673, tzHours: -5.0 },
      { name: "Ottawa", lat: 45.4215, lon: -75.6972, tzHours: -5.0 },
      { name: "Vancouver", lat: 49.2827, lon: -123.1207, tzHours: -8.0 },
      { name: "Calgary", lat: 51.0447, lon: -114.0719, tzHours: -7.0 },
      { name: "Edmonton", lat: 53.5461, lon: -113.4938, tzHours: -7.0 },
      { name: "Winnipeg", lat: 49.8951, lon: -97.1384, tzHours: -6.0 },
      { name: "Halifax", lat: 44.6488, lon: -63.5752, tzHours: -4.0 },
      { name: "Mississauga", lat: 43.5890, lon: -79.6441, tzHours: -5.0 },
      { name: "London (ON)", lat: 42.9849, lon: -81.2453, tzHours: -5.0 },
      { name: "Windsor", lat: 42.3149, lon: -83.0364, tzHours: -5.0 },
      { name: "Quebec City", lat: 46.8139, lon: -71.2080, tzHours: -5.0 },
      { name: "Surrey", lat: 49.1913, lon: -122.8490, tzHours: -8.0 },
      { name: "Victoria", lat: 48.4284, lon: -123.3656, tzHours: -8.0 },
      { name: "Saskatoon", lat: 52.1579, lon: -106.6702, tzHours: -6.0 },
      { name: "Regina", lat: 50.4452, lon: -104.6189, tzHours: -6.0 },
      { name: "St. John's", lat: 47.5615, lon: -52.7126, tzHours: -3.5 },
      { name: "Kitchener / Waterloo", lat: 43.4516, lon: -80.4925, tzHours: -5.0 },
      { name: "Kingston (ON)", lat: 44.2312, lon: -76.4860, tzHours: -5.0 },
      { name: "Sudbury", lat: 46.4917, lon: -80.9930, tzHours: -5.0 },
      { name: "Thunder Bay", lat: 48.3809, lon: -89.2477, tzHours: -5.0 },
      { name: "Sherbrooke", lat: 45.4042, lon: -71.8929, tzHours: -5.0 },
      { name: "Moncton", lat: 46.0878, lon: -64.7782, tzHours: -4.0 },
      { name: "Fredericton", lat: 45.9636, lon: -66.6431, tzHours: -4.0 },
      { name: "Charlottetown", lat: 46.2382, lon: -63.1311, tzHours: -4.0 },
      { name: "Red Deer", lat: 52.2681, lon: -113.8112, tzHours: -7.0 },
      { name: "Lethbridge", lat: 49.6956, lon: -112.8451, tzHours: -7.0 },
      { name: "Fort McMurray", lat: 56.7267, lon: -111.3790, tzHours: -7.0 },
      { name: "Kelowna", lat: 49.8880, lon: -119.4960, tzHours: -8.0 },
      { name: "Abbotsford", lat: 49.0504, lon: -122.3045, tzHours: -8.0 },
      { name: "Prince George", lat: 53.9171, lon: -122.7497, tzHours: -8.0 },
      { name: "Whitehorse", lat: 60.7212, lon: -135.0568, tzHours: -7.0 },
      { name: "Yellowknife", lat: 62.4540, lon: -114.3718, tzHours: -7.0 }
    ]
  },
  {
    code: "CF", name: "Central African Republic", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bangui", lat: 4.3947, lon: 18.5582 },
      { name: "Bambari", lat: 5.7679, lon: 20.6756 }
    ]
  },
  {
    code: "TD", name: "Chad", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "N'Djamena", lat: 12.1348, lon: 15.0557 }]
  },
  {
    code: "CL", name: "Chile", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Santiago", lat: -33.4489, lon: -70.6693 },
      { name: "Valparaíso", lat: -33.0472, lon: -71.6127 },
      { name: "Concepción", lat: -36.8201, lon: -73.0444 },
      { name: "Antofagasta", lat: -23.6509, lon: -70.3975 },
      { name: "Punta Arenas", lat: -53.1638, lon: -70.9171 }
    ]
  },
  {
    code: "CN", name: "China", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Beijing", lat: 39.9042, lon: 116.4074 },
      { name: "Shanghai", lat: 31.2304, lon: 121.4737 },
      { name: "Guangzhou", lat: 23.1291, lon: 113.2644 },
      { name: "Urumqi", lat: 43.8256, lon: 87.6168 },
      { name: "Yinchuan", lat: 38.4872, lon: 106.2309 },
      { name: "Xi'an", lat: 34.3416, lon: 108.9398 },
      { name: "Shenzhen", lat: 22.5431, lon: 114.0579 },
      { name: "Chengdu", lat: 30.5728, lon: 104.0668 },
      { name: "Wuhan", lat: 30.5928, lon: 114.3055 },
      { name: "Lanzhou", lat: 36.0611, lon: 103.8343 },
      { name: "Xining", lat: 36.6171, lon: 101.7782 },
      { name: "Kashgar", lat: 39.4677, lon: 75.9898 },
      { name: "Kunming", lat: 24.8801, lon: 102.8329 },
      { name: "Hangzhou", lat: 30.2741, lon: 120.1551 },
      { name: "Nanjing", lat: 32.0603, lon: 118.7969 },
      { name: "Yiwu", lat: 29.3068, lon: 120.0750 },
      { name: "Tianjin", lat: 39.3434, lon: 117.3616 },
      { name: "Chongqing", lat: 29.4316, lon: 106.9123 },
      { name: "Dongguan", lat: 23.0207, lon: 113.7518 },
      { name: "Shenyang", lat: 41.8057, lon: 123.4315 },
      { name: "Harbin", lat: 45.8038, lon: 126.5350 },
      { name: "Zhengzhou", lat: 34.7466, lon: 113.6253 },
      { name: "Changsha", lat: 28.2282, lon: 112.9388 },
      { name: "Jinan", lat: 36.6512, lon: 117.1201 },
      { name: "Qingdao", lat: 36.0671, lon: 120.3826 },
      { name: "Hohhot", lat: 40.8424, lon: 111.7492 },
      { name: "Linxia", lat: 35.6012, lon: 103.2105 },
      { name: "Hotan", lat: 37.1142, lon: 79.9222 },
      { name: "Aksu", lat: 41.1688, lon: 80.2606 },
      { name: "Korla", lat: 41.7641, lon: 86.1453 },
      { name: "Turpan", lat: 42.9513, lon: 89.1898 }
    ]
  },
  {
    code: "CO", name: "Colombia", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bogotá", lat: 4.7110, lon: -74.0721 },
      { name: "Medellín", lat: 6.2442, lon: -75.5812 },
      { name: "Cali", lat: 3.4516, lon: -76.5320 },
      { name: "Barranquilla", lat: 10.9685, lon: -74.7813 },
      { name: "Cartagena", lat: 10.3910, lon: -75.4794 }
    ]
  },
  {
    code: "KM", name: "Comoros", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Moroni", lat: -11.7172, lon: 43.2473 }]
  },
  {
    code: "CG", name: "Congo", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Brazzaville", lat: -4.2634, lon: 15.2429 },
      { name: "Pointe-Noire", lat: -4.7692, lon: 11.8664 }
    ]
  },
  {
    code: "CD", name: "Congo (Democratic Republic)", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Kinshasa", lat: -4.4419, lon: 15.2663, tzHours: 1.0 },
      { name: "Lubumbashi", lat: -11.6876, lon: 27.5026, tzHours: 2.0 },
      { name: "Goma", lat: -1.6585, lon: 29.2205, tzHours: 2.0 },
      { name: "Kisangani", lat: 0.5153, lon: 25.1910, tzHours: 2.0 }
    ]
  },
  {
    code: "CR", name: "Costa Rica", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "San José", lat: 9.9281, lon: -84.0907 },
      { name: "Limón", lat: 9.9907, lon: -83.0360 }
    ]
  },
  {
    code: "HR", name: "Croatia (Hrvatska)", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Zagreb", lat: 45.8150, lon: 15.9819 }]
  },
  {
    code: "CU", name: "Cuba", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Havana", lat: 23.1136, lon: -82.3666 },
      { name: "Santiago de Cuba", lat: 20.0247, lon: -75.8219 }
    ]
  },
  {
    code: "CY", name: "Cyprus", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Nicosia", lat: 35.1856, lon: 33.3823 }]
  },
  {
    code: "CZ", name: "Czech Republic", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Prague", lat: 50.0755, lon: 14.4378 }]
  },
  {
    code: "CI", name: "Côte d'Ivoire", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Abidjan", lat: 5.3600, lon: -4.0083 },
      { name: "Yamoussoukro", lat: 6.8276, lon: -5.2893 },
      { name: "Bouaké", lat: 7.6939, lon: -5.0303 },
      { name: "Korhogo", lat: 9.4580, lon: -5.6296 }
    ]
  },
  {
    code: "DK", name: "Denmark", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Copenhagen", lat: 55.6761, lon: 12.5683 },
      { name: "Aarhus", lat: 56.1629, lon: 10.2039 }
    ]
  },
  {
    code: "DJ", name: "Djibouti", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Djibouti City", lat: 11.8251, lon: 42.5903 }]
  },
  {
    code: "DM", name: "Dominica", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Roseau", lat: 15.3092, lon: -61.3794 }]
  },
  {
    code: "DO", name: "Dominican Republic", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Santo Domingo", lat: 18.4861, lon: -69.9312 },
      { name: "Santiago de los Caballeros", lat: 19.4517, lon: -70.6970 }
    ]
  },
  {
    code: "EC", name: "Ecuador", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Quito", lat: -0.1807, lon: -78.4678 },
      { name: "Guayaquil", lat: -2.1710, lon: -79.9224 },
      { name: "Cuenca", lat: -2.9001, lon: -79.0059 }
    ]
  },
  {
    code: "EG", name: "Egypt", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 19.5, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Cairo", lat: 30.0444, lon: 31.2357 },
      { name: "Alexandria", lat: 31.2001, lon: 29.9187 },
      { name: "Giza", lat: 30.0131, lon: 31.2089 },
      { name: "Port Said", lat: 31.2653, lon: 32.3019 },
      { name: "Suez", lat: 29.9668, lon: 32.5498 },
      { name: "Luxor", lat: 25.6872, lon: 32.6396 },
      { name: "Aswan", lat: 24.0889, lon: 32.8998 },
      { name: "Mansoura", lat: 31.0409, lon: 31.3785 },
      { name: "Tanta", lat: 30.7865, lon: 31.0004 },
      { name: "Zagazig", lat: 30.5765, lon: 31.5041 },
      { name: "Ismailia", lat: 30.5965, lon: 32.2715 },
      { name: "Faiyum", lat: 29.3084, lon: 30.8428 },
      { name: "Minya", lat: 28.0871, lon: 30.7618 },
      { name: "Asyut", lat: 27.1783, lon: 31.1859 },
      { name: "Sohag", lat: 26.5591, lon: 31.6957 },
      { name: "Qena", lat: 26.1551, lon: 32.7160 },
      { name: "Hurghada", lat: 27.2579, lon: 33.8116 },
      { name: "Sharm El Sheikh", lat: 27.9158, lon: 34.3300 },
      { name: "Marsa Matruh", lat: 31.3543, lon: 27.2373 },
      { name: "Damanhur", lat: 31.0341, lon: 30.4682 },
      { name: "Damietta", lat: 31.4175, lon: 31.8144 },
      { name: "Kafr El Sheikh", lat: 31.1107, lon: 30.9388 },
      { name: "Beni Suef", lat: 29.0661, lon: 31.0994 },
      { name: "El Arish", lat: 31.1321, lon: 33.8033 },
      { name: "Siwa", lat: 29.2032, lon: 25.5195 },
      { name: "Kharga", lat: 25.4514, lon: 30.5464 }
    ]
  },
  {
    code: "SV", name: "El Salvador", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "San Salvador", lat: 13.6929, lon: -89.2182 },
      { name: "Santa Ana", lat: 13.9942, lon: -89.5597 }
    ]
  },
  {
    code: "GQ", name: "Equatorial Guinea", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Malabo", lat: 3.7504, lon: 8.7371 },
      { name: "Bata", lat: 1.8639, lon: 9.7658 }
    ]
  },
  {
    code: "ER", name: "Eritrea", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Asmara", lat: 15.3229, lon: 38.9251 },
      { name: "Massawa", lat: 15.6081, lon: 39.4746 },
      { name: "Assab", lat: 13.0092, lon: 42.7394 }
    ]
  },
  {
    code: "EE", name: "Estonia", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tallinn", lat: 59.4370, lon: 24.7536 },
      { name: "Tartu", lat: 58.3780, lon: 26.7290 }
    ]
  },
  {
    code: "SZ", name: "Eswatini", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Mbabane", lat: -26.3054, lon: 31.1367 }]
  },
  {
    code: "ET", name: "Ethiopia", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Addis Ababa", lat: 9.0320, lon: 38.7469 },
      { name: "Dire Dawa", lat: 9.6009, lon: 41.8501 }
    ]
  },
  {
    code: "FJ", name: "Fiji", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 12.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Suva", lat: -18.1416, lon: 178.4419 },
      { name: "Lautoka", lat: -17.6169, lon: 177.4505 }
    ]
  },
  {
    code: "FI", name: "Finland", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Helsinki", lat: 60.1699, lon: 24.9384 },
      { name: "Espoo", lat: 60.2055, lon: 24.6559 }
    ]
  },
  {
    code: "FR", name: "France", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Paris", lat: 48.8566, lon: 2.3522 },
      { name: "Marseille", lat: 43.2965, lon: 5.3698 },
      { name: "Lyon", lat: 45.7640, lon: 4.8357 },
      { name: "Toulouse", lat: 43.6047, lon: 1.4442 },
      { name: "Nice", lat: 43.7102, lon: 7.2620 },
      { name: "Lille", lat: 50.6292, lon: 3.0573 },
      { name: "Nantes", lat: 47.2184, lon: -1.5536 },
      { name: "Strasbourg", lat: 48.5734, lon: 7.7521 },
      { name: "Montpellier", lat: 43.6108, lon: 3.8767 },
      { name: "Bordeaux", lat: 44.8378, lon: -0.5792 },
      { name: "Rennes", lat: 48.1173, lon: -1.6778 },
      { name: "Grenoble", lat: 45.1885, lon: 5.7245 },
      { name: "Reims", lat: 49.2583, lon: 4.0317 },
      { name: "Saint-Étienne", lat: 45.4397, lon: 4.3872 },
      { name: "Toulon", lat: 43.1242, lon: 5.9280 },
      { name: "Angers", lat: 47.4784, lon: -0.5632 },
      { name: "Dijon", lat: 47.3220, lon: 5.0415 },
      { name: "Brest", lat: 48.3904, lon: -4.4861 },
      { name: "Le Havre", lat: 49.4944, lon: 0.1079 },
      { name: "Clermont-Ferrand", lat: 45.7772, lon: 3.0870 },
      { name: "Perpignan", lat: 42.6887, lon: 2.8948 },
      { name: "Metz", lat: 49.1193, lon: 6.1757 }
    ]
  },
  {
    code: "GA", name: "Gabon", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Libreville", lat: 0.4162, lon: 9.4673 },
      { name: "Port-Gentil", lat: -0.7193, lon: 8.7815 }
    ]
  },
  {
    code: "GM", name: "Gambia", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Banjul", lat: 13.4549, lon: -16.5790 },
      { name: "Basse Santa Su", lat: 13.3099, lon: -14.2137 }
    ]
  },
  {
    code: "GE", name: "Georgia", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 4.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Tbilisi", lat: 41.7151, lon: 44.8271 },
      { name: "Batumi", lat: 41.6168, lon: 41.6367 },
      { name: "Kutaisi", lat: 42.2662, lon: 42.7180 }
    ]
  },
  {
    code: "DE", name: "Germany", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Berlin", lat: 52.5200, lon: 13.4050 },
      { name: "Hamburg", lat: 53.5511, lon: 9.9937 },
      { name: "Munich", lat: 48.1351, lon: 11.5820 },
      { name: "Cologne", lat: 50.9375, lon: 6.9603 },
      { name: "Frankfurt", lat: 50.1109, lon: 8.6821 },
      { name: "Stuttgart", lat: 48.7758, lon: 9.1829 },
      { name: "Düsseldorf", lat: 51.2277, lon: 6.7735 },
      { name: "Dortmund", lat: 51.5136, lon: 7.4653 },
      { name: "Leipzig", lat: 51.3397, lon: 12.3731 },
      { name: "Bremen", lat: 53.0793, lon: 8.8017 },
      { name: "Dresden", lat: 51.0504, lon: 13.7373 },
      { name: "Hanover", lat: 52.3759, lon: 9.7320 },
      { name: "Nuremberg", lat: 49.4521, lon: 11.0767 },
      { name: "Bielefeld", lat: 52.0302, lon: 8.5325 },
      { name: "Bonn", lat: 50.7374, lon: 7.0982 },
      { name: "Münster", lat: 51.9607, lon: 7.6261 },
      { name: "Karlsruhe", lat: 49.0069, lon: 8.4037 },
      { name: "Mannheim", lat: 49.4875, lon: 8.4660 },
      { name: "Augsburg", lat: 48.3705, lon: 10.8978 },
      { name: "Wiesbaden", lat: 50.0782, lon: 8.2398 },
      { name: "Kiel", lat: 54.3233, lon: 10.1228 },
      { name: "Rostock", lat: 54.0924, lon: 12.0991 },
      { name: "Freiburg", lat: 47.9990, lon: 7.8421 }
    ]
  },
  {
    code: "GH", name: "Ghana", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Accra", lat: 5.6037, lon: -0.1870 },
      { name: "Kumasi", lat: 6.6885, lon: -1.6244 }
    ]
  },
  {
    code: "GR", name: "Greece", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Athens", lat: 37.9838, lon: 23.7275 },
      { name: "Thessaloniki", lat: 40.6401, lon: 22.9444 }
    ]
  },
  {
    code: "GD", name: "Grenada", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "St. George's", lat: 12.0561, lon: -61.7488 }]
  },
  {
    code: "GT", name: "Guatemala", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Guatemala City", lat: 14.6349, lon: -90.5069 },
      { name: "Quetzaltenango", lat: 14.8347, lon: -91.5181 }
    ]
  },
  {
    code: "GN", name: "Guinea", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Conakry", lat: 9.6412, lon: -13.5784 }]
  },
  {
    code: "GW", name: "Guinea-Bissau", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bissau", lat: 11.8817, lon: -15.6178 },
      { name: "Bafatá", lat: 12.1658, lon: -14.6617 }
    ]
  },
  {
    code: "GY", name: "Guyana", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Georgetown", lat: 6.8013, lon: -58.1551 },
      { name: "New Amsterdam", lat: 6.2479, lon: -57.5171 }
    ]
  },
  {
    code: "HT", name: "Haiti", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Port-au-Prince", lat: 18.5944, lon: -72.3074 },
      { name: "Cap-Haïtien", lat: 19.7592, lon: -72.1982 }
    ]
  },
  {
    code: "HN", name: "Honduras", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tegucigalpa", lat: 14.0723, lon: -87.1921 },
      { name: "San Pedro Sula", lat: 15.5050, lon: -88.0250 }
    ]
  },
  {
    code: "HK", name: "Hong Kong", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Hong Kong", lat: 22.3193, lon: 114.1694 }]
  },
  {
    code: "HU", name: "Hungary", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Budapest", lat: 47.4979, lon: 19.0402 }]
  },
  {
    code: "IS", name: "Iceland", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Reykjavik", lat: 64.1466, lon: -21.9426 },
      { name: "Akureyri", lat: 65.6885, lon: -18.1262 }
    ]
  },
  {
    code: "IN", name: "India", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 5.5, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Kolkata", lat: 22.5726, lon: 88.3639 },
      { name: "New Delhi", lat: 28.6139, lon: 77.2090 },
      { name: "Mumbai", lat: 19.0760, lon: 72.8777 },
      { name: "Hyderabad", lat: 17.3850, lon: 78.4867 },
      { name: "Bengaluru", lat: 12.9716, lon: 77.5946 },
      { name: "Chennai", lat: 13.0827, lon: 80.2707 },
      { name: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
      { name: "Pune", lat: 18.5204, lon: 73.8567 },
      { name: "Surat", lat: 21.1702, lon: 72.8311 },
      { name: "Jaipur", lat: 26.9124, lon: 75.7873 },
      { name: "Lucknow", lat: 26.8467, lon: 80.9462 },
      { name: "Kanpur", lat: 26.4499, lon: 80.3319 },
      { name: "Nagpur", lat: 21.1458, lon: 79.0882 },
      { name: "Patna", lat: 25.5941, lon: 85.1376 },
      { name: "Bhopal", lat: 23.2599, lon: 77.4126 },
      { name: "Guwahati", lat: 26.1445, lon: 91.7362 },
      { name: "Agartala", lat: 23.8315, lon: 91.2868 },
      { name: "Silchar", lat: 24.8333, lon: 92.7789 },
      { name: "Murshidabad", lat: 24.1759, lon: 88.2802 },
      { name: "Malda", lat: 25.0108, lon: 88.1411 },
      { name: "Srinagar", lat: 34.0837, lon: 74.7973 },
      { name: "Kochi", lat: 9.9312, lon: 76.2673 },
      { name: "Kozhikode", lat: 11.2588, lon: 75.7804 },
      { name: "Asansol", lat: 23.6739, lon: 86.9524 },
      { name: "Siliguri", lat: 26.7271, lon: 88.3953 },
      { name: "Cooch Behar", lat: 26.3452, lon: 89.4482 },
      { name: "Krishnanagar", lat: 23.4012, lon: 88.5015 },
      { name: "Bardhaman", lat: 23.2324, lon: 87.8615 },
      { name: "Kharagpur", lat: 22.3460, lon: 87.2320 },
      { name: "Karimganj", lat: 24.8692, lon: 92.3574 },
      { name: "Dhubri", lat: 26.0207, lon: 89.9743 },
      { name: "Shillong", lat: 25.5788, lon: 91.8933 },
      { name: "Imphal", lat: 24.8170, lon: 93.9368 },
      { name: "Aizawl", lat: 23.7271, lon: 92.7176 },
      { name: "Aligarh", lat: 27.8974, lon: 78.0880 },
      { name: "Deoband", lat: 29.6922, lon: 77.6815 },
      { name: "Varanasi", lat: 25.3176, lon: 82.9739 },
      { name: "Prayagraj", lat: 25.4358, lon: 81.8463 },
      { name: "Agra", lat: 27.1767, lon: 78.0081 },
      { name: "Bareilly", lat: 28.3670, lon: 79.4304 },
      { name: "Moradabad", lat: 28.8386, lon: 78.7733 },
      { name: "Azamgarh", lat: 26.0739, lon: 83.1859 },
      { name: "Gorakhpur", lat: 26.7606, lon: 83.3732 },
      { name: "Kishanganj", lat: 26.0917, lon: 87.9384 },
      { name: "Purnia", lat: 25.7771, lon: 87.4753 },
      { name: "Ranchi", lat: 23.3441, lon: 85.3096 },
      { name: "Indore", lat: 22.7196, lon: 75.8577 },
      { name: "Aurangabad", lat: 19.8762, lon: 75.3433 },
      { name: "Jammu", lat: 32.7266, lon: 74.8570 },
      { name: "Amritsar", lat: 31.6340, lon: 74.8723 },
      { name: "Chandigarh", lat: 30.7333, lon: 76.7794 },
      { name: "Bhubaneswar", lat: 20.2961, lon: 85.8245 },
      { name: "Visakhapatnam", lat: 17.6868, lon: 83.2185 },
      { name: "Malappuram", lat: 11.0510, lon: 76.0711 },
      { name: "Thiruvananthapuram", lat: 8.5241, lon: 76.9366 },
      { name: "Mangaluru", lat: 12.9141, lon: 74.8560 },
      { name: "Kalaburagi", lat: 17.3297, lon: 76.8343 }
    ]
  },
  {
    code: "ID", name: "Indonesia", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 7.0, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Jakarta", lat: -6.2088, lon: 106.8456, tzHours: 7.0 },
      { name: "Surabaya", lat: -7.2575, lon: 112.7521, tzHours: 7.0 },
      { name: "Bandung", lat: -6.9175, lon: 107.6191, tzHours: 7.0 },
      { name: "Medan", lat: 3.5952, lon: 98.6722, tzHours: 7.0 },
      { name: "Semarang", lat: -6.9667, lon: 110.4167, tzHours: 7.0 },
      { name: "Makassar", lat: -5.1477, lon: 119.4327, tzHours: 8.0 },
      { name: "Banda Aceh", lat: 5.5483, lon: 95.3238, tzHours: 7.0 },
      { name: "Yogyakarta", lat: -7.7956, lon: 110.3695, tzHours: 7.0 },
      { name: "Palembang", lat: -2.9761, lon: 104.7754, tzHours: 7.0 },
      { name: "Batam", lat: 1.0456, lon: 104.0305, tzHours: 7.0 },
      { name: "Pekanbaru", lat: 0.5071, lon: 101.4478, tzHours: 7.0 },
      { name: "Bandar Lampung", lat: -5.4292, lon: 105.2610, tzHours: 7.0 },
      { name: "Padang", lat: -0.9471, lon: 100.4172, tzHours: 7.0 },
      { name: "Malang", lat: -7.9666, lon: 112.6326, tzHours: 7.0 },
      { name: "Surakarta (Solo)", lat: -7.5755, lon: 110.8243, tzHours: 7.0 },
      { name: "Banjarmasin", lat: -3.3186, lon: 114.5944, tzHours: 8.0 },
      { name: "Samarinda", lat: -0.5022, lon: 117.1536, tzHours: 8.0 },
      { name: "Balikpapan", lat: -1.2379, lon: 116.8529, tzHours: 8.0 },
      { name: "Pontianak", lat: -0.0263, lon: 109.3425, tzHours: 7.0 },
      { name: "Denpasar (Bali)", lat: -8.6705, lon: 115.2126, tzHours: 8.0 },
      { name: "Mataram (Lombok)", lat: -8.5833, lon: 116.1167, tzHours: 8.0 },
      { name: "Manado", lat: 1.4748, lon: 124.8421, tzHours: 8.0 },
      { name: "Ambon", lat: -3.6954, lon: 128.1814, tzHours: 9.0 },
      { name: "Jayapura", lat: -2.5916, lon: 140.6690, tzHours: 9.0 },
      { name: "Serang", lat: -6.1149, lon: 106.1502, tzHours: 7.0 },
      { name: "Cirebon", lat: -6.7320, lon: 108.5523, tzHours: 7.0 },
      { name: "Tasikmalaya", lat: -7.3274, lon: 108.2207, tzHours: 7.0 },
      { name: "Purwokerto", lat: -7.4243, lon: 109.2391, tzHours: 7.0 },
      { name: "Pekalongan", lat: -6.8898, lon: 109.6746, tzHours: 7.0 },
      { name: "Kudus", lat: -6.8048, lon: 110.8405, tzHours: 7.0 },
      { name: "Kediri", lat: -7.8480, lon: 112.0178, tzHours: 7.0 },
      { name: "Jember", lat: -8.1845, lon: 113.6681, tzHours: 7.0 },
      { name: "Banyuwangi", lat: -8.2192, lon: 114.3691, tzHours: 7.0 },
      { name: "Jambi", lat: -1.6101, lon: 103.6131, tzHours: 7.0 },
      { name: "Bengkulu", lat: -3.7928, lon: 102.2608, tzHours: 7.0 },
      { name: "Bukittinggi", lat: -0.3056, lon: 100.3692, tzHours: 7.0 },
      { name: "Lhokseumawe", lat: 5.1801, lon: 97.1507, tzHours: 7.0 },
      { name: "Palangkaraya", lat: -2.2161, lon: 113.9135, tzHours: 8.0 },
      { name: "Palu", lat: -0.9003, lon: 119.8780, tzHours: 8.0 },
      { name: "Kendari", lat: -3.9985, lon: 122.5130, tzHours: 8.0 },
      { name: "Gorontalo", lat: 0.5435, lon: 123.0568, tzHours: 8.0 },
      { name: "Kupang", lat: -10.1772, lon: 123.6070, tzHours: 8.0 },
      { name: "Ternate", lat: 0.7893, lon: 127.3776, tzHours: 9.0 },
      { name: "Sorong", lat: -0.8762, lon: 131.2558, tzHours: 9.0 },
      { name: "Merauke", lat: -8.4932, lon: 140.4018, tzHours: 9.0 }
    ]
  },
  {
    code: "IR", name: "Iran (Islamic Republic of)", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.5, fajrAngle: 17.7, ishaAngle: 14.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tehran", lat: 35.6892, lon: 51.3890 },
      { name: "Mashhad", lat: 36.2605, lon: 59.6168 },
      { name: "Isfahan", lat: 32.6546, lon: 51.6680 },
      { name: "Shiraz", lat: 29.5918, lon: 52.5837 },
      { name: "Tabriz", lat: 38.0962, lon: 46.2738 },
      { name: "Qom", lat: 34.6416, lon: 50.8746 },
      { name: "Abadan", lat: 30.3392, lon: 48.3043 },
      { name: "Ahvaz", lat: 31.3183, lon: 48.6706 },
      { name: "Kermanshah", lat: 34.3142, lon: 47.0650 },
      { name: "Rasht", lat: 37.2808, lon: 49.5832 },
      { name: "Karaj", lat: 35.8400, lon: 50.9391 },
      { name: "Urmia", lat: 37.5527, lon: 45.0761 },
      { name: "Zahedan", lat: 29.4963, lon: 60.8629 },
      { name: "Kerman", lat: 30.2839, lon: 57.0834 },
      { name: "Yazd", lat: 31.8974, lon: 54.3569 },
      { name: "Bandar Abbas", lat: 27.1832, lon: 56.2666 },
      { name: "Tabas", lat: 33.5959, lon: 56.9244 },
      { name: "Hamadan", lat: 34.7983, lon: 48.5146 },
      { name: "Arak", lat: 34.0954, lon: 49.7013 },
      { name: "Ardabil", lat: 38.2498, lon: 48.2933 },
      { name: "Qazvin", lat: 36.2688, lon: 50.0041 },
      { name: "Zanjan", lat: 36.6736, lon: 48.4787 },
      { name: "Sanandaj", lat: 35.3219, lon: 46.9862 },
      { name: "Khorramabad", lat: 33.4878, lon: 48.3558 },
      { name: "Gorgan", lat: 36.8427, lon: 54.4439 },
      { name: "Sari", lat: 36.5633, lon: 53.0601 },
      { name: "Bojnord", lat: 37.4747, lon: 57.3290 },
      { name: "Birjand", lat: 32.8663, lon: 59.2211 },
      { name: "Bushehr", lat: 28.9234, lon: 50.8203 },
      { name: "Chabahar", lat: 25.2919, lon: 60.6430 }
    ]
  },
  {
    code: "IQ", name: "Iraq", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 19.5, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Baghdad", lat: 33.3152, lon: 44.3661 },
      { name: "Basra", lat: 30.5081, lon: 47.7835 },
      { name: "Mosul", lat: 36.3489, lon: 43.1577 },
      { name: "Erbil", lat: 36.1901, lon: 44.0091 },
      { name: "Kirkuk", lat: 35.4681, lon: 44.3922 },
      { name: "Najaf", lat: 32.0000, lon: 44.3333 },
      { name: "Karbala", lat: 32.6160, lon: 44.0249 },
      { name: "Sulaymaniyah", lat: 35.5613, lon: 45.4304 },
      { name: "Nasiriyah", lat: 31.0439, lon: 46.2573 },
      { name: "Ramadi", lat: 33.4271, lon: 43.2992 },
      { name: "Duhok", lat: 36.8669, lon: 42.9503 },
      { name: "Kut", lat: 32.5128, lon: 45.8182 },
      { name: "Amarah", lat: 31.8356, lon: 47.1448 },
      { name: "Diwaniyah", lat: 31.9929, lon: 44.9255 },
      { name: "Samawah", lat: 31.3320, lon: 45.2944 },
      { name: "Baqubah", lat: 33.7450, lon: 44.6436 },
      { name: "Tikrit", lat: 34.6158, lon: 43.6786 },
      { name: "Fallujah", lat: 33.3491, lon: 43.7860 },
      { name: "Zakho", lat: 37.1436, lon: 42.6872 },
      { name: "Halabja", lat: 35.1778, lon: 45.9861 }
    ]
  },
  {
    code: "IE", name: "Ireland", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Dublin", lat: 53.3498, lon: -6.2603 },
      { name: "Cork", lat: 51.8985, lon: -8.4756 },
      { name: "Galway", lat: 53.2707, lon: -9.0568 }
    ]
  },
  {
    code: "IT", name: "Italy", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Rome", lat: 41.9028, lon: 12.4964 },
      { name: "Milan", lat: 45.4642, lon: 9.1900 },
      { name: "Naples", lat: 40.8518, lon: 14.2681 },
      { name: "Turin", lat: 45.0703, lon: 7.6869 },
      { name: "Venice", lat: 45.4408, lon: 12.3155 },
      { name: "Florence", lat: 43.7696, lon: 11.2558 },
      { name: "Bologna", lat: 44.4949, lon: 11.3426 },
      { name: "Palermo", lat: 38.1157, lon: 13.3615 },
      { name: "Genoa", lat: 44.4056, lon: 8.9463 },
      { name: "Bari", lat: 41.1171, lon: 16.8719 },
      { name: "Catania", lat: 37.5079, lon: 15.0830 },
      { name: "Verona", lat: 45.4384, lon: 10.9916 },
      { name: "Messina", lat: 38.1938, lon: 15.5540 },
      { name: "Padua", lat: 45.4064, lon: 11.8768 },
      { name: "Trieste", lat: 45.6495, lon: 13.7768 },
      { name: "Cagliari", lat: 39.2238, lon: 9.1217 }
    ]
  },
  {
    code: "JM", name: "Jamaica", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Kingston", lat: 17.9714, lon: -76.7931 },
      { name: "Montego Bay", lat: 18.4762, lon: -77.8939 }
    ]
  },
  {
    code: "JP", name: "Japan", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 9.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
      { name: "Osaka", lat: 34.6937, lon: 135.5023 },
      { name: "Nagoya", lat: 35.1815, lon: 136.9066 },
      { name: "Kyoto", lat: 35.0116, lon: 135.7681 },
      { name: "Fukuoka", lat: 33.5902, lon: 130.4017 },
      { name: "Sapporo", lat: 43.0618, lon: 141.3545 },
      { name: "Kobe", lat: 34.6901, lon: 135.1956 },
      { name: "Sendai", lat: 38.2682, lon: 140.8694 },
      { name: "Hiroshima", lat: 34.3853, lon: 132.4553 },
      { name: "Naha (Okinawa)", lat: 26.2124, lon: 127.6809 },
      { name: "Chiba", lat: 35.6074, lon: 140.1065 },
      { name: "Kitakyushu", lat: 33.8833, lon: 130.8752 },
      { name: "Hamamatsu", lat: 34.7108, lon: 137.7261 },
      { name: "Niigata", lat: 37.9162, lon: 139.0364 },
      { name: "Kumamoto", lat: 32.8031, lon: 130.7079 },
      { name: "Okayama", lat: 34.6551, lon: 133.9195 },
      { name: "Kanazawa", lat: 36.5613, lon: 136.6562 }
    ]
  },
  {
    code: "JO", name: "Jordan", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Amman", lat: 31.9454, lon: 35.9284 },
      { name: "Zarqa", lat: 32.0608, lon: 36.0942 },
      { name: "Irbid", lat: 32.5568, lon: 35.8469 },
      { name: "Aqaba", lat: 29.5321, lon: 35.0063 },
      { name: "Karak", lat: 31.1853, lon: 35.7048 },
      { name: "Ma'an", lat: 30.1949, lon: 35.7342 }
    ]
  },
  {
    code: "KZ", name: "Kazakhstan", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 5.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Almaty", lat: 43.2220, lon: 76.8512 },
      { name: "Astana", lat: 51.1694, lon: 71.4491 },
      { name: "Shymkent", lat: 42.3417, lon: 69.5901 },
      { name: "Aktobe", lat: 50.2839, lon: 57.1670 },
      { name: "Karaganda", lat: 49.8047, lon: 73.1094 },
      { name: "Atyrau", lat: 47.1164, lon: 51.8830 },
      { name: "Aktau", lat: 43.6532, lon: 51.1575 },
      { name: "Turkistan", lat: 43.2973, lon: 68.2517 },
      { name: "Oskemen", lat: 49.9483, lon: 82.6285 },
      { name: "Pavlodar", lat: 52.2873, lon: 76.9674 },
      { name: "Semey", lat: 50.4111, lon: 80.2275 },
      { name: "Taraz", lat: 42.9000, lon: 71.3667 },
      { name: "Kyzylorda", lat: 44.8488, lon: 65.4823 },
      { name: "Oral (Uralsk)", lat: 51.2333, lon: 51.3667 },
      { name: "Kostanay", lat: 53.2198, lon: 63.6354 }
    ]
  },
  {
    code: "KE", name: "Kenya", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Nairobi", lat: -1.2921, lon: 36.8219 },
      { name: "Mombasa", lat: -4.0435, lon: 39.6682 },
      { name: "Kisumu", lat: -0.0917, lon: 34.7680 },
      { name: "Nakuru", lat: -0.3031, lon: 36.0800 },
      { name: "Eldoret", lat: 0.5143, lon: 35.2698 },
      { name: "Garissa", lat: -0.4532, lon: 39.6461 },
      { name: "Malindi", lat: -3.2192, lon: 40.1169 }
    ]
  },
  {
    code: "KI", name: "Kiribati", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 12.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Tarawa", lat: 1.3382, lon: 173.0176 }]
  },
  {
    code: "XK", name: "Kosovo", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Pristina", lat: 42.6629, lon: 21.1655 },
      { name: "Prizren", lat: 42.2153, lon: 20.7415 },
      { name: "Peja", lat: 42.6593, lon: 20.2887 }
    ]
  },
  {
    code: "KW", name: "Kuwait", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Kuwait City", lat: 29.3759, lon: 47.9774 },
      { name: "Al Ahmadi", lat: 29.0769, lon: 48.0839 },
      { name: "Hawalli", lat: 29.3328, lon: 48.0286 },
      { name: "Salmiya", lat: 29.3340, lon: 48.0768 },
      { name: "Al Jahra", lat: 29.3375, lon: 47.6581 }
    ]
  },
  {
    code: "KG", name: "Kyrgyzstan", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 6.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Bishkek", lat: 42.8746, lon: 74.5698 },
      { name: "Osh", lat: 40.5140, lon: 72.8161 }
    ]
  },
  {
    code: "LA", name: "Laos", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 7.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Vientiane", lat: 17.9757, lon: 102.6331 },
      { name: "Luang Prabang", lat: 19.8833, lon: 102.1333 }
    ]
  },
  {
    code: "LV", name: "Latvia", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Riga", lat: 56.9496, lon: 24.1052 },
      { name: "Daugavpils", lat: 55.8747, lon: 26.5362 }
    ]
  },
  {
    code: "LB", name: "Lebanon", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Beirut", lat: 33.8938, lon: 35.5018 },
      { name: "Tripoli", lat: 34.4367, lon: 35.8497 },
      { name: "Sidon", lat: 33.5571, lon: 35.3729 },
      { name: "Zahlé", lat: 33.8463, lon: 35.9020 },
      { name: "Baalbek", lat: 34.0042, lon: 36.2110 }
    ]
  },
  {
    code: "LS", name: "Lesotho", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Maseru", lat: -29.3151, lon: 27.4869 }]
  },
  {
    code: "LR", name: "Liberia", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Monrovia", lat: 6.3156, lon: -10.8074 },
      { name: "Gbarnga", lat: 6.9956, lon: -9.4722 }
    ]
  },
  {
    code: "LY", name: "Libyan Arab Jamahiriya", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tripoli", lat: 32.8872, lon: 13.1913 },
      { name: "Benghazi", lat: 32.1194, lon: 20.0868 },
      { name: "Misrata", lat: 32.3754, lon: 15.0925 },
      { name: "Sabha", lat: 27.0377, lon: 14.4283 },
      { name: "Zawiya", lat: 32.7571, lon: 12.7276 },
      { name: "Tobruk", lat: 32.0836, lon: 23.9764 }
    ]
  },
  {
    code: "LI", name: "Liechtenstein", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Vaduz", lat: 47.1410, lon: 9.5209 }]
  },
  {
    code: "LT", name: "Lithuania", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Vilnius", lat: 54.6872, lon: 25.2797 },
      { name: "Kaunas", lat: 54.8985, lon: 23.9036 }
    ]
  },
  {
    code: "LU", name: "Luxembourg", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Luxembourg City", lat: 49.6116, lon: 6.1319 }]
  },
  {
    code: "MG", name: "Madagascar", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Antananarivo", lat: -18.8792, lon: 47.5079 },
      { name: "Toamasina", lat: -18.1492, lon: 49.4023 },
      { name: "Mahajanga", lat: -15.7167, lon: 46.3167 }
    ]
  },
  {
    code: "MW", name: "Malawi", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Lilongwe", lat: -13.9626, lon: 33.7741 },
      { name: "Blantyre", lat: -15.7861, lon: 35.0058 }
    ]
  },
  {
    code: "MY", name: "Malaysia", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Kuala Lumpur", lat: 3.1390, lon: 101.6869 },
      { name: "George Town (Penang)", lat: 5.4141, lon: 100.3288 },
      { name: "Johor Bahru", lat: 1.4927, lon: 103.7414 },
      { name: "Ipoh", lat: 4.5975, lon: 101.0901 },
      { name: "Shah Alam", lat: 3.0733, lon: 101.5185 },
      { name: "Malacca City", lat: 2.1896, lon: 102.2501 },
      { name: "Kota Kinabalu", lat: 5.9804, lon: 116.0735 },
      { name: "Kuching", lat: 1.5533, lon: 110.3592 },
      { name: "Seremban", lat: 2.7258, lon: 101.9424 },
      { name: "Kuantan", lat: 3.8077, lon: 103.3260 },
      { name: "Kota Bharu", lat: 6.1254, lon: 102.2381 },
      { name: "Kuala Terengganu", lat: 5.3117, lon: 103.1324 },
      { name: "Alor Setar", lat: 6.1248, lon: 100.3678 },
      { name: "Sandakan", lat: 5.8402, lon: 118.1179 },
      { name: "Tawau", lat: 4.2447, lon: 117.8912 },
      { name: "Miri", lat: 4.3995, lon: 113.9914 },
      { name: "Sibu", lat: 2.2873, lon: 111.8305 },
      { name: "Taiping", lat: 4.8500, lon: 100.7333 },
      { name: "Batu Pahat", lat: 1.8548, lon: 102.9325 },
      { name: "Muar", lat: 2.0442, lon: 102.5689 },
      { name: "Kluang", lat: 2.0301, lon: 103.3185 },
      { name: "Temerloh", lat: 3.4506, lon: 102.4176 },
      { name: "Bintulu", lat: 3.1667, lon: 113.0333 },
      { name: "Lahad Datu", lat: 5.0268, lon: 118.3270 }
    ]
  },
  {
    code: "MV", name: "Maldives", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 5.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Malé", lat: 4.1755, lon: 73.5093 },
      { name: "Addu City", lat: -0.6301, lon: 73.1586 },
      { name: "Fuvahmulah", lat: -0.2988, lon: 73.4240 },
      { name: "Kulhudhuffushi", lat: 6.6221, lon: 73.0700 }
    ]
  },
  {
    code: "ML", name: "Mali", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bamako", lat: 12.6392, lon: -8.0029 },
      { name: "Timbuktu", lat: 16.7666, lon: -3.0026 }
    ]
  },
  {
    code: "MT", name: "Malta", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Valletta", lat: 35.8989, lon: 14.5146 }]
  },
  {
    code: "MH", name: "Marshall Islands", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 12.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Majuro", lat: 7.1164, lon: 171.1858 }]
  },
  {
    code: "MR", name: "Mauritania", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Nouakchott", lat: 18.0735, lon: -15.9582 }]
  },
  {
    code: "MU", name: "Mauritius", regionCode: "ME", subRegion: "AFRICA", tzHours: 4.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Port Louis", lat: -20.1609, lon: 57.5012 }]
  },
  {
    code: "MX", name: "Mexico", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Mexico City", lat: 19.4326, lon: -99.1332, tzHours: -6.0 },
      { name: "Guadalajara", lat: 20.6597, lon: -103.3496, tzHours: -6.0 },
      { name: "Monterrey", lat: 25.6866, lon: -100.3161, tzHours: -6.0 },
      { name: "Tijuana", lat: 32.5149, lon: -117.0382, tzHours: -8.0 },
      { name: "Cancún", lat: 21.1619, lon: -86.8515, tzHours: -5.0 }
    ]
  },
  {
    code: "FM", name: "Micronesia", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 11.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Palikir", lat: 6.9248, lon: 158.1611 }]
  },
  {
    code: "MD", name: "Moldova", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Chișinău", lat: 47.0105, lon: 28.8638 },
      { name: "Bălți", lat: 47.7617, lon: 27.9289 }
    ]
  },
  {
    code: "MC", name: "Monaco", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Monaco", lat: 43.7384, lon: 7.4246 }]
  },
  {
    code: "MN", name: "Mongolia", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 8.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Ulaanbaatar", lat: 47.8864, lon: 106.9057 },
      { name: "Ölgii", lat: 48.9683, lon: 89.9625, tzHours: 7.0 }
    ]
  },
  {
    code: "ME", name: "Montenegro", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Podgorica", lat: 42.4304, lon: 19.2594 }]
  },
  {
    code: "MA", name: "Morocco", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 19.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Casablanca", lat: 33.5731, lon: -7.5898 },
      { name: "Rabat", lat: 34.0209, lon: -6.8416 },
      { name: "Marrakesh", lat: 31.6295, lon: -7.9811 },
      { name: "Fes", lat: 34.0181, lon: -5.0078 },
      { name: "Tangier", lat: 35.7595, lon: -5.8340 },
      { name: "Agadir", lat: 30.4278, lon: -9.5981 },
      { name: "Meknes", lat: 33.8730, lon: -5.5407 },
      { name: "Oujda", lat: 34.6814, lon: -1.9086 },
      { name: "Kenitra", lat: 34.2610, lon: -6.5802 },
      { name: "Tetouan", lat: 35.5889, lon: -5.3626 },
      { name: "Laayoune", lat: 27.1253, lon: -13.1625 },
      { name: "El Jadida", lat: 33.2316, lon: -8.5007 },
      { name: "Safi", lat: 32.2994, lon: -9.2372 },
      { name: "Beni Mellal", lat: 32.3373, lon: -6.3498 },
      { name: "Nador", lat: 35.1681, lon: -2.9335 },
      { name: "Taza", lat: 34.2100, lon: -4.0100 },
      { name: "Settat", lat: 33.0010, lon: -7.6166 },
      { name: "Dakhla", lat: 23.6848, lon: -15.9580 }
    ]
  },
  {
    code: "MZ", name: "Mozambique", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Maputo", lat: -25.9692, lon: 32.5732 },
      { name: "Beira", lat: -19.8436, lon: 34.8389 },
      { name: "Nampula", lat: -15.1165, lon: 39.2666 },
      { name: "Pemba", lat: -12.9740, lon: 40.5178 }
    ]
  },
  {
    code: "MM", name: "Myanmar", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 6.5, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Yangon", lat: 16.8409, lon: 96.1735 },
      { name: "Mandalay", lat: 21.9588, lon: 96.0891 },
      { name: "Naypyidaw", lat: 19.7633, lon: 96.0785 },
      { name: "Sittwe", lat: 20.1462, lon: 92.8984 },
      { name: "Maungdaw", lat: 20.8167, lon: 92.3667 },
      { name: "Mawlamyine", lat: 16.4905, lon: 97.6283 }
    ]
  },
  {
    code: "NA", name: "Namibia", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Windhoek", lat: -22.5609, lon: 17.0658 },
      { name: "Walvis Bay", lat: -22.9575, lon: 14.5053 }
    ]
  },
  {
    code: "NR", name: "Nauru", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 12.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Yaren", lat: -0.5477, lon: 166.9209 }]
  },
  {
    code: "NP", name: "Nepal", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 5.75, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Kathmandu", lat: 27.7172, lon: 85.3240 },
      { name: "Pokhara", lat: 28.2096, lon: 83.9856 },
      { name: "Biratnagar", lat: 26.4525, lon: 87.2718 },
      { name: "Birgunj", lat: 27.0104, lon: 84.8777 },
      { name: "Nepalgunj", lat: 28.0500, lon: 81.6167 }
    ]
  },
  {
    code: "NL", name: "Netherlands", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Amsterdam", lat: 52.3676, lon: 4.9041 },
      { name: "Rotterdam", lat: 51.9244, lon: 4.4777 },
      { name: "The Hague", lat: 52.0705, lon: 4.3007 },
      { name: "Utrecht", lat: 52.0907, lon: 5.1214 },
      { name: "Eindhoven", lat: 51.4416, lon: 5.4697 },
      { name: "Groningen", lat: 53.2194, lon: 6.5665 }
    ]
  },
  {
    code: "NZ", name: "New Zealand", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 12.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Auckland", lat: -36.8485, lon: 174.7633 },
      { name: "Wellington", lat: -41.2866, lon: 174.7756 },
      { name: "Christchurch", lat: -43.5320, lon: 172.6306 }
    ]
  },
  {
    code: "NI", name: "Nicaragua", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -6.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Managua", lat: 12.1150, lon: -86.2362 },
      { name: "León", lat: 12.4379, lon: -86.8780 }
    ]
  },
  {
    code: "NE", name: "Niger", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Niamey", lat: 13.5116, lon: 2.1254 }]
  },
  {
    code: "NG", name: "Nigeria", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Lagos", lat: 6.5244, lon: 3.3792 },
      { name: "Abuja", lat: 9.0765, lon: 7.3986 },
      { name: "Kano", lat: 12.0022, lon: 8.5920 },
      { name: "Ibadan", lat: 7.3775, lon: 3.9470 },
      { name: "Kaduna", lat: 10.5105, lon: 7.4165 },
      { name: "Port Harcourt", lat: 4.8156, lon: 7.0498 },
      { name: "Maiduguri", lat: 11.8311, lon: 13.1510 },
      { name: "Sokoto", lat: 13.0059, lon: 5.2476 },
      { name: "Ilorin", lat: 8.4799, lon: 4.5418 },
      { name: "Zaria", lat: 11.0855, lon: 7.7199 },
      { name: "Benin City", lat: 6.3350, lon: 5.6037 },
      { name: "Onitsha", lat: 6.1498, lon: 6.7857 },
      { name: "Enugu", lat: 6.4584, lon: 7.5464 },
      { name: "Aba", lat: 5.1066, lon: 7.3667 },
      { name: "Jos", lat: 9.8965, lon: 8.8583 },
      { name: "Katsina", lat: 12.9908, lon: 7.6018 },
      { name: "Bauchi", lat: 10.3158, lon: 9.8442 },
      { name: "Gombe", lat: 10.2897, lon: 11.1673 },
      { name: "Yola", lat: 9.2035, lon: 12.4954 },
      { name: "Minna", lat: 9.6139, lon: 6.5569 },
      { name: "Abeokuta", lat: 7.1475, lon: 3.3619 },
      { name: "Ogbomosho", lat: 8.1337, lon: 4.2401 },
      { name: "Calabar", lat: 4.9757, lon: 8.3417 }
    ]
  },
  {
    code: "MK", name: "North Macedonia", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Skopje", lat: 41.9973, lon: 21.4280 },
      { name: "Tetovo", lat: 42.0069, lon: 20.9715 },
      { name: "Bitola", lat: 41.0297, lon: 21.3292 }
    ]
  },
  {
    code: "NO", name: "Norway", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Oslo", lat: 59.9139, lon: 10.7522 },
      { name: "Bergen", lat: 60.3913, lon: 5.3221 },
      { name: "Stavanger", lat: 58.9700, lon: 5.7331 }
    ]
  },
  {
    code: "OM", name: "Oman", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 4.0, fajrAngle: 18.2, ishaAngle: 18.2, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Muscat", lat: 23.5880, lon: 58.3829 },
      { name: "Salalah", lat: 17.0151, lon: 54.0924 },
      { name: "Sohar", lat: 24.3461, lon: 56.7075 },
      { name: "Nizwa", lat: 22.9333, lon: 57.5333 },
      { name: "Sur", lat: 22.5667, lon: 59.5289 },
      { name: "Ibri", lat: 23.2257, lon: 56.5157 },
      { name: "Khasab", lat: 26.1799, lon: 56.2477 }
    ]
  },
  {
    code: "PK", name: "Pakistan", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 5.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Karachi", lat: 24.8607, lon: 67.0011 },
      { name: "Lahore", lat: 31.5204, lon: 74.3587 },
      { name: "Islamabad", lat: 33.6844, lon: 73.0479 },
      { name: "Rawalpindi", lat: 33.5651, lon: 73.0169 },
      { name: "Faisalabad", lat: 31.4504, lon: 73.1350 },
      { name: "Multan", lat: 30.1575, lon: 71.5249 },
      { name: "Peshawar", lat: 34.0151, lon: 71.5249 },
      { name: "Quetta", lat: 30.1798, lon: 66.9750 },
      { name: "Sialkot", lat: 32.4945, lon: 74.5229 },
      { name: "Gujranwala", lat: 32.1877, lon: 74.1945 },
      { name: "Hyderabad (PK)", lat: 25.3960, lon: 68.3578 },
      { name: "Bahawalpur", lat: 29.3544, lon: 71.6911 },
      { name: "Sargodha", lat: 32.0740, lon: 72.6861 },
      { name: "Sukkur", lat: 27.7131, lon: 68.8492 },
      { name: "Larkana", lat: 27.5570, lon: 68.2028 },
      { name: "Abbottabad", lat: 34.1688, lon: 73.2215 },
      { name: "Mardan", lat: 34.1986, lon: 72.0404 },
      { name: "Swat (Mingora)", lat: 34.7717, lon: 72.3602 },
      { name: "Gilgit", lat: 35.9208, lon: 74.3144 },
      { name: "Gwadar", lat: 25.1264, lon: 62.3225 },
      { name: "Kasur", lat: 31.1179, lon: 74.4408 },
      { name: "Okara", lat: 30.8081, lon: 73.4458 },
      { name: "Sahiwal", lat: 30.6682, lon: 73.1114 },
      { name: "Jhang", lat: 31.2681, lon: 72.3181 },
      { name: "Chiniot", lat: 31.7200, lon: 72.9789 },
      { name: "Gujrat", lat: 32.5731, lon: 74.0789 },
      { name: "Jhelum", lat: 32.9425, lon: 73.7257 },
      { name: "Chakwal", lat: 32.9328, lon: 72.8630 },
      { name: "Attock", lat: 33.7660, lon: 72.3609 },
      { name: "Rahim Yar Khan", lat: 28.4202, lon: 70.2952 },
      { name: "Dera Ghazi Khan", lat: 30.0489, lon: 70.6455 },
      { name: "Mirpur Khas", lat: 25.5276, lon: 69.0159 },
      { name: "Nawabshah (Shaheed Benazirabad)", lat: 26.2442, lon: 68.4100 },
      { name: "Dera Ismail Khan", lat: 31.8320, lon: 70.9024 },
      { name: "Bannu", lat: 32.9889, lon: 70.6056 },
      { name: "Chitral", lat: 35.8518, lon: 71.7864 },
      { name: "Skardu", lat: 35.2971, lon: 75.6333 },
      { name: "Khuzdar", lat: 27.8000, lon: 66.6167 },
      { name: "Turbat", lat: 26.0023, lon: 63.0440 }
    ]
  },
  {
    code: "PW", name: "Palau", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 9.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Ngerulmud", lat: 7.5006, lon: 134.6243 }]
  },
  {
    code: "PS", name: "Palestine", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Jerusalem (Al-Quds)", lat: 31.7683, lon: 35.2137 },
      { name: "Gaza", lat: 31.5017, lon: 34.4668 },
      { name: "Ramallah", lat: 31.9038, lon: 35.2034 },
      { name: "Hebron (Al-Khalil)", lat: 31.5326, lon: 35.0998 },
      { name: "Nablus", lat: 32.2211, lon: 35.2544 },
      { name: "Tulkarm", lat: 32.3104, lon: 35.0286 }
    ]
  },
  {
    code: "PA", name: "Panama", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Panama City", lat: 8.9824, lon: -79.5199 },
      { name: "Colón", lat: 9.3545, lon: -79.9001 }
    ]
  },
  {
    code: "PG", name: "Papua New Guinea", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 10.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Port Moresby", lat: -9.4438, lon: 147.1803 },
      { name: "Lae", lat: -6.7303, lon: 147.0008 }
    ]
  },
  {
    code: "PY", name: "Paraguay", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Asunción", lat: -25.2637, lon: -57.5759 },
      { name: "Ciudad del Este", lat: -25.5097, lon: -54.6111 }
    ]
  },
  {
    code: "PE", name: "Peru", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Lima", lat: -12.0464, lon: -77.0428 },
      { name: "Arequipa", lat: -16.4090, lon: -71.5375 },
      { name: "Cusco", lat: -13.5320, lon: -71.9675 }
    ]
  },
  {
    code: "PH", name: "Philippines", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Manila", lat: 14.5995, lon: 120.9842 },
      { name: "Davao City", lat: 7.1907, lon: 125.4553 },
      { name: "Zamboanga City", lat: 6.9214, lon: 122.0790 }
    ]
  },
  {
    code: "PL", name: "Poland", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Warsaw", lat: 52.2297, lon: 21.0122 },
      { name: "Kraków", lat: 50.0647, lon: 19.9450 }
    ]
  },
  {
    code: "PT", name: "Portugal", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Lisbon", lat: 38.7223, lon: -9.1393 },
      { name: "Porto", lat: 41.1579, lon: -8.6291 }
    ]
  },
  {
    code: "QA", name: "Qatar", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 0.0, ishaFixedMins: 90, asrShadowFactor: 1,
    cities: [
      { name: "Doha", lat: 25.2854, lon: 51.5310 },
      { name: "Al Rayyan", lat: 25.2919, lon: 51.4244 },
      { name: "Al Wakrah", lat: 25.1715, lon: 51.6034 },
      { name: "Al Khor", lat: 25.6804, lon: 51.4969 },
      { name: "Dukhan", lat: 25.4278, lon: 50.7833 }
    ]
  },
  {
    code: "RO", name: "Romania", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Bucharest", lat: 44.4268, lon: 26.1025 }]
  },
  {
    code: "RU", name: "Russian Federation", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Moscow", lat: 55.7558, lon: 37.6173, tzHours: 3.0 },
      { name: "Saint Petersburg", lat: 59.9311, lon: 30.3609, tzHours: 3.0 },
      { name: "Kazan", lat: 55.7961, lon: 49.1064, tzHours: 3.0 },
      { name: "Makhachkala", lat: 42.9849, lon: 47.5047, tzHours: 3.0 },
      { name: "Grozny", lat: 43.3189, lon: 45.6981, tzHours: 3.0 },
      { name: "Ufa", lat: 54.7388, lon: 55.9721, tzHours: 5.0 },
      { name: "Nazran", lat: 43.2258, lon: 44.7731, tzHours: 3.0 },
      { name: "Nalchik", lat: 43.4846, lon: 43.6071, tzHours: 3.0 },
      { name: "Yekaterinburg", lat: 56.8389, lon: 60.6057, tzHours: 5.0 },
      { name: "Novosibirsk", lat: 55.0084, lon: 82.9357, tzHours: 7.0 },
      { name: "Vladivostok", lat: 43.1332, lon: 131.9113, tzHours: 10.0 },
      { name: "Nizhny Novgorod", lat: 56.2965, lon: 43.9361, tzHours: 3.0 },
      { name: "Samara", lat: 53.1959, lon: 50.1002, tzHours: 4.0 },
      { name: "Omsk", lat: 54.9885, lon: 73.3242, tzHours: 6.0 },
      { name: "Chelyabinsk", lat: 55.1644, lon: 61.4368, tzHours: 5.0 },
      { name: "Rostov-on-Don", lat: 47.2357, lon: 39.7015, tzHours: 3.0 },
      { name: "Volgograd", lat: 48.7080, lon: 44.5133, tzHours: 3.0 },
      { name: "Perm", lat: 58.0105, lon: 56.2502, tzHours: 5.0 },
      { name: "Krasnoyarsk", lat: 56.0153, lon: 92.8932, tzHours: 7.0 },
      { name: "Voronezh", lat: 51.6720, lon: 39.1843, tzHours: 3.0 },
      { name: "Saratov", lat: 51.5336, lon: 46.0343, tzHours: 4.0 },
      { name: "Tyumen", lat: 57.1522, lon: 65.5272, tzHours: 5.0 },
      { name: "Derbent", lat: 42.0678, lon: 48.2899, tzHours: 3.0 },
      { name: "Khasavyurt", lat: 43.2509, lon: 46.5877, tzHours: 3.0 },
      { name: "Maykop", lat: 44.6098, lon: 40.1007, tzHours: 3.0 },
      { name: "Cherkessk", lat: 44.2233, lon: 42.0578, tzHours: 3.0 },
      { name: "Irkutsk", lat: 52.2869, lon: 104.3050, tzHours: 8.0 },
      { name: "Khabarovsk", lat: 48.4802, lon: 135.0719, tzHours: 10.0 }
    ]
  },
  {
    code: "RW", name: "Rwanda", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Kigali", lat: -1.9441, lon: 30.0619 },
      { name: "Gisenyi", lat: -1.7028, lon: 29.2564 }
    ]
  },
  {
    code: "KN", name: "Saint Kitts and Nevis", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Basseterre", lat: 17.3026, lon: -62.7177 }]
  },
  {
    code: "LC", name: "Saint Lucia", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Castries", lat: 14.0101, lon: -60.9875 }]
  },
  {
    code: "VC", name: "Saint Vincent and the Grenadines", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Kingstown", lat: 13.1579, lon: -61.2248 }]
  },
  {
    code: "WS", name: "Samoa", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 13.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Apia", lat: -13.8507, lon: -171.7514 }]
  },
  {
    code: "SM", name: "San Marino", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "San Marino", lat: 43.9424, lon: 12.4578 }]
  },
  {
    code: "SA", name: "Saudi Arabia", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.5, ishaAngle: 0.0, ishaFixedMins: 90, asrShadowFactor: 1,
    cities: [
      { name: "Makkah", lat: 21.4225, lon: 39.8262 },
      { name: "Madinah", lat: 24.4672, lon: 39.6112 },
      { name: "Riyadh", lat: 24.7136, lon: 46.6753 },
      { name: "Jeddah", lat: 21.5433, lon: 39.1728 },
      { name: "Dammam", lat: 26.4207, lon: 50.0888 },
      { name: "Taif", lat: 21.2703, lon: 40.4158 },
      { name: "Tabuk", lat: 28.3835, lon: 36.5662 },
      { name: "Abha", lat: 18.2164, lon: 42.5053 },
      { name: "Buraidah", lat: 26.3260, lon: 43.9750 },
      { name: "Khobar", lat: 26.2172, lon: 50.1971 },
      { name: "Jubail", lat: 27.0116, lon: 49.6583 },
      { name: "Hail", lat: 27.5114, lon: 41.7208 },
      { name: "Najran", lat: 17.4924, lon: 44.1277 },
      { name: "Jazan", lat: 16.8892, lon: 42.5511 },
      { name: "Yanbu", lat: 24.0891, lon: 38.0637 },
      { name: "Khamis Mushait", lat: 18.3093, lon: 42.7662 },
      { name: "Hofuf (Al-Ahsa)", lat: 25.3833, lon: 49.5833 },
      { name: "Al Baha", lat: 20.0129, lon: 41.4677 },
      { name: "Sakaka", lat: 29.9697, lon: 40.2064 },
      { name: "Arar", lat: 30.9753, lon: 41.0381 },
      { name: "Al Kharj", lat: 24.1556, lon: 47.3120 },
      { name: "Al Majma'ah", lat: 25.9038, lon: 45.3456 },
      { name: "Wadi ad-Dawasir", lat: 20.4936, lon: 44.7894 },
      { name: "Hafar Al-Batin", lat: 28.4328, lon: 45.9708 },
      { name: "Khafji", lat: 28.4391, lon: 48.4913 },
      { name: "Ar Rass", lat: 25.8694, lon: 43.4973 },
      { name: "Al-Ula", lat: 26.6085, lon: 37.9232 },
      { name: "Rabigh", lat: 22.7986, lon: 39.0349 },
      { name: "Al Qunfudhah", lat: 19.1264, lon: 41.0789 },
      { name: "Bisha", lat: 19.9833, lon: 42.6000 },
      { name: "Muhayil", lat: 18.5450, lon: 42.0494 },
      { name: "Sharurah", lat: 17.4853, lon: 47.1156 },
      { name: "Qurayyat", lat: 31.3318, lon: 37.3428 },
      { name: "Rafha", lat: 29.6264, lon: 43.4906 }
    ]
  },
  {
    code: "SN", name: "Senegal", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Dakar", lat: 14.7167, lon: -17.4677 }]
  },
  {
    code: "RS", name: "Serbia", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Belgrade", lat: 44.7866, lon: 20.4489 },
      { name: "Novi Pazar", lat: 43.1367, lon: 20.5122 },
      { name: "Novi Sad", lat: 45.2671, lon: 19.8335 }
    ]
  },
  {
    code: "SC", name: "Seychelles", regionCode: "ME", subRegion: "AFRICA", tzHours: 4.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Victoria", lat: -4.6191, lon: 55.4513 }]
  },
  {
    code: "SL", name: "Sierra Leone", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Freetown", lat: 8.4657, lon: -13.2317 },
      { name: "Bo", lat: 7.9647, lon: -11.7383 },
      { name: "Kenema", lat: 7.8767, lon: -11.1875 }
    ]
  },
  {
    code: "SG", name: "Singapore", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Singapore", lat: 1.3521, lon: 103.8198 }]
  },
  {
    code: "SK", name: "Slovakia", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bratislava", lat: 48.1486, lon: 17.1077 },
      { name: "Košice", lat: 48.7164, lon: 21.2611 }
    ]
  },
  {
    code: "SI", name: "Slovenia", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Ljubljana", lat: 46.0569, lon: 14.5058 },
      { name: "Maribor", lat: 46.5547, lon: 15.6459 }
    ]
  },
  {
    code: "SB", name: "Solomon Islands", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 11.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Honiara", lat: -9.4456, lon: 159.9729 }]
  },
  {
    code: "SO", name: "Somalia", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Mogadishu", lat: 2.0469, lon: 45.3182 },
      { name: "Hargeisa", lat: 9.5600, lon: 44.0650 }
    ]
  },
  {
    code: "ZA", name: "South Africa", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Johannesburg", lat: -26.2041, lon: 28.0473 },
      { name: "Cape Town", lat: -33.9249, lon: 18.4241 },
      { name: "Durban", lat: -29.8587, lon: 31.0218 },
      { name: "Pretoria", lat: -25.7479, lon: 28.2293 },
      { name: "Gqeberha (Port Elizabeth)", lat: -33.9608, lon: 25.6022 },
      { name: "Bloemfontein", lat: -29.0852, lon: 26.1596 },
      { name: "East London", lat: -33.0153, lon: 27.9116 },
      { name: "Pietermaritzburg", lat: -29.6006, lon: 30.3794 },
      { name: "Polokwane", lat: -23.9045, lon: 29.4689 },
      { name: "Nelspruit (Mbombela)", lat: -25.4753, lon: 30.9694 },
      { name: "Kimberley", lat: -28.7282, lon: 24.7499 },
      { name: "George", lat: -33.9630, lon: 22.4617 }
    ]
  },
  {
    code: "KR", name: "South Korea", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 9.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Seoul", lat: 37.5665, lon: 126.9780 },
      { name: "Busan", lat: 35.1796, lon: 129.0756 },
      { name: "Incheon", lat: 37.4563, lon: 126.7052 }
    ]
  },
  {
    code: "SS", name: "South Sudan", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Juba", lat: 4.8594, lon: 31.5713 },
      { name: "Malakal", lat: 9.5334, lon: 31.6605 }
    ]
  },
  {
    code: "ES", name: "Spain", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Madrid", lat: 40.4168, lon: -3.7038 },
      { name: "Barcelona", lat: 41.3851, lon: 2.1734 },
      { name: "Valencia", lat: 39.4699, lon: -0.3763 },
      { name: "Seville", lat: 37.3891, lon: -5.9845 },
      { name: "Granada", lat: 37.1773, lon: -3.5986 },
      { name: "Cordoba", lat: 37.8882, lon: -4.7794 },
      { name: "Málaga", lat: 36.7213, lon: -4.4214 },
      { name: "Bilbao", lat: 43.2630, lon: -2.9350 },
      { name: "Ceuta", lat: 35.8894, lon: -5.3213 },
      { name: "Melilla", lat: 35.2923, lon: -2.9381 },
      { name: "Zaragoza", lat: 41.6488, lon: -0.8891 },
      { name: "Murcia", lat: 37.9922, lon: -1.1307 },
      { name: "Palma de Mallorca", lat: 39.5696, lon: 2.6502 },
      { name: "Las Palmas (Canary Islands)", lat: 28.1235, lon: -15.4363, tzHours: 0.0 },
      { name: "Santa Cruz de Tenerife", lat: 28.4636, lon: -16.2518, tzHours: 0.0 },
      { name: "Alicante", lat: 38.3452, lon: -0.4810 },
      { name: "Valladolid", lat: 41.6523, lon: -4.7245 },
      { name: "Vigo", lat: 42.2406, lon: -8.7207 }
    ]
  },
  {
    code: "LK", name: "Sri Lanka", regionCode: "BD", subRegion: "SOUTH_ASIA", tzHours: 5.5, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Colombo", lat: 6.9271, lon: 79.8612 },
      { name: "Kandy", lat: 7.2906, lon: 80.6337 },
      { name: "Galle", lat: 6.0535, lon: 80.2210 },
      { name: "Batticaloa", lat: 7.7310, lon: 81.6747 },
      { name: "Trincomalee", lat: 8.5874, lon: 81.2152 },
      { name: "Jaffna", lat: 9.6615, lon: 80.0255 }
    ]
  },
  {
    code: "SD", name: "Sudan", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Khartoum", lat: 15.5007, lon: 32.5599 },
      { name: "Omdurman", lat: 15.6445, lon: 32.4777 },
      { name: "Port Sudan", lat: 19.6158, lon: 37.2164 },
      { name: "Kassala", lat: 15.4510, lon: 36.4000 },
      { name: "Nyala", lat: 12.0489, lon: 24.8807 },
      { name: "El Obeid", lat: 13.1842, lon: 30.2167 }
    ]
  },
  {
    code: "SR", name: "Suriname", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -3.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Paramaribo", lat: 5.8520, lon: -55.2038 },
      { name: "Nieuw Nickerie", lat: 5.9261, lon: -56.9730 }
    ]
  },
  {
    code: "SE", name: "Sweden", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Stockholm", lat: 59.3293, lon: 18.0686 },
      { name: "Gothenburg", lat: 57.7089, lon: 11.9746 },
      { name: "Malmö", lat: 55.6050, lon: 13.0038 },
      { name: "Uppsala", lat: 59.8586, lon: 17.6389 },
      { name: "Örebro", lat: 59.2753, lon: 15.2134 },
      { name: "Umeå", lat: 63.8258, lon: 20.2630 }
    ]
  },
  {
    code: "CH", name: "Switzerland", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Zurich", lat: 47.3769, lon: 8.5417 },
      { name: "Geneva", lat: 46.2044, lon: 6.1432 },
      { name: "Basel", lat: 47.5596, lon: 7.5886 },
      { name: "Bern", lat: 46.9480, lon: 7.4474 }
    ]
  },
  {
    code: "SY", name: "Syrian Arab Republic", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.5, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Damascus", lat: 33.5138, lon: 36.2765 },
      { name: "Aleppo", lat: 36.2021, lon: 37.1343 },
      { name: "Homs", lat: 34.7324, lon: 36.7137 },
      { name: "Hama", lat: 35.1318, lon: 36.7578 },
      { name: "Latakia", lat: 35.5317, lon: 35.7901 },
      { name: "Deir ez-Zor", lat: 35.3359, lon: 40.1408 },
      { name: "Idlib", lat: 35.9306, lon: 36.6339 }
    ]
  },
  {
    code: "ST", name: "São Tomé and Príncipe", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "São Tomé", lat: 0.3365, lon: 6.7273 }]
  },
  {
    code: "TW", name: "Taiwan", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 8.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Taipei", lat: 25.0330, lon: 121.5654 },
      { name: "Taichung", lat: 24.1477, lon: 120.6736 },
      { name: "Kaohsiung", lat: 22.6273, lon: 120.3014 }
    ]
  },
  {
    code: "TJ", name: "Tajikistan", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 5.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [{ name: "Dushanbe", lat: 38.5598, lon: 68.7870 }]
  },
  {
    code: "TZ", name: "Tanzania", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Dar es Salaam", lat: -6.7924, lon: 39.2083 },
      { name: "Zanzibar City", lat: -6.1659, lon: 39.2026 }
    ]
  },
  {
    code: "TH", name: "Thailand", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 7.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Bangkok", lat: 13.7563, lon: 100.5018 },
      { name: "Phuket", lat: 7.8804, lon: 98.3923 },
      { name: "Hat Yai", lat: 7.0086, lon: 100.4747 }
    ]
  },
  {
    code: "TL", name: "Timor-Leste", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 9.0, fajrAngle: 20.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Dili", lat: -8.5569, lon: 125.5603 }]
  },
  {
    code: "TG", name: "Togo", regionCode: "ME", subRegion: "AFRICA", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Lomé", lat: 6.1256, lon: 1.2254 },
      { name: "Sokodé", lat: 8.9833, lon: 1.1333 }
    ]
  },
  {
    code: "TO", name: "Tonga", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 13.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Nukuʻalofa", lat: -21.1393, lon: -175.2049 }]
  },
  {
    code: "TT", name: "Trinidad and Tobago", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Port of Spain", lat: 10.6603, lon: -61.5086 },
      { name: "San Fernando", lat: 10.2797, lon: -61.4583 }
    ]
  },
  {
    code: "TN", name: "Tunisia", regionCode: "ME", subRegion: "AFRICA", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Tunis", lat: 36.8065, lon: 10.1815 },
      { name: "Sfax", lat: 34.7406, lon: 10.7603 }
    ]
  },
  {
    code: "TR", name: "Turkey", regionCode: "ME", subRegion: "TURKEY", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Istanbul", lat: 41.0082, lon: 28.9784 },
      { name: "Ankara", lat: 39.9334, lon: 32.8597 },
      { name: "Izmir", lat: 38.4237, lon: 27.1428 },
      { name: "Bursa", lat: 40.1885, lon: 29.0610 },
      { name: "Konya", lat: 37.8746, lon: 32.4932 },
      { name: "Antalya", lat: 36.8969, lon: 30.7133 },
      { name: "Adana", lat: 37.0000, lon: 35.3213 },
      { name: "Gaziantep", lat: 37.0662, lon: 37.3833 },
      { name: "Şanlıurfa", lat: 37.1674, lon: 38.7955 },
      { name: "Kayseri", lat: 38.7312, lon: 35.4787 },
      { name: "Diyarbakır", lat: 37.9144, lon: 40.2306 },
      { name: "Mersin", lat: 36.8121, lon: 34.6415 },
      { name: "Samsun", lat: 41.2867, lon: 36.3300 },
      { name: "Trabzon", lat: 41.0027, lon: 39.7168 },
      { name: "Erzurum", lat: 39.9043, lon: 41.2679 },
      { name: "Van", lat: 38.4891, lon: 43.4089 },
      { name: "Edirne", lat: 41.6818, lon: 26.5623 },
      { name: "Kocaeli (İzmit)", lat: 40.8533, lon: 29.8815 },
      { name: "Sakarya", lat: 40.7569, lon: 30.3783 },
      { name: "Tekirdağ", lat: 40.9833, lon: 27.5167 },
      { name: "Balıkesir", lat: 39.6484, lon: 27.8826 },
      { name: "Manisa", lat: 38.6191, lon: 27.4289 },
      { name: "Denizli", lat: 37.7765, lon: 29.0864 },
      { name: "Muğla", lat: 37.2153, lon: 28.3636 },
      { name: "Eskişehir", lat: 39.7767, lon: 30.5206 },
      { name: "Afyonkarahisar", lat: 38.7507, lon: 30.5567 },
      { name: "Sivas", lat: 39.7477, lon: 37.0179 },
      { name: "Malatya", lat: 38.3552, lon: 38.3095 },
      { name: "Elazığ", lat: 38.6810, lon: 39.2264 },
      { name: "Kahramanmaraş", lat: 37.5858, lon: 36.9371 },
      { name: "Hatay (Antakya)", lat: 36.2021, lon: 36.1601 },
      { name: "Mardin", lat: 37.3212, lon: 40.7245 },
      { name: "Batman", lat: 37.8812, lon: 41.1351 },
      { name: "Rize", lat: 41.0201, lon: 40.5234 },
      { name: "Kars", lat: 40.6013, lon: 43.0975 }
    ]
  },
  {
    code: "TM", name: "Turkmenistan", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 5.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [{ name: "Ashgabat", lat: 37.9601, lon: 58.3261 }]
  },
  {
    code: "TV", name: "Tuvalu", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 12.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Funafuti", lat: -8.5211, lon: 179.1962 }]
  },
  {
    code: "UG", name: "Uganda", regionCode: "ME", subRegion: "AFRICA", tzHours: 3.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Kampala", lat: 0.3476, lon: 32.5825 }]
  },
  {
    code: "UA", name: "Ukraine", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Kyiv", lat: 50.4501, lon: 30.5234 },
      { name: "Kharkiv", lat: 49.9935, lon: 36.2304 },
      { name: "Odesa", lat: 46.4825, lon: 30.7233 },
      { name: "Lviv", lat: 49.8397, lon: 24.0297 },
      { name: "Simferopol", lat: 44.9521, lon: 34.1024 }
    ]
  },
  {
    code: "AE", name: "United Arab Emirates", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 4.0, fajrAngle: 18.2, ishaAngle: 18.2, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Dubai", lat: 25.2048, lon: 55.2708 },
      { name: "Abu Dhabi", lat: 24.4539, lon: 54.3773 },
      { name: "Sharjah", lat: 25.3463, lon: 55.4209 },
      { name: "Ajman", lat: 25.4052, lon: 55.5136 },
      { name: "Al Ain", lat: 24.1302, lon: 55.8023 },
      { name: "Ras Al Khaimah", lat: 25.7895, lon: 55.9432 },
      { name: "Fujairah", lat: 25.1288, lon: 56.3265 },
      { name: "Ruwais", lat: 24.1103, lon: 52.7306 },
      { name: "Madinat Zayed", lat: 23.6522, lon: 53.6536 }
    ]
  },
  {
    code: "GB", name: "United Kingdom", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 0.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "London", lat: 51.5074, lon: -0.1278 },
      { name: "Birmingham", lat: 52.4862, lon: -1.8904 },
      { name: "Manchester", lat: 53.4808, lon: -2.2426 },
      { name: "Bradford", lat: 53.7960, lon: -1.7594 },
      { name: "Leeds", lat: 53.8008, lon: -1.5491 },
      { name: "Glasgow", lat: 55.8642, lon: -4.2518 },
      { name: "Liverpool", lat: 53.4084, lon: -2.9916 },
      { name: "Sheffield", lat: 53.3811, lon: -1.4701 },
      { name: "Edinburgh", lat: 55.9533, lon: -3.1883 },
      { name: "Cardiff", lat: 51.4816, lon: -3.1791 },
      { name: "Leicester", lat: 52.6369, lon: -1.1398 },
      { name: "Luton", lat: 51.8787, lon: -0.4200 },
      { name: "Bristol", lat: 51.4545, lon: -2.5879 },
      { name: "Newcastle upon Tyne", lat: 54.9783, lon: -1.6178 },
      { name: "Belfast", lat: 54.5973, lon: -5.9301 },
      { name: "Oxford", lat: 51.7520, lon: -1.2577 },
      { name: "Cambridge", lat: 52.2053, lon: 0.1218 },
      { name: "Reading", lat: 51.4543, lon: -0.9781 },
      { name: "Southampton", lat: 50.9097, lon: -1.4044 },
      { name: "Brighton", lat: 50.8225, lon: -0.1372 },
      { name: "Norwich", lat: 52.6309, lon: 1.2974 },
      { name: "Peterborough", lat: 52.5695, lon: -0.2405 },
      { name: "Coventry", lat: 52.4068, lon: -1.5197 },
      { name: "Derby", lat: 52.9225, lon: -1.4746 },
      { name: "Stoke-on-Trent", lat: 53.0027, lon: -2.1794 },
      { name: "Preston", lat: 53.7632, lon: -2.7031 },
      { name: "Bolton", lat: 53.5769, lon: -2.4282 },
      { name: "York", lat: 53.9600, lon: -1.0873 },
      { name: "Kingston upon Hull", lat: 53.7676, lon: -0.3274 },
      { name: "Middlesbrough", lat: 54.5742, lon: -1.2350 },
      { name: "Swansea", lat: 51.6214, lon: -3.9436 },
      { name: "Plymouth", lat: 50.3755, lon: -4.1427 },
      { name: "Aberdeen", lat: 57.1497, lon: -2.0943 },
      { name: "Dundee", lat: 56.4620, lon: -2.9707 },
      { name: "Inverness", lat: 57.4778, lon: -4.2247 },
      { name: "Derry / Londonderry", lat: 54.9966, lon: -7.3086 }
    ]
  },
  {
    code: "US", name: "United States", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -5.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "New York", lat: 40.7128, lon: -74.0060, tzHours: -5.0 },
      { name: "Chicago", lat: 41.8781, lon: -87.6298, tzHours: -6.0 },
      { name: "Detroit", lat: 42.3314, lon: -83.0458, tzHours: -5.0 },
      { name: "Houston", lat: 29.7604, lon: -95.3698, tzHours: -6.0 },
      { name: "Dallas", lat: 32.7767, lon: -96.7970, tzHours: -6.0 },
      { name: "Los Angeles", lat: 34.0522, lon: -118.2437, tzHours: -8.0 },
      { name: "San Francisco", lat: 37.7749, lon: -122.4194, tzHours: -8.0 },
      { name: "Washington D.C.", lat: 38.9072, lon: -77.0369, tzHours: -5.0 },
      { name: "Philadelphia", lat: 39.9526, lon: -75.1652, tzHours: -5.0 },
      { name: "Atlanta", lat: 33.7490, lon: -84.3880, tzHours: -5.0 },
      { name: "Miami", lat: 25.7617, lon: -80.1918, tzHours: -5.0 },
      { name: "Boston", lat: 42.3601, lon: -71.0589, tzHours: -5.0 },
      { name: "Seattle", lat: 47.6062, lon: -122.3321, tzHours: -8.0 },
      { name: "Buffalo", lat: 42.8864, lon: -78.8784, tzHours: -5.0 },
      { name: "Pittsburgh", lat: 40.4406, lon: -79.9959, tzHours: -5.0 },
      { name: "Baltimore", lat: 39.2904, lon: -76.6122, tzHours: -5.0 },
      { name: "Charlotte", lat: 35.2271, lon: -80.8431, tzHours: -5.0 },
      { name: "Orlando", lat: 28.5383, lon: -81.3792, tzHours: -5.0 },
      { name: "Tampa", lat: 27.9506, lon: -82.4572, tzHours: -5.0 },
      { name: "Columbus", lat: 39.9612, lon: -82.9988, tzHours: -5.0 },
      { name: "Cleveland", lat: 41.4993, lon: -81.6944, tzHours: -5.0 },
      { name: "Indianapolis", lat: 39.7684, lon: -86.1581, tzHours: -5.0 },
      { name: "Milwaukee", lat: 43.0389, lon: -87.9065, tzHours: -6.0 },
      { name: "Minneapolis", lat: 44.9778, lon: -93.2650, tzHours: -6.0 },
      { name: "St. Louis", lat: 38.6270, lon: -90.1994, tzHours: -6.0 },
      { name: "Kansas City", lat: 39.0997, lon: -94.5786, tzHours: -6.0 },
      { name: "Nashville", lat: 36.1627, lon: -86.7816, tzHours: -6.0 },
      { name: "New Orleans", lat: 29.9511, lon: -90.0715, tzHours: -6.0 },
      { name: "Austin", lat: 30.2672, lon: -97.7431, tzHours: -6.0 },
      { name: "San Antonio", lat: 29.4241, lon: -98.4936, tzHours: -6.0 },
      { name: "Denver", lat: 39.7392, lon: -104.9903, tzHours: -7.0 },
      { name: "Salt Lake City", lat: 40.7608, lon: -111.8910, tzHours: -7.0 },
      { name: "Phoenix", lat: 33.4484, lon: -112.0740, tzHours: -7.0 },
      { name: "Las Vegas", lat: 36.1699, lon: -115.1398, tzHours: -8.0 },
      { name: "San Diego", lat: 32.7157, lon: -117.1611, tzHours: -8.0 },
      { name: "San Jose", lat: 37.3382, lon: -121.8863, tzHours: -8.0 },
      { name: "Sacramento", lat: 38.5816, lon: -121.4944, tzHours: -8.0 },
      { name: "Portland (OR)", lat: 45.5152, lon: -122.6784, tzHours: -8.0 },
      { name: "Anchorage", lat: 61.2181, lon: -149.9003, tzHours: -9.0 },
      { name: "Honolulu", lat: 21.3069, lon: -157.8583, tzHours: -10.0 },
      { name: "Portland (ME)", lat: 43.6591, lon: -70.2568, tzHours: -5.0 },
      { name: "Manchester (NH)", lat: 42.9956, lon: -71.4548, tzHours: -5.0 },
      { name: "Burlington (VT)", lat: 44.4759, lon: -73.2121, tzHours: -5.0 },
      { name: "Providence", lat: 41.8240, lon: -71.4128, tzHours: -5.0 },
      { name: "Hartford", lat: 41.7658, lon: -72.6734, tzHours: -5.0 },
      { name: "Albany (NY)", lat: 42.6526, lon: -73.7562, tzHours: -5.0 },
      { name: "Syracuse", lat: 43.0481, lon: -76.1474, tzHours: -5.0 },
      { name: "Rochester (NY)", lat: 43.1566, lon: -77.6088, tzHours: -5.0 },
      { name: "Allentown", lat: 40.6023, lon: -75.4714, tzHours: -5.0 },
      { name: "Wilmington (DE)", lat: 39.7391, lon: -75.5398, tzHours: -5.0 },
      { name: "Richmond (VA)", lat: 37.5407, lon: -77.4360, tzHours: -5.0 },
      { name: "Norfolk / Virginia Beach", lat: 36.8508, lon: -76.2859, tzHours: -5.0 },
      { name: "Raleigh", lat: 35.7796, lon: -78.6382, tzHours: -5.0 },
      { name: "Greenville (SC)", lat: 34.8526, lon: -82.3940, tzHours: -5.0 },
      { name: "Charleston (SC)", lat: 32.7765, lon: -79.9311, tzHours: -5.0 },
      { name: "Savannah", lat: 32.0809, lon: -81.0912, tzHours: -5.0 },
      { name: "Jacksonville", lat: 30.3322, lon: -81.6557, tzHours: -5.0 },
      { name: "Tallahassee", lat: 30.4383, lon: -84.2807, tzHours: -5.0 },
      { name: "Cincinnati", lat: 39.1031, lon: -84.5120, tzHours: -5.0 },
      { name: "Toledo", lat: 41.6528, lon: -83.5379, tzHours: -5.0 },
      { name: "Grand Rapids", lat: 42.9634, lon: -85.6681, tzHours: -5.0 },
      { name: "Fort Wayne", lat: 41.0793, lon: -85.1394, tzHours: -5.0 },
      { name: "Lexington", lat: 38.0406, lon: -84.5037, tzHours: -5.0 },
      { name: "Louisville", lat: 38.2527, lon: -85.7585, tzHours: -5.0 },
      { name: "Knoxville", lat: 35.9606, lon: -83.9207, tzHours: -5.0 },
      { name: "Birmingham (AL)", lat: 33.5186, lon: -86.8104, tzHours: -6.0 },
      { name: "Mobile", lat: 30.6954, lon: -88.0399, tzHours: -6.0 },
      { name: "Memphis", lat: 35.1495, lon: -90.0490, tzHours: -6.0 },
      { name: "Jackson (MS)", lat: 32.2988, lon: -90.1848, tzHours: -6.0 },
      { name: "Little Rock", lat: 34.7465, lon: -92.2896, tzHours: -6.0 },
      { name: "Baton Rouge", lat: 30.4515, lon: -91.1871, tzHours: -6.0 },
      { name: "Tulsa", lat: 36.1540, lon: -95.9928, tzHours: -6.0 },
      { name: "Oklahoma City", lat: 35.4676, lon: -97.5164, tzHours: -6.0 },
      { name: "Wichita", lat: 37.6872, lon: -97.3301, tzHours: -6.0 },
      { name: "Omaha", lat: 41.2565, lon: -95.9345, tzHours: -6.0 },
      { name: "Des Moines", lat: 41.5868, lon: -93.6250, tzHours: -6.0 },
      { name: "Madison", lat: 43.0731, lon: -89.4012, tzHours: -6.0 },
      { name: "Duluth", lat: 46.7867, lon: -92.1005, tzHours: -6.0 },
      { name: "Sioux Falls", lat: 43.5446, lon: -96.7311, tzHours: -6.0 },
      { name: "Fargo", lat: 46.8772, lon: -96.7898, tzHours: -6.0 },
      { name: "El Paso", lat: 31.7619, lon: -106.4850, tzHours: -7.0 },
      { name: "Albuquerque", lat: 35.0844, lon: -106.6504, tzHours: -7.0 },
      { name: "Tucson", lat: 32.2226, lon: -110.9747, tzHours: -7.0 },
      { name: "Colorado Springs", lat: 38.8339, lon: -104.8214, tzHours: -7.0 },
      { name: "Cheyenne", lat: 41.1400, lon: -104.8202, tzHours: -7.0 },
      { name: "Billings", lat: 45.7833, lon: -108.5007, tzHours: -7.0 },
      { name: "Boise", lat: 43.6150, lon: -116.2023, tzHours: -7.0 },
      { name: "Spokane", lat: 47.6588, lon: -117.4260, tzHours: -8.0 },
      { name: "Eugene", lat: 44.0521, lon: -123.0868, tzHours: -8.0 },
      { name: "Fresno", lat: 36.7378, lon: -119.7871, tzHours: -8.0 },
      { name: "Reno", lat: 39.5296, lon: -119.8138, tzHours: -8.0 },
      { name: "Fairbanks", lat: 64.8378, lon: -147.7164, tzHours: -9.0 },
      { name: "Juneau", lat: 58.3019, lon: -134.4197, tzHours: -9.0 },
      { name: "Hilo (HI)", lat: 19.7241, lon: -155.0868, tzHours: -10.0 }
    ]
  },
  {
    code: "UY", name: "Uruguay", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -3.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Montevideo", lat: -34.9011, lon: -56.1645 },
      { name: "Salto", lat: -31.3833, lon: -57.9667 }
    ]
  },
  {
    code: "UZ", name: "Uzbekistan", regionCode: "ME", subRegion: "CENTRAL_ASIA", tzHours: 5.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 2,
    cities: [
      { name: "Tashkent", lat: 41.2995, lon: 69.2401 },
      { name: "Samarkand", lat: 39.6542, lon: 66.9597 },
      { name: "Bukhara", lat: 39.7747, lon: 64.4286 },
      { name: "Namangan", lat: 40.9983, lon: 71.6726 },
      { name: "Andijan", lat: 40.7821, lon: 72.3442 },
      { name: "Fergana", lat: 40.3842, lon: 71.7843 },
      { name: "Nukus", lat: 42.4531, lon: 59.6103 },
      { name: "Termez", lat: 37.2242, lon: 67.2783 },
      { name: "Qarshi", lat: 38.8606, lon: 65.7891 },
      { name: "Kokand", lat: 40.5286, lon: 70.9425 },
      { name: "Urgench", lat: 41.5500, lon: 60.6333 },
      { name: "Jizzakh", lat: 40.1158, lon: 67.8422 },
      { name: "Navoiy", lat: 40.0844, lon: 65.3792 }
    ]
  },
  {
    code: "VU", name: "Vanuatu", regionCode: "WEST", subRegion: "OCEANIA", tzHours: 11.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Port Vila", lat: -17.7333, lon: 168.3273 }]
  },
  {
    code: "VA", name: "Vatican City", regionCode: "WEST", subRegion: "WESTERN_EUROPE", tzHours: 1.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [{ name: "Vatican City", lat: 41.9029, lon: 12.4534 }]
  },
  {
    code: "VE", name: "Venezuela", regionCode: "WEST", subRegion: "NORTH_AMERICA", tzHours: -4.0, fajrAngle: 15.0, ishaAngle: 15.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Caracas", lat: 10.4806, lon: -66.9036 },
      { name: "Maracaibo", lat: 10.6666, lon: -71.6124 },
      { name: "Valencia (VE)", lat: 10.1620, lon: -68.0077 }
    ]
  },
  {
    code: "VN", name: "Vietnam", regionCode: "ME", subRegion: "SE_ASIA", tzHours: 7.0, fajrAngle: 18.0, ishaAngle: 18.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Ho Chi Minh City", lat: 10.8231, lon: 106.6297 },
      { name: "Hanoi", lat: 21.0285, lon: 105.8542 }
    ]
  },
  {
    code: "YE", name: "Yemen", regionCode: "ME", subRegion: "MIDDLE_EAST", tzHours: 3.0, fajrAngle: 18.5, ishaAngle: 0.0, ishaFixedMins: 90, asrShadowFactor: 1,
    cities: [
      { name: "Sana'a", lat: 15.3694, lon: 44.1910 },
      { name: "Aden", lat: 12.7855, lon: 45.0187 },
      { name: "Taiz", lat: 13.5795, lon: 44.0209 },
      { name: "Mukalla", lat: 14.5425, lon: 49.1242 },
      { name: "Al Hudaydah", lat: 14.7978, lon: 42.9545 },
      { name: "Ibb", lat: 13.9667, lon: 44.1833 },
      { name: "Marib", lat: 15.4622, lon: 45.3258 },
      { name: "Amran", lat: 15.6594, lon: 43.9439 },
      { name: "Sa'dah", lat: 16.9402, lon: 43.7639 },
      { name: "Sayun", lat: 15.9432, lon: 48.7873 },
      { name: "Al Ghaydah", lat: 16.2079, lon: 52.1760 }
    ]
  },
  {
    code: "ZM", name: "Zambia", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Lusaka", lat: -15.3875, lon: 28.3228 },
      { name: "Ndola", lat: -12.9587, lon: 28.6366 },
      { name: "Livingstone", lat: -17.8419, lon: 25.8543 }
    ]
  },
  {
    code: "ZW", name: "Zimbabwe", regionCode: "ME", subRegion: "AFRICA", tzHours: 2.0, fajrAngle: 18.0, ishaAngle: 17.0, ishaFixedMins: 0, asrShadowFactor: 1,
    cities: [
      { name: "Harare", lat: -17.8252, lon: 31.0335 },
      { name: "Bulawayo", lat: -20.1325, lon: 28.6265 }
    ]
  }
]);


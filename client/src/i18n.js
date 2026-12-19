export const DATASETS = ["crops", "districts", "seasons", "soilTypes"];

export const STRINGS = {
  en: {
    brand: "Agri Explorer", brandSub: "Sri Lanka",
    navExplore: "Explore data", navAbout: "About",
    language: "Language", lightMode: "Switch to light theme", darkMode: "Switch to dark theme",
    title: "Sri Lanka Agriculture Explorer",
    lead: "Crop, district, season and soil data from the Department of Agriculture. Search it, filter it, sort it and see it as a chart.",
    search: "Search", filter: "Filter", all: "All",
    loading: "Loading data…",
    error: "We couldn't load the data. Check your connection and try again.",
    retry: "Try again", useSample: "Show sample data", useLive: "Try live data",
    sampleBanner: "Showing sample data, not live API results.",
    noResults: "No matches. Try a different search or filter.",
    records: "records", groups: "{col} groups", total: "Total {col}",
    chartTitle: "Top 10 by {col}", chartCount: "Records per {col}",
    crops: "Crops", districts: "Districts", seasons: "Seasons", soilTypes: "Soil types",
    source: "Data source: Department of Agriculture, Sri Lanka",
    aboutTitle: "About this site",
    aboutText: "Explore crop, district, season and soil data published by the Department of Agriculture through the CROPIX public API.",
    linksTitle: "Data and links", linkDoa: "Department of Agriculture", linkApi: "CROPIX API gateway",
    projectTitle: "Project",
    projectText: "Built for CA II: Agricultural Information System. Results are cached to reduce API calls.",
  },
  si: {
    brand: "කෘෂි ගවේෂකය", brandSub: "ශ්‍රී ලංකා",
    navExplore: "දත්ත බලන්න", navAbout: "අපි ගැන",
    language: "භාෂාව", lightMode: "ආලෝක තේමාවට මාරු වන්න", darkMode: "අඳුරු තේමාවට මාරු වන්න",
    title: "ශ්‍රී ලංකා කෘෂිකාර්මික දත්ත",
    lead: "කෘෂිකර්ම දෙපාර්තමේන්තුවේ බෝග, දිස්ත්‍රික්ක, කන්න සහ පස් දත්ත. සොයන්න, පෙරන්න, පිළිවෙළට සකසන්න, ප්‍රස්තාරයෙන් බලන්න.",
    search: "සොයන්න", filter: "පෙරහන", all: "සියල්ල",
    loading: "දත්ත පූරණය වෙමින්…",
    error: "දත්ත පූරණය කළ නොහැකි විය. ඔබගේ සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
    retry: "නැවත උත්සාහ කරන්න", useSample: "නිදර්ශන දත්ත පෙන්වන්න", useLive: "සජීවී දත්ත උත්සාහ කරන්න",
    sampleBanner: "පෙන්වන්නේ නිදර්ශන දත්ත මිස සජීවී API ප්‍රතිඵල නොවේ.",
    noResults: "ගැළපෙන දත්ත නැත. වෙනත් සෙවුමක් හෝ පෙරහනක් උත්සාහ කරන්න.",
    records: "වාර්තා", groups: "{col} කණ්ඩායම්", total: "මුළු {col}",
    chartTitle: "ඉහළම 10 – {col}", chartCount: "{col} අනුව වාර්තා",
    crops: "බෝග", districts: "දිස්ත්‍රික්ක", seasons: "කන්න", soilTypes: "පස් වර්ග",
    source: "දත්ත මූලාශ්‍රය: ශ්‍රී ලංකා කෘෂිකර්ම දෙපාර්තමේන්තුව (Data source: Department of Agriculture, Sri Lanka)",
    aboutTitle: "මෙම අඩවිය ගැන",
    aboutText: "කෘෂිකර්ම දෙපාර්තමේන්තුව CROPIX පොදු API එක හරහා ප්‍රකාශයට පත් කරන බෝග, දිස්ත්‍රික්ක, කන්න සහ පස් දත්ත මෙතැනින් බලන්න.",
    linksTitle: "දත්ත සහ සබැඳි", linkDoa: "කෘෂිකර්ම දෙපාර්තමේන්තුව", linkApi: "CROPIX API ද්වාරය",
    projectTitle: "ව්‍යාපෘතිය",
    projectText: "CA II: කෘෂිකාර්මික තොරතුරු පද්ධතිය සඳහා සාදන ලදී. API ඇමතුම් අඩු කිරීමට ප්‍රතිඵල cache කරයි.",
  },
  ta: {
    brand: "விவசாய ஆய்வி", brandSub: "இலங்கை",
    navExplore: "தரவைப் பார்க்க", navAbout: "பற்றி",
    language: "மொழி", lightMode: "ஒளி தீமுக்கு மாறு", darkMode: "இருண்ட தீமுக்கு மாறு",
    title: "இலங்கை விவசாயத் தரவு",
    lead: "விவசாயத் திணைக்களத்தின் பயிர், மாவட்டம், பருவம், மண் தரவு. தேடலாம், வடிகட்டலாம், வரிசைப்படுத்தலாம், வரைபடமாகப் பார்க்கலாம்.",
    search: "தேடு", filter: "வடிகட்டு", all: "அனைத்தும்",
    loading: "தரவு ஏற்றப்படுகிறது…",
    error: "தரவை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    retry: "மீண்டும் முயற்சிக்கவும்", useSample: "மாதிரித் தரவைக் காட்டு", useLive: "நேரடித் தரவை முயற்சி செய்",
    sampleBanner: "காட்டப்படுவது மாதிரித் தரவு, நேரடி API முடிவுகள் அல்ல.",
    noResults: "பொருத்தமான முடிவுகள் இல்லை. வேறு தேடல் அல்லது வடிப்பானை முயற்சிக்கவும்.",
    records: "பதிவுகள்", groups: "{col} குழுக்கள்", total: "மொத்தம் {col}",
    chartTitle: "முதல் 10 – {col}", chartCount: "{col} வாரியாக பதிவுகள்",
    crops: "பயிர்கள்", districts: "மாவட்டங்கள்", seasons: "பருவங்கள்", soilTypes: "மண் வகைகள்",
    source: "தரவு மூலம்: இலங்கை விவசாயத் திணைக்களம் (Data source: Department of Agriculture, Sri Lanka)",
    aboutTitle: "இந்தத் தளம் பற்றி",
    aboutText: "விவசாயத் திணைக்களம் CROPIX பொது API மூலம் வெளியிடும் பயிர், மாவட்டம், பருவம், மண் தரவுகளை இங்கே பார்க்கலாம்.",
    linksTitle: "தரவும் இணைப்புகளும்", linkDoa: "விவசாயத் திணைக்களம்", linkApi: "CROPIX API நுழைவாயில்",
    projectTitle: "திட்டம்",
    projectText: "CA II: விவசாயத் தகவல் அமைப்புக்காக உருவாக்கப்பட்டது. API அழைப்புகளைக் குறைக்க முடிவுகள் cache செய்யப்படுகின்றன.",
  },
};

export function makeT(lang) {
  return (key, vars = {}) => {
    let s = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
    for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
    return s;
  };
}

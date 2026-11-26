// Japan in Numbers — all figures are real published statistics, rounded.
// Prefecture populations: 2020 Population Census (Statistics Bureau of Japan),
// in thousands. Areas: Geospatial Information Authority of Japan, km².
export const PREFECTURES = [
  { name: "Hokkaido", capital: "Sapporo", region: "Hokkaido", pop: 5225, area: 83424 },
  { name: "Aomori", capital: "Aomori", region: "Tohoku", pop: 1238, area: 9646 },
  { name: "Iwate", capital: "Morioka", region: "Tohoku", pop: 1210, area: 15275 },
  { name: "Miyagi", capital: "Sendai", region: "Tohoku", pop: 2302, area: 7282 },
  { name: "Akita", capital: "Akita", region: "Tohoku", pop: 960, area: 11638 },
  { name: "Yamagata", capital: "Yamagata", region: "Tohoku", pop: 1069, area: 9323 },
  { name: "Fukushima", capital: "Fukushima", region: "Tohoku", pop: 1833, area: 13784 },
  { name: "Ibaraki", capital: "Mito", region: "Kanto", pop: 2867, area: 6097 },
  { name: "Tochigi", capital: "Utsunomiya", region: "Kanto", pop: 1933, area: 6408 },
  { name: "Gunma", capital: "Maebashi", region: "Kanto", pop: 1939, area: 6362 },
  { name: "Saitama", capital: "Saitama", region: "Kanto", pop: 7345, area: 3798 },
  { name: "Chiba", capital: "Chiba", region: "Kanto", pop: 6284, area: 5158 },
  { name: "Tokyo", capital: "Tokyo", region: "Kanto", pop: 14048, area: 2194 },
  { name: "Kanagawa", capital: "Yokohama", region: "Kanto", pop: 9237, area: 2416 },
  { name: "Niigata", capital: "Niigata", region: "Chubu", pop: 2201, area: 12584 },
  { name: "Toyama", capital: "Toyama", region: "Chubu", pop: 1035, area: 4248 },
  { name: "Ishikawa", capital: "Kanazawa", region: "Chubu", pop: 1133, area: 4186 },
  { name: "Fukui", capital: "Fukui", region: "Chubu", pop: 767, area: 4190 },
  { name: "Yamanashi", capital: "Kofu", region: "Chubu", pop: 810, area: 4465 },
  { name: "Nagano", capital: "Nagano", region: "Chubu", pop: 2048, area: 13562 },
  { name: "Gifu", capital: "Gifu", region: "Chubu", pop: 1978, area: 10621 },
  { name: "Shizuoka", capital: "Shizuoka", region: "Chubu", pop: 3634, area: 7777 },
  { name: "Aichi", capital: "Nagoya", region: "Chubu", pop: 7542, area: 5173 },
  { name: "Mie", capital: "Tsu", region: "Chubu", pop: 1770, area: 5774 },
  { name: "Shiga", capital: "Otsu", region: "Kansai", pop: 1414, area: 4017 },
  { name: "Kyoto", capital: "Kyoto", region: "Kansai", pop: 2578, area: 4612 },
  { name: "Osaka", capital: "Osaka", region: "Kansai", pop: 8837, area: 1905 },
  { name: "Hyogo", capital: "Kobe", region: "Kansai", pop: 5465, area: 8401 },
  { name: "Nara", capital: "Nara", region: "Kansai", pop: 1324, area: 3691 },
  { name: "Wakayama", capital: "Wakayama", region: "Kansai", pop: 923, area: 4726 },
  { name: "Tottori", capital: "Tottori", region: "Chugoku", pop: 553, area: 3507 },
  { name: "Shimane", capital: "Matsue", region: "Chugoku", pop: 671, area: 6708 },
  { name: "Okayama", capital: "Okayama", region: "Chugoku", pop: 1888, area: 7114 },
  { name: "Hiroshima", capital: "Hiroshima", region: "Chugoku", pop: 2800, area: 8479 },
  { name: "Yamaguchi", capital: "Yamaguchi", region: "Chugoku", pop: 1342, area: 6112 },
  { name: "Tokushima", capital: "Tokushima", region: "Shikoku", pop: 720, area: 4147 },
  { name: "Kagawa", capital: "Takamatsu", region: "Shikoku", pop: 950, area: 1877 },
  { name: "Ehime", capital: "Matsuyama", region: "Shikoku", pop: 1334, area: 5676 },
  { name: "Kochi", capital: "Kochi", region: "Shikoku", pop: 692, area: 7104 },
  { name: "Fukuoka", capital: "Fukuoka", region: "Kyushu", pop: 5136, area: 4986 },
  { name: "Saga", capital: "Saga", region: "Kyushu", pop: 811, area: 2440 },
  { name: "Nagasaki", capital: "Nagasaki", region: "Kyushu", pop: 1312, area: 4132 },
  { name: "Kumamoto", capital: "Kumamoto", region: "Kyushu", pop: 1738, area: 7409 },
  { name: "Oita", capital: "Oita", region: "Kyushu", pop: 1123, area: 6341 },
  { name: "Miyazaki", capital: "Miyazaki", region: "Kyushu", pop: 1070, area: 7735 },
  { name: "Kagoshima", capital: "Kagoshima", region: "Kyushu", pop: 1588, area: 9187 },
  { name: "Okinawa", capital: "Naha", region: "Kyushu", pop: 1467, area: 2281 },
];

// Total population, millions — Population Census / Population Estimates (Statistics Bureau).
export const POPULATION_SERIES = [
  { year: 1920, pop: 55.96 }, { year: 1950, pop: 84.11 }, { year: 1970, pop: 104.33 },
  { year: 1990, pop: 123.61 }, { year: 2000, pop: 126.93 }, { year: 2010, pop: 128.06 },
  { year: 2015, pop: 127.09 }, { year: 2020, pop: 126.15 }, { year: 2024, pop: 123.89 },
];

// Nominal GDP, US$ trillion — IMF World Economic Outlook.
export const GDP_SERIES = [
  { year: 2019, gdp: 5.12 }, { year: 2020, gdp: 5.05 }, { year: 2021, gdp: 5.03 },
  { year: 2022, gdp: 4.26 }, { year: 2023, gdp: 4.21 }, { year: 2024, gdp: 4.03 },
];

// Age structure 2024, % of population — Statistics Bureau, Population Estimates.
export const AGE_STRUCTURE = [
  { group: "0–14", share: 11.2 }, { group: "15–64", share: 59.6 }, { group: "65+", share: 29.3 },
];

// Electricity generation mix, FY2023, % — Agency for Natural Resources and Energy.
export const ENERGY_MIX = [
  { source: "LNG", share: 33.8 }, { source: "Coal", share: 28.8 }, { source: "Renewables", share: 22.9 },
  { source: "Nuclear", share: 8.5 }, { source: "Oil", share: 6.0 },
];

// Largest prefectures for the overview chart (2020 census, millions).
export const TOP_PREFECTURES = PREFECTURES.slice()
  .sort((a, b) => b.pop - a.pop).slice(0, 8)
  .map((p) => ({ name: p.name, pop: +(p.pop / 1000).toFixed(2) }));

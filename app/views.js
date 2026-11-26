// Views for Nihon in Numbers — one render function per hash route.
// All figures are real, with year + source in the text beside them.
import { PREFECTURES, POPULATION_SERIES, GDP_SERIES, AGE_STRUCTURE, ENERGY_MIX, TOP_PREFECTURES } from "./data.js";
import { barChart, lineChart, donutChart } from "./charts.js";

const fmtInt = (n) => n.toLocaleString("en-US");
const fmtMillions = (n) => `${(n / 1000).toFixed(2)}m`;

function kpi(value, label, src) {
  return `<div class="kpi"><b>${value}</b><span>${label}</span><br><span class="src">${src}</span></div>`;
}

function figure(chart, caption) {
  const host = document.createElement("figure");
  host.appendChild(chart);
  const cap = document.createElement("figcaption");
  cap.textContent = caption;
  host.appendChild(cap);
  return host;
}

function overview() {
  const root = document.createElement("div");
  root.innerHTML = `
    <p class="pill">Japan · 日本 · Updated November 2026</p>
    <h1>Japan in numbers</h1>
    <p class="lede">One page of the figures that define Japan: 123.9 million people, the world's fourth-largest economy, 47 prefectures — and the oldest population on Earth. Every number below is a real published statistic, with its year and source.</p>
    <div class="kpis">
      ${kpi("123.9m", "Population", "2024 · Statistics Bureau of Japan")}
      ${kpi("$4.03T", "Nominal GDP", "2024 · IMF World Economic Outlook")}
      ${kpi("29.3%", "Aged 65 and over", "2024 · Statistics Bureau of Japan")}
      ${kpi("84.0 yrs", "Life expectancy at birth", "2023 · Ministry of Health, Labour and Welfare")}
      ${kpi("47", "Prefectures", "2020 Population Census")}
      ${kpi("2.5%", "Unemployment rate", "2024 · Statistics Bureau of Japan")}
    </div>
    <div class="grid2">
      <section class="card"><h2 style="margin-top:0">A shrinking, ageing nation</h2>
        <p>Japan's population peaked at 128.1 million in 2008 and has fallen every year since. In 2024 there were about 720,000 births — the fewest on record — against roughly 1.6 million deaths.</p>
        <p><a href="#/population">See the full population story →</a></p></section>
      <section class="card"><h2 style="margin-top:0">The fourth-largest economy</h2>
        <p>Nominal GDP of $4.03 trillion in 2024 puts Japan behind only the United States, China and Germany. Exports reached ¥107.9 trillion in 2024, led by cars, machinery and electronics.</p>
        <p><a href="#/economy">See the economy in detail →</a></p></section>
    </div>
    <section class="card"><h2 style="margin-top:0">Where Japan lives: the 8 largest prefectures</h2>
      <div id="top-chart"></div>
      <p class="note">Population, millions, 2020 Population Census. Tokyo alone holds more people than 40 of the 47 prefectures combined. <a href="#/prefectures">Explore all 47 prefectures →</a></p></section>`;
  root.querySelector("#top-chart").appendChild(figure(
    barChart(TOP_PREFECTURES.map((p) => ({ label: p.name, value: p.pop })), { title: "Largest prefectures by population", format: (v) => `${v.toFixed(1)}m`, highlight: "Tokyo" }),
    "Largest prefectures by population, 2020 census."));
  return root;
}

function population() {
  const root = document.createElement("div");
  root.innerHTML = `
    <h1>Population &amp; demographics</h1>
    <p class="lede">Japan is shrinking by roughly 900,000 people a year and ageing faster than any other large country. The 65-and-over share has nearly tripled since 1990.</p>
    <div class="kpis">
      ${kpi("123.9m", "Total population", "Oct 2024 · Statistics Bureau")}
      ${kpi("49.5 yrs", "Median age", "2024 · UN World Population Prospects")}
      ${kpi("1.15", "Total fertility rate", "2024 · MHLW — record low")}
      ${kpi("720,000", "Births in 2024", "2024 · MHLW")}
      ${kpi("~1.6m", "Deaths in 2024", "2024 · MHLW")}
      ${kpi("29.3%", "Share aged 65+", "2024 · Statistics Bureau")}
    </div>
    <div class="toggle" role="group" aria-label="Population chart view">
      <button type="button" data-metric="total" aria-pressed="true">Total population</button>
      <button type="button" data-metric="age" aria-pressed="false">Age structure 2024</button>
    </div>
    <section class="card"><div id="pop-chart"></div><p class="note" id="pop-note"></p></section>
    <section class="card"><h2 style="margin-top:0">A century of change</h2>
      <table><thead><tr><th>Year</th><th>Population</th><th>What was happening</th></tr></thead><tbody>
      <tr><td>1920</td><td class="num">56.0m</td><td>First modern census</td></tr>
      <tr><td>1950</td><td class="num">84.1m</td><td>Post-war baby boom under way</td></tr>
      <tr><td>1970</td><td class="num">104.3m</td><td>High-growth era; urbanisation</td></tr>
      <tr><td>1990</td><td class="num">123.6m</td><td>Fertility already below replacement</td></tr>
      <tr><td>2008</td><td class="num">128.1m</td><td>Peak population</td></tr>
      <tr><td>2024</td><td class="num">123.9m</td><td>16th straight year of decline</td></tr>
      </tbody></table>
      <p class="note">Sources: Population Census and Population Estimates, Statistics Bureau of Japan.</p></section>`;
  const host = root.querySelector("#pop-chart");
  const note = root.querySelector("#pop-note");
  function draw(metric) {
    host.textContent = "";
    if (metric === "total") {
      host.appendChild(figure(lineChart(POPULATION_SERIES.map((p) => ({ x: p.year, y: p.pop })), { title: "Japan total population 1920–2024", formatY: (v) => `${v.toFixed(0)}m` }), "Total population, millions, 1920–2024."));
      note.textContent = "Total population, millions. Source: Population Census / Population Estimates, Statistics Bureau of Japan. Population peaked in 2008 at 128.1 million.";
    } else {
      host.appendChild(figure(barChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), { title: "Age structure 2024", format: (v) => `${v}%`, highlight: "65+" }), "Age structure, % of population, 2024."));
      note.textContent = "Age structure, % of population, 2024. Source: Population Estimates, Statistics Bureau of Japan. Nearly 3 in 10 residents are 65 or older — the highest share in the world.";
    }
    root.querySelectorAll(".toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.metric === metric)));
  }
  root.querySelectorAll(".toggle button").forEach((b) => b.addEventListener("click", () => draw(b.dataset.metric)));
  draw("total");
  return root;
}

function economy() {
  const root = document.createElement("div");
  root.innerHTML = `
    <h1>Economy</h1>
    <p class="lede">Japan's economy is worth about $4 trillion — but in dollar terms it has shrunk since 2019, mostly because the yen weakened, not because output fell. In yen, the economy kept growing.</p>
    <div class="kpis">
      ${kpi("$4.03T", "Nominal GDP", "2024 · IMF")}
      ${kpi("$32,500", "GDP per capita", "2024 · IMF, approx.")}
      ${kpi("¥107.9T", "Exports", "2024 · Ministry of Finance")}
      ${kpi("¥113.6T", "Imports", "2024 · Ministry of Finance")}
      ${kpi("255%", "Govt debt / GDP", "2024 · IMF, approx.")}
      ${kpi("2.5%", "Unemployment", "2024 · Statistics Bureau")}
    </div>
    <div class="toggle" role="group" aria-label="Economy chart view">
      <button type="button" data-metric="gdp" aria-pressed="true">Nominal GDP ($T)</button>
      <button type="button" data-metric="trade" aria-pressed="false">Trade 2024 (¥T)</button>
    </div>
    <section class="card"><div id="eco-chart"></div><p class="note" id="eco-note"></p></section>
    <section class="card"><h2 style="margin-top:0">What Japan sells to the world</h2>
      <ul class="stat-list">
        <li><b>Cars &amp; parts</b><span>Japan's largest export category — about a fifth of all exports, 2024.</span></li>
        <li><b>Machinery</b><span>Industrial machinery and equipment, a long-standing strength.</span></li>
        <li><b>Electronics</b><span>Semiconductors, components and consumer electronics.</span></li>
        <li><b>Steel &amp; chemicals</b><span>Major industrial exports alongside precision instruments.</span></li>
      </ul>
      <p class="note">Trade figures: Ministry of Finance trade statistics, 2024. Japan ran a goods trade deficit of about ¥5.3 trillion in 2024 — imports (¥113.6T) exceeded exports (¥107.9T).</p></section>`;
  const host = root.querySelector("#eco-chart");
  const note = root.querySelector("#eco-note");
  function draw(metric) {
    host.textContent = "";
    if (metric === "gdp") {
      host.appendChild(figure(lineChart(GDP_SERIES.map((p) => ({ x: p.year, y: p.gdp })), { title: "Nominal GDP 2019–2024", formatY: (v) => `$${v.toFixed(1)}T` }), "Nominal GDP, US$ trillion, 2019–2024."));
      note.textContent = "Nominal GDP, US$ trillion. Source: IMF World Economic Outlook. The dollar fall after 2021 largely reflects yen depreciation; in yen terms GDP rose over the same period.";
    } else {
      host.appendChild(figure(barChart([{ label: "Exports", value: 107.9 }, { label: "Imports", value: 113.6 }], { title: "Trade 2024", format: (v) => `¥${v.toFixed(0)}T`, highlight: "Imports" }), "Goods trade 2024, ¥ trillion."));
      note.textContent = "Goods exports and imports, ¥ trillion, 2024. Source: Ministry of Finance. Deficit ≈ ¥5.3 trillion.";
    }
    root.querySelectorAll(".toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.metric === metric)));
  }
  root.querySelectorAll(".toggle button").forEach((b) => b.addEventListener("click", () => draw(b.dataset.metric)));
  draw("gdp");
  return root;
}

function prefectures() {
  const root = document.createElement("div");
  root.innerHTML = `
    <h1>Prefectures explorer</h1>
    <p class="lede">All 47 prefectures, from Hokkaido's wide-open north to Okinawa's southern islands. Search by name or capital, filter by region, and sort any column. Populations are from the 2020 census.</p>
    <div class="toolbar">
      <input type="search" id="q" placeholder="Search prefecture or capital…" aria-label="Search prefectures">
      <select id="region" aria-label="Filter by region">
        <option value="">All regions</option>
        <option>Hokkaido</option><option>Tohoku</option><option>Kanto</option><option>Chubu</option>
        <option>Kansai</option><option>Chugoku</option><option>Shikoku</option><option>Kyushu</option>
      </select>
    </div>
    <p class="note" id="count"></p>
    <div class="card tablewrap"><table>
      <thead><tr>
        <th><button type="button" data-sort="name">Prefecture ↕</button></th>
        <th><button type="button" data-sort="capital">Capital ↕</button></th>
        <th><button type="button" data-sort="region">Region ↕</button></th>
        <th><button type="button" data-sort="pop">Population ↕</button></th>
        <th><button type="button" data-sort="area">Area (km²) ↕</button></th>
        <th><button type="button" data-sort="density">Density (/km²) ↕</button></th>
      </tr></thead>
      <tbody id="rows"></tbody>
    </table></div>
    <p class="note">Population: 2020 Population Census, Statistics Bureau of Japan. Area: Geospatial Information Authority of Japan. Density is population ÷ area. Tokyo is the densest prefecture at about 6,400 people per km²; Hokkaido the sparsest at about 63.</p>`;
  const rowsEl = root.querySelector("#rows");
  const countEl = root.querySelector("#count");
  let sortKey = "pop", sortDir = -1;
  function density(p) { return Math.round((p.pop * 1000) / p.area); }
  function render() {
    const q = root.querySelector("#q").value.trim().toLowerCase();
    const region = root.querySelector("#region").value;
    let list = PREFECTURES.filter((p) =>
      (!region || p.region === region) &&
      (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
    list = list.slice().sort((a, b) => {
      const av = sortKey === "density" ? density(a) : a[sortKey];
      const bv = sortKey === "density" ? density(b) : b[sortKey];
      return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
    });
    rowsEl.innerHTML = list.map((p) => `<tr>
      <td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.region}</td>
      <td class="num">${fmtInt(p.pop * 1000)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density(p))}</td></tr>`).join("");
    countEl.textContent = `Showing ${list.length} of 47 prefectures${sortKey ? ` · sorted by ${sortKey} ${sortDir === 1 ? "ascending" : "descending"}` : ""}.`;
  }
  root.querySelector("#q").addEventListener("input", render);
  root.querySelector("#region").addEventListener("change", render);
  root.querySelectorAll("th button").forEach((b) => b.addEventListener("click", () => {
    if (sortKey === b.dataset.sort) sortDir *= -1;
    else { sortKey = b.dataset.sort; sortDir = sortKey === "name" || sortKey === "capital" || sortKey === "region" ? 1 : -1; }
    render();
  }));
  render();
  return root;
}

function health() {
  const root = document.createElement("div");
  root.innerHTML = `
    <h1>Health &amp; education</h1>
    <p class="lede">Japan lives longer than any other country — 84 years on average — and its children are among the world's strongest in reading, maths and science. Universal health insurance has covered every resident since 1961.</p>
    <div class="kpis">
      ${kpi("84.0 yrs", "Life expectancy", "2023 · MHLW")}
      ${kpi("87.1 yrs", "Women's life expectancy", "2023 · MHLW")}
      ${kpi("81.1 yrs", "Men's life expectancy", "2023 · MHLW")}
      ${kpi("1.8", "Infant deaths per 1,000 births", "2023 · MHLW")}
      ${kpi("12.6", "Hospital beds per 1,000 people", "2022 · OECD")}
      ${kpi("99%", "Literacy rate", "UNESCO, approx.")}
    </div>
    <div class="grid2">
      <section class="card"><h2 style="margin-top:0">A health system built for longevity</h2>
        <p>Japan has about 8,200 hospitals and 2.6 doctors per 1,000 people (2022–2023, MHLW/OECD). Universal coverage means every resident can see any doctor, and patients typically pay 30% of the cost, with caps for the elderly and low-income households.</p>
        <p>Heart disease and cancer are the leading causes of death; Japan's low obesity rate — about 4% of adults, versus roughly a third in the US — is one reason life expectancy leads the world.</p></section>
      <section class="card"><h2 style="margin-top:0">Schooling: 9 years compulsory, world-class results</h2>
        <p>School is compulsory for 9 years (ages 6–15) and nearly every student continues to high school. In PISA 2022, Japanese 15-year-olds ranked among the top performers in the OECD in mathematics, reading and science.</p>
        <p>Japan has about 800 universities. Around half of young adults now hold a university degree, and the country spends about 3% of GDP on education (OECD, 2021).</p></section>
    </div>
    <p class="note">Sources: Ministry of Health, Labour and Welfare vital statistics 2023; OECD Health Statistics 2024; OECD PISA 2022.</p>`;
  return root;
}

function environment() {
  const root = document.createElement("div");
  root.innerHTML = `
    <h1>Environment &amp; energy</h1>
    <p class="lede">Two-thirds of Japan is forest, and its mountains and coastline shape everything from energy to earthquakes. The country aims for net-zero greenhouse gas emissions by 2050.</p>
    <div class="kpis">
      ${kpi("67%", "Forest cover", "FAO, approx.")}
      ${kpi("22.9%", "Renewables in electricity", "FY2023 · METI")}
      ${kpi("~1.06 Gt", "CO₂ emissions", "2023 · EDGAR, approx.")}
      ${kpi("2050", "Net-zero target year", "Government of Japan")}
      ${kpi("~1,500", "Earthquakes felt each year", "Japan Meteorological Agency, typical year")}
      ${kpi("111", "Active volcanoes", "Japan Meteorological Agency")}
    </div>
    <section class="card"><h2 style="margin-top:0">Where Japan's electricity comes from</h2>
      <div id="energy-chart"></div>
      <p class="note">Share of electricity generation, FY2023. Source: Agency for Natural Resources and Energy (METI). Fossil fuels still supply about 69% of power; nuclear, restarted gradually since 2015, supplied 8.5%.</p></section>
    <section class="card"><h2 style="margin-top:0">Climate and nature, in brief</h2>
      <ul class="stat-list">
        <li><b>377,975 km²</b><span>Total land area — about the size of California, mostly mountainous.</span></li>
        <li><b>Mount Fuji, 3,776 m</b><span>Japan's highest peak and an active volcano, last erupting in 1707.</span></li>
        <li><b>~1,500 earthquakes</b><span>Japan sits on four tectonic plates; tremors are felt almost daily somewhere in the country.</span></li>
        <li><b>Net zero by 2050</b><span>Plus a 2030 target of cutting emissions 46% below 2013 levels.</span></li>
      </ul></section>`;
  root.querySelector("#energy-chart").appendChild(figure(donutChart(
    ENERGY_MIX.map((e, i) => ({ label: e.source, value: e.share, color: ["#22356e", "#6b7194", "#1f7a4d", "#c8a24a", "#bc002d"][i] })),
    { title: "Electricity generation mix FY2023" }), "Electricity generation mix, FY2023."));
  return root;
}

export const VIEWS = { overview, population, economy, prefectures, health, environment };

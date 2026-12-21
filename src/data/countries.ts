/**
 * The 197 countries AIRWAYS FIRST quotes for (193 UN member states plus Vatican City,
 * Palestine, Kosovo and Taiwan). The client states service to "around 197 countries".
 *
 * Service to any destination is always subject to carrier availability, the nature of
 * the goods and current sanctions/embargo rules — the team confirms this on every quote.
 */

export type Region =
  | "Middle East"
  | "Asia"
  | "Europe"
  | "Africa"
  | "North & Central America"
  | "Caribbean"
  | "South America"
  | "Oceania";

export type Country = { code: string; name: string; region: Region; aka?: string[] };

const r = (region: Region, list: [string, string, string[]?][]): Country[] =>
  list.map(([code, name, aka]) => ({ code, name, region, ...(aka ? { aka } : {}) }));

export const countries: Country[] = [
  ...r("Middle East", [
    ["AE", "United Arab Emirates", ["UAE", "Dubai", "Abu Dhabi", "Sharjah", "Emirates"]],
    ["SA", "Saudi Arabia", ["KSA", "Riyadh", "Jeddah"]],
    ["QA", "Qatar", ["Doha"]],
    ["OM", "Oman", ["Muscat"]],
    ["KW", "Kuwait"],
    ["BH", "Bahrain"],
    ["IL", "Israel"],
    ["JO", "Jordan"],
    ["LB", "Lebanon"],
    ["IQ", "Iraq"],
    ["IR", "Iran"],
    ["SY", "Syria"],
    ["YE", "Yemen"],
    ["PS", "Palestine"],
    ["TR", "Türkiye", ["Turkey", "Istanbul"]],
  ]),
  ...r("Asia", [
    ["SG", "Singapore"],
    ["MY", "Malaysia", ["Kuala Lumpur"]],
    ["LK", "Sri Lanka", ["Colombo"]],
    ["NP", "Nepal", ["Kathmandu"]],
    ["BD", "Bangladesh", ["Dhaka"]],
    ["BT", "Bhutan"],
    ["MV", "Maldives"],
    ["PK", "Pakistan"],
    ["AF", "Afghanistan"],
    ["CN", "China", ["Beijing", "Shanghai"]],
    ["HK", "Hong Kong"],
    ["TW", "Taiwan"],
    ["JP", "Japan", ["Tokyo"]],
    ["KR", "South Korea", ["Korea", "Seoul"]],
    ["KP", "North Korea"],
    ["MN", "Mongolia"],
    ["TH", "Thailand", ["Bangkok"]],
    ["VN", "Vietnam"],
    ["KH", "Cambodia"],
    ["LA", "Laos"],
    ["MM", "Myanmar", ["Burma"]],
    ["ID", "Indonesia", ["Jakarta", "Bali"]],
    ["PH", "Philippines", ["Manila"]],
    ["BN", "Brunei"],
    ["TL", "Timor-Leste", ["East Timor"]],
    ["KZ", "Kazakhstan"],
    ["KG", "Kyrgyzstan"],
    ["TJ", "Tajikistan"],
    ["TM", "Turkmenistan"],
    ["UZ", "Uzbekistan"],
    ["IN", "India"],
  ]),
  ...r("Europe", [
    ["GB", "United Kingdom", ["UK", "England", "Britain", "London", "Scotland", "Wales"]],
    ["DE", "Germany", ["Deutschland"]],
    ["FR", "France", ["Paris"]],
    ["IT", "Italy"],
    ["ES", "Spain"],
    ["NL", "Netherlands", ["Holland", "Amsterdam"]],
    ["BE", "Belgium"],
    ["IE", "Ireland", ["Dublin"]],
    ["CH", "Switzerland"],
    ["AT", "Austria"],
    ["SE", "Sweden"],
    ["NO", "Norway"],
    ["DK", "Denmark"],
    ["FI", "Finland"],
    ["IS", "Iceland"],
    ["PT", "Portugal"],
    ["GR", "Greece"],
    ["PL", "Poland"],
    ["CZ", "Czechia", ["Czech Republic"]],
    ["SK", "Slovakia"],
    ["HU", "Hungary"],
    ["RO", "Romania"],
    ["BG", "Bulgaria"],
    ["HR", "Croatia"],
    ["SI", "Slovenia"],
    ["RS", "Serbia"],
    ["BA", "Bosnia and Herzegovina"],
    ["ME", "Montenegro"],
    ["MK", "North Macedonia"],
    ["AL", "Albania"],
    ["XK", "Kosovo"],
    ["EE", "Estonia"],
    ["LV", "Latvia"],
    ["LT", "Lithuania"],
    ["LU", "Luxembourg"],
    ["MT", "Malta"],
    ["CY", "Cyprus"],
    ["MD", "Moldova"],
    ["UA", "Ukraine"],
    ["BY", "Belarus"],
    ["RU", "Russia"],
    ["GE", "Georgia"],
    ["AM", "Armenia"],
    ["AZ", "Azerbaijan"],
    ["AD", "Andorra"],
    ["MC", "Monaco"],
    ["LI", "Liechtenstein"],
    ["SM", "San Marino"],
    ["VA", "Vatican City", ["Holy See"]],
  ]),
  ...r("Africa", [
    ["KE", "Kenya", ["Nairobi"]],
    ["ZA", "South Africa", ["Johannesburg", "Cape Town"]],
    ["NG", "Nigeria", ["Lagos"]],
    ["EG", "Egypt", ["Cairo"]],
    ["TZ", "Tanzania"],
    ["UG", "Uganda"],
    ["MU", "Mauritius"],
    ["GH", "Ghana"],
    ["ET", "Ethiopia"],
    ["MA", "Morocco"],
    ["DZ", "Algeria"],
    ["TN", "Tunisia"],
    ["LY", "Libya"],
    ["SD", "Sudan"],
    ["SS", "South Sudan"],
    ["RW", "Rwanda"],
    ["BI", "Burundi"],
    ["SO", "Somalia"],
    ["DJ", "Djibouti"],
    ["ER", "Eritrea"],
    ["SC", "Seychelles"],
    ["MG", "Madagascar"],
    ["KM", "Comoros"],
    ["MZ", "Mozambique"],
    ["MW", "Malawi"],
    ["ZM", "Zambia"],
    ["ZW", "Zimbabwe"],
    ["BW", "Botswana"],
    ["NA", "Namibia"],
    ["LS", "Lesotho"],
    ["SZ", "Eswatini", ["Swaziland"]],
    ["AO", "Angola"],
    ["CD", "DR Congo", ["Democratic Republic of the Congo", "Kinshasa"]],
    ["CG", "Republic of the Congo", ["Congo-Brazzaville"]],
    ["GA", "Gabon"],
    ["GQ", "Equatorial Guinea"],
    ["CM", "Cameroon"],
    ["CF", "Central African Republic"],
    ["TD", "Chad"],
    ["NE", "Niger"],
    ["ML", "Mali"],
    ["BF", "Burkina Faso"],
    ["SN", "Senegal", ["Dakar"]],
    ["GM", "Gambia"],
    ["GW", "Guinea-Bissau"],
    ["GN", "Guinea"],
    ["SL", "Sierra Leone"],
    ["LR", "Liberia"],
    ["CI", "Côte d'Ivoire", ["Ivory Coast", "Cote d'Ivoire"]],
    ["TG", "Togo"],
    ["BJ", "Benin"],
    ["MR", "Mauritania"],
    ["CV", "Cabo Verde", ["Cape Verde"]],
    ["ST", "São Tomé and Príncipe", ["Sao Tome"]],
  ]),
  ...r("North & Central America", [
    ["US", "United States", ["USA", "US", "America", "New York", "California", "Texas", "New Jersey"]],
    ["CA", "Canada", ["Toronto", "Vancouver", "Brampton", "Ontario"]],
    ["MX", "Mexico"],
    ["GT", "Guatemala"],
    ["BZ", "Belize"],
    ["HN", "Honduras"],
    ["SV", "El Salvador"],
    ["NI", "Nicaragua"],
    ["CR", "Costa Rica"],
    ["PA", "Panama"],
  ]),
  ...r("Caribbean", [
    ["JM", "Jamaica"],
    ["TT", "Trinidad and Tobago"],
    ["BS", "Bahamas"],
    ["BB", "Barbados"],
    ["CU", "Cuba"],
    ["DO", "Dominican Republic"],
    ["HT", "Haiti"],
    ["AG", "Antigua and Barbuda"],
    ["DM", "Dominica"],
    ["GD", "Grenada"],
    ["KN", "Saint Kitts and Nevis"],
    ["LC", "Saint Lucia"],
    ["VC", "Saint Vincent and the Grenadines"],
  ]),
  ...r("South America", [
    ["BR", "Brazil"],
    ["AR", "Argentina"],
    ["CL", "Chile"],
    ["CO", "Colombia"],
    ["PE", "Peru"],
    ["EC", "Ecuador"],
    ["BO", "Bolivia"],
    ["PY", "Paraguay"],
    ["UY", "Uruguay"],
    ["VE", "Venezuela"],
    ["GY", "Guyana"],
    ["SR", "Suriname"],
  ]),
  ...r("Oceania", [
    ["AU", "Australia", ["Sydney", "Melbourne", "Perth", "Brisbane"]],
    ["NZ", "New Zealand", ["Auckland"]],
    ["FJ", "Fiji"],
    ["PG", "Papua New Guinea"],
    ["SB", "Solomon Islands"],
    ["VU", "Vanuatu"],
    ["WS", "Samoa"],
    ["TO", "Tonga"],
    ["KI", "Kiribati"],
    ["TV", "Tuvalu"],
    ["NR", "Nauru"],
    ["MH", "Marshall Islands"],
    ["FM", "Micronesia"],
    ["PW", "Palau"],
  ]),
];

/** Hong Kong is listed as a destination for convenience but is not counted among the 197 countries. */
export const COUNTRY_COUNT = countries.filter((c) => c.code !== "HK").length;

export const regions: Region[] = [
  "Middle East",
  "Asia",
  "Europe",
  "Africa",
  "North & Central America",
  "Caribbean",
  "South America",
  "Oceania",
];

export const popularCodes = ["US", "GB", "CA", "AE", "AU", "DE", "SG", "NZ", "SA", "QA"];

export const byName = (a: Country, b: Country) => a.name.localeCompare(b.name, "en");

/** International destinations (everything except the origin, India), A–Z. */
export const destinationCountries = countries.filter((c) => c.code !== "IN").sort(byName);
export const allCountriesAZ = [...countries].sort(byName);

export const findCountry = (q: string) =>
  countries.find((c) => c.name.toLowerCase() === q.toLowerCase() || c.code === q.toUpperCase());

/** Normalise accents so "Turkiye" finds "Türkiye" and "Sao Tome" finds "São Tomé". */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function searchCountries(list: Country[], query: string): Country[] {
  const q = fold(query.trim());
  if (!q) return list;
  const scored: [Country, number][] = [];
  for (const c of list) {
    const name = fold(c.name);
    let score = -1;
    if (c.code.toLowerCase() === q) score = 0;
    else if (name.startsWith(q)) score = 1;
    else if (c.aka?.some((a) => fold(a).startsWith(q))) score = 2;
    else if (name.split(/[\s-]+/).some((w) => w.startsWith(q))) score = 3;
    else if (name.includes(q) || c.aka?.some((a) => fold(a).includes(q))) score = 4;
    if (score >= 0) scored.push([c, score]);
  }
  // Same score: popular destinations first (so "dub" offers Dubai before Dublin), then A–Z.
  const pop = (c: Country) => {
    const i = popularCodes.indexOf(c.code);
    return i < 0 ? 99 : i;
  };
  return scored.sort((a, b) => a[1] - b[1] || pop(a[0]) - pop(b[0]) || byName(a[0], b[0])).map(([c]) => c);
}

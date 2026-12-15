import { NextResponse } from "next/server";
import cities from "cities.json";
import regions from "cities.json/admin1.json";

const HOME_COUNTRY = "KE";
const LIMIT = 8;

const fold = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });
const regionNames = new Map(regions.map((region) => [region.code, region.name]));
const index = cities.map((city) => ({ city, key: fold(city.name) }));

export function GET(request: Request) {
  const query = fold(new URL(request.url).searchParams.get("q")?.trim() ?? "");
  if (query.length < 2 || query.length > 60) return NextResponse.json([]);

  const rank = (entry: (typeof index)[number]) =>
    (entry.key === query ? 0 : 2) + (entry.city.country === HOME_COUNTRY ? 0 : 1);

  const labels = index
    .filter((entry) => entry.key.startsWith(query))
    .sort((a, b) => rank(a) - rank(b) || a.key.length - b.key.length)
    .slice(0, LIMIT)
    .map(({ city }) => {
      const region = city.country === HOME_COUNTRY ? undefined : regionNames.get(`${city.country}.${city.admin1}`);
      const country = countryNames.of(city.country) ?? city.country;
      return [city.name, region !== city.name ? region : undefined, country].filter(Boolean).join(", ");
    });

  return NextResponse.json([...new Set(labels)]);
}

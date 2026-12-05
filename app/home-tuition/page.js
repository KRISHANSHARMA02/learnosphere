// app/home-tuition/page.js
import { WEB_BACKEND_URL } from "@/src/helper/webbackend_api";
import CityPageClient from "./CityPageClient";
import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";

const EXCLUDED_CITIES = new Set(["janjgir - champa", "canning - ii"]);

export default async function Page() {
  let rawLocations = [];
  try {
    const res = await fetch(
      `${WEB_BACKEND_URL}/api/route/getLocationsFromStateCity`,
      { next: { revalidate: 3600 } },
    );
    if (res.ok) {
      const json = await res.json();
      rawLocations = json?.data || [];
    }
  } catch (err) {
    console.error("Error fetching home tuition locations:", err);
  }
  const locations = rawLocations.filter(
    (item) => item && item.city && !EXCLUDED_CITIES.has(item.city.toLowerCase().trim()),
  );

  return <CityPageClient initialLocations={locations} />;
}

export const metadata = {
  title: { absolute: "Home Tuition in India: Find Verified Home Tutors | Learnosphere" },
  description: "Book verified home tutors for CBSE, ICSE and state boards. Get one-on-one home tuition in India, choose your tutor and start with a free demo.",
  alternates: {
    canonical: buildCanonicalUrl("home-tuition"),
  },
};

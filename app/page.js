import { WEB_BACKEND_URL } from "@/src/helper/webbackend_api";
import HomePageClient from "@/components/HomePageClient";

export const metadata = {
  title: { absolute: "Home Tuition in India | Online & Offline Tutors | Learnosphere" },
  description:
    "Find home tuition for Classes 1 to 12 with Learnosphere. Explore online tutoring and available in-person options by class, subject and educational board.",
  keywords:
    "Home Tuition in India, Online Tutors, Offline Tutors, Home Tuition for Classes 1 to 12, Learnosphere, CBSE, ICSE, State Boards",

  alternates: {
    canonical: "https://learnosphere.in/",
  },

  openGraph: {
    type: "website",
    url: "https://learnosphere.in/",
    title: "Home Tuition in India | Online & Offline Tutors | Learnosphere",
    description:
      "Find home tuition for Classes 1 to 12 with Learnosphere. Explore online tutoring and available in-person options by class, subject and educational board.",
    images: [
      {
        url: "https://learnosphere.s3.ap-south-1.amazonaws.com/public_images/slide1.jpg",
        width: 800,
        height: 600,
        alt: "Learnosphere Home Tuition",
      },
    ],
  },
};

async function getSlides() {
  try {
    const response = await fetch(`${WEB_BACKEND_URL}/api/route/public`, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const data = await response.json();
    if (data.success && data.slides) {
      return data.slides
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((slide) => ({
          id: slide.id,
          image: slide.imageUrl,
          mobileImage: slide.mobileImageUrl || slide.imageUrl,
          alt: slide.title,
          link: slide.redirectUrl,
        }));
    }
  } catch (error) {
    console.error("Failed to fetch initial slides:", error);
  }
  return null;
}

export default async function Page() {
    const initialSlides = await getSlides();
  return <HomePageClient initialSlides={initialSlides} />;
}

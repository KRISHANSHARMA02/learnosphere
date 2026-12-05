import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";

export async function generateMetadata({ params }) {
  const { slug, subjectSlug } = await params;
  const isClass1English =
    String(slug).toLowerCase() === "class-1" &&
    String(subjectSlug).toLowerCase() === "english";

  return {
    ...(isClass1English
      ? {
          title: "CBSE Class 1 English Syllabus, Chapters & Topics",
          description:
            "Explore the CBSE Class 1 English syllabus, NCERT chapters, basic grammar, reading, writing and speaking skills for young learners.",
        }
      : {}),
    alternates: {
      canonical: buildCanonicalUrl(["CBSE_Syllabus", slug, subjectSlug]),
    },
  };
}

export default function Layout({ children }) {
  return children;
}

import { buildCanonicalUrl } from '@/src/utils/canonicalHelper';
import ClientPage from '@/components/client/government-exams_slug_subslug';

export async function generateMetadata({ params }) {
  const { slug, subslug } = await params;
  const key = `${slug}/${subslug}`;
  const titleMap = {
    "upsc/study-notes": "UPSC Study Notes for Civil Services Preparation",
    "study-notes": "UPSC Study Notes for Civil Services Preparation",
    "ssc/ssc-mts": "SSC MTS Exam Preparation – Syllabus, Pattern & Eligibility",
  };
  const descriptionMap = {
    "upsc/study-notes": "Explore UPSC study notes covering important topics and concepts to support revision and preparation for Civil Services examinations.",
    "study-notes": "Explore UPSC study notes covering important topics and concepts to support revision and preparation for Civil Services examinations.",
    "ssc/ssc-mts": "Explore SSC MTS syllabus, exam pattern, eligibility, selection process and preparation tips to strengthen your Multi-Tasking Staff exam preparation.",
  };

  const title = titleMap[key] || titleMap[subslug] || "Learnosphere";
  const description = descriptionMap[key] || descriptionMap[subslug] || "Study notes and revision resources for government examinations.";

  return {
    title,
    description,
    alternates: {
      canonical: buildCanonicalUrl(["government-exams", slug, subslug]),
    },
  };
}

export default function Page(props) {
  return <ClientPage {...props} />;
}

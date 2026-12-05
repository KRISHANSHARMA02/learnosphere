import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/CBSE_Class-6';

export const metadata = {
  title: "CBSE Class 6 Syllabus: Subjects & Chapter List | Learnosphere",
  description: "Explore the CBSE Class 6 syllabus with subject-wise chapters for English, Hindi, Mathematics, Science and Social Science. Check textbook names and study resources on Learnosphere.",
  alternates: {
    canonical: buildCanonicalUrl("CBSE/Class-6"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}
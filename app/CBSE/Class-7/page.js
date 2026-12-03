import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/CBSE_Class-7';

export const metadata = {
  title: "CBSE Class 7 Syllabus: Subjects & Chapter List | Learnosphere",
  description: "Explore the CBSE Class 7 syllabus and subject list with updated NCERT textbooks, chapter-wise details for English, Hindi, Maths, Science and Social Science.",
  alternates: {
    canonical: buildCanonicalUrl("CBSE/Class-7"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}
import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/CBSE_Class-9';

export const metadata = {
  title: "CBSE Class 9 Syllabus, Subjects & Textbooks | Learnosphere",
  description: "Explore the CBSE Class 9 syllabus, subjects, NCERT textbooks and chapter-wise learning resources. Find Mathematics, Science, Social Science and language study information on Learnosphere.",
  alternates: {
    canonical: buildCanonicalUrl("CBSE/Class-9"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}
import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/CBSE_Class-10-English';

export const metadata = {
  title: "CBSE Class 10 English Syllabus: Books, Grammar & Exam Pattern",
  description: "Understand the CBSE Class 10 English syllabus, including reading skills, grammar, writing tasks, literature books and exam preparation.",
  alternates: {
    canonical: buildCanonicalUrl("CBSE/Class-10-English"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}

import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/CBSE-10thsyllabus';

export const metadata = {
  title: "CBSE Class 10 Syllabus: Subjects & Study Guide | Learnosphere",
  description: "Explore the CBSE Class 10 syllabus, including core subjects, languages, Mathematics Basic and Standard, optional subjects and study resources.",
  alternates: {
    canonical: buildCanonicalUrl("CBSE-10thsyllabus"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}

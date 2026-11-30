import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/CBSE_Class-12-Hindi';

export const metadata = {
  title: "CBSE Class 12 Hindi Syllabus: Core, Elective & Guide",
  description: "Explore the CBSE Class 12 Hindi syllabus, Hindi Core and Elective, chapter-wise structure, grammar topics and practical preparation tips.",
  alternates: {
    canonical: buildCanonicalUrl("CBSE/Class-12-Hindi"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}
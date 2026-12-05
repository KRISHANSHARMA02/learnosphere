import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/test-series';

export const metadata = {
  title: "Online Test Series for JEE, NEET & Government Exams",
  description: "Practice with online mock test series for JEE Main, JEE Advanced, NEET and Government Exams. Improve accuracy, speed and exam preparation.",
  alternates: {
    canonical: buildCanonicalUrl("test-series"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}
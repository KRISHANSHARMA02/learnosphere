import { buildCanonicalUrl } from "@/src/utils/canonicalHelper";
import ClientPage from '@/components/client/SkillEnhancement';

export const metadata = {
  title: "Skill Enhancement & Development Program for Teachers",
  description: "Improve teaching skills, communication, classroom management and professional knowledge with LearnOsphere's skill enhancement program.",
  alternates: {
    canonical: buildCanonicalUrl("SkillEnhancement"),
  },
};

export default function Page(props) {
  return <ClientPage {...props} />;
}

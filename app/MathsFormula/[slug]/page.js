import { buildCanonicalUrl } from '@/src/utils/canonicalHelper';
const mathsFormulaCustomTitles = {
  "Maths-Formulas-For-Class-6": "Class 6 Maths Formulas: Chapter-wise List & Examples | Learnosphere",
  "Maths-Formulas-For-Class-7": "Maths Formulas for Class 7 Chapter-Wise Formula Sheet | Learnosphere",
  "Maths-Formulas-For-Class-8": "Maths Formulas for Class 8 Students | Learnosphere",
  "Maths-Formulas-For-Class-9": "Class 9 Maths Formulas Handy List | Learnosphere",
  "Maths-Formulas-For-Class-10": "Class 10 Maths Formulas for CBSE Board Revision | Learnosphere",
  "Maths-Formulas-For-Class-11": "Maths Formulas for Class 11: Revision Reference | Learnosphere"
};

import ClientPage from '@/components/client/MathsFormula_slug';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const titleMap = {
    "Maths-Formulas-For-Class-12": "Important Maths Formulas for Class 12",
  };
  const descriptionMap = {
    "Maths-Formulas-For-Class-6": "Find important Class 6 Maths formulas, rules and solved examples chapter-wise. Revise key concepts from NCERT Ganita Prakash with a simple reference guide.",
    "Maths-Formulas-For-Class-7": "Find important Class 7 maths formulas in one place. Explore algebra, geometry, perimeter, area, percentages and other key formulas with examples.",
    "Maths-Formulas-For-Class-12": "Get chapter-wise Class 12 Maths formulas for quick revision, problem-solving practice and exam preparation.",
  };

  const customTitle = mathsFormulaCustomTitles[slug];
  const title = customTitle ? { absolute: customTitle } : (titleMap[slug] || "Learnosphere");
  const description = descriptionMap[slug] || "Find essential maths formulas for quick revision and exam prep.";

  return {
    title,
    description,
    alternates: {
      canonical: buildCanonicalUrl(["MathsFormula", slug]),
    },
  };
}

export default function Page(props) {
  return <ClientPage {...props} />;
}

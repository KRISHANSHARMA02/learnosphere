import { getSubjectContent } from "@/src/lib/actions/course_in_dashboard_api";
import CourseContentClient from "@/components/client/DashboardCourseContent";
import { getStudentBySession } from "@/src/helper/getStudentServer";

export const revalidate = 60; // ✅ re-fetch from backend every 60s

export default async function Page({ searchParams }) {
  const params = await searchParams;

  const courseId = params?.id;
  let registrationNumber = params?.client;
  const subject = params?.subject;

  if (!courseId || !subject) {
    return <div className="p-10 text-center">Missing required parameters</div>;
  }

  if (!registrationNumber) {
    try {
      const userData = await getStudentBySession();
      if (userData) {
        registrationNumber = userData?.registrationNumber;
      }
    } catch (err) {
      console.error("Error fetching student profile for subject content:", err);
    }
  }

  // ✅ Server-side fetching (FAST + SECURE PROXY)
  const subjectContent = await getSubjectContent({
    courseId,
    subject,
    userId: registrationNumber || "",
  });

  // Pass data to client component
  return <CourseContentClient contentData={subjectContent} subject={subject} />;
}

import { getCourseDetails, getSubjects } from "@/src/lib/actions/course_in_dashboard_api";
import CoursePageClient from "@/components/client/DashboardCourseDetails";
import { getStudentBySession } from "@/src/helper/getStudentServer";

export const revalidate = 60; // ✅ re-fetch from backend every 60s

export default async function Page({ searchParams }) {
  const params = await searchParams;

  const courseId = params?.id;
  let registrationNumber = params?.token;

  if (!courseId) {
    return <div className="p-10 text-center">Missing course ID</div>;
  }

  if (!registrationNumber) {
    try {
      const userData = await getStudentBySession();
      if (userData) {
        registrationNumber = userData?.registrationNumber;
      }
    } catch (err) {
      console.error("Error fetching student profile for course details:", err);
    }
  }

  // ✅ Server-side fetching (FAST + SECURE PROXY)
  const course = await getCourseDetails(courseId, registrationNumber || "");
  const subjects = await getSubjects(courseId);

  // Pass data to client component
  return (
    <CoursePageClient
      initialCourse={course}
      initialSubjects={subjects}
    />
  );
}

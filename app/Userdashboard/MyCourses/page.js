import EnrollmentCheckPage from "@/components/client/DashboardCourseMain";
import { fetchStudentDashboardData } from "@/src/lib/actions/course_in_dashboard_main";
import { getStudentBySession } from "@/src/helper/getStudentServer";

export const revalidate = 60; // ✅ re-fetch from backend every 60s

export default async function Page(props) {
  const searchParams = await props.searchParams;

  let registrationNumber = searchParams?.token;
  let grade = searchParams?.grade;
  let stream = searchParams?.stream;

  if (!registrationNumber || !grade || stream === undefined) {
    try {
      const userData = await getStudentBySession();
      if (userData) {
        registrationNumber = registrationNumber || userData?.registrationNumber;
        grade = grade || userData?.grade;
        stream = stream ?? userData?.stream;
      }
    } catch (err) {
      console.error("Error fetching student profile for courses:", err);
    }
  }

  const dashboardData = await fetchStudentDashboardData(
    registrationNumber,
    grade,
    stream
  );

  return <EnrollmentCheckPage serverData={dashboardData} />;
}

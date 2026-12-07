import Link from "next/link";
import { initialCourses, MAX_SEATS, type Course } from "../data";

function CourseRow({ course }: { course: Course }) {
  const seatsLeft = MAX_SEATS - course.enrolled;
  return (
    <tr>
      <td><Link className="course-code" href={`/registration/courses/${course.code.replace(" ", "-")}`}>{course.code}</Link></td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>{course.enrolled === MAX_SEATS ? <span className="status-full">FULL</span> : <span className="status-open">{seatsLeft} seats left</span>}</td>
    </tr>
  );
}

export default function OfferedCoursesPage() {
  return (
    <main className="page-container">
      <div className="page-heading"><p className="eyebrow">SEMESTER COURSE LIST</p><h1>Offered Courses</h1><p>All {initialCourses.length} courses offered this semester.</p></div>
      <div className="table-wrapper">
        <table className="course-table">
          <thead><tr><th>Code</th><th>Course Name</th><th>Credits</th><th>Prerequisite</th><th>Enrolled</th><th>Seat Status</th></tr></thead>
          <tbody>{initialCourses.map((course) => <CourseRow key={course.code} course={course} />)}</tbody>
        </table>
      </div>
      <p className="hint">Select a course code to see its details and eligibility.</p>
    </main>
  );
}

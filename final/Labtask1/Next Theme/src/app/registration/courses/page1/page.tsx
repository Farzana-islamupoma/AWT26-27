import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

type CourseDetailProps = { params: Promise<{ code: string }> };

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { code } = await params;
  const course = initialCourses.find((item) => item.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missingPrerequisite = course.prereq.find((prereq) => !student.completed.includes(prereq));
  const eligible = !missingPrerequisite;

  return (
    <main className="page-container">
      <div className="page-heading"><p className="eyebrow">COURSE DETAILS</p><h1>{course.name}</h1><p>{course.code}</p></div>
      <section className="panel detail-panel">
        <p><strong>Course code:</strong> {course.code}</p>
        <p><strong>Credits:</strong> {course.credits}</p>
        <p><strong>Prerequisite:</strong> {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p><strong>Enrolled:</strong> {course.enrolled} / {MAX_SEATS}</p>
        <p className={eligible ? "message-success" : "message-error"}>
          {eligible ? "Eligible: You have completed all prerequisites." : `Not eligible: missing ${missingPrerequisite}`}
        </p>
      </section>
      <Link className="secondary-link" href="/registration/courses">Back to courses</Link>
    </main>
  );
}

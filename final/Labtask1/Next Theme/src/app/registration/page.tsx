import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <main className="page-container">
      <section className="hero">
        <p className="eyebrow">AMERICAN INTERNATIONAL UNIVERSITY-BANGLADESH</p>
        <h1>Course Registration System</h1>
        <p>Welcome, {student.name}. Check your academic information and register for this semester's courses.</p>
        <Link className="primary-link" href="/registration/register">Start Registration</Link>
      </section>

      <section className="panel">
        <h2>Student Information</h2>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Student ID:</strong> {student.id}</p>
        <p><strong>Completed courses:</strong> {student.completed.join(", ")}</p>
      </section>

      <section className="panel">
        <h2>Registration Rules</h2>
        <ol className="rules-list">
          <li><strong>No duplicate:</strong> You cannot register for a course more than once.</li>
          <li><strong>Prerequisite:</strong> You must have passed every prerequisite course.</li>
          <li><strong>Seat limit:</strong> A course must have fewer than {MAX_SEATS} students.</li>
          <li><strong>Credit limit:</strong> Your registered credits cannot exceed {MAX_CREDITS}.</li>
        </ol>
      </section>
    </main>
  );
}

"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

function RegisteredList({ registered, onDrop }: { registered: Course[]; onDrop: (code: string) => void }) {
  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);
  return (
    <section className="panel registered-panel">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? <p className="empty-text">You have not registered for any courses yet.</p> : (
        <ul className="registered-list">
          {registered.map((course) => (
            <li key={course.code}>
              <div><strong>{course.code}</strong><span>{course.name} · {course.credits} cr</span></div>
              <button className="drop-button" onClick={() => onDrop(course.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p className="credit-total">Total credits: <strong>{totalCredits} / {MAX_CREDITS}</strong></p>
    </section>
  );
}

function RegisterCourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  return (
    <tr>
      <td><strong>{course.code}</strong><span className="mobile-course-name">{course.name}</span></td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>{course.enrolled === MAX_SEATS ? <span className="status-full">FULL</span> : <span className="status-open">{MAX_SEATS - course.enrolled} seats left</span>}</td>
      <td><button className="take-button" onClick={() => onTake(course.code)}>Take</button></td>
    </tr>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);
  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function takeCourse(code: string) {
    const course = courses.find((item) => item.code === code);
    if (!course) return;

   
    if (registered.some((item) => item.code === code)) {
      setMessage({ text: `You have already taken ${course.name}.`, type: "error" });
      return;
    }

    
    const missingPrerequisite = course.prereq.find((item) => !student.completed.includes(item));
    if (missingPrerequisite) {
      setMessage({ text: `Cannot take ${course.name}. Prerequisite not completed: ${missingPrerequisite}.`, type: "error" });
      return;
    }

    
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({ text: `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`, type: "error" });
      return;
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((item) => item.code === code ? { ...item, enrolled: item.enrolled + 1 } : item));
    setMessage({ text: `${course.name} registered successfully.`, type: "success" });
  }

  function dropCourse(code: string) {
    const droppedCourse = registered.find((item) => item.code === code);
    if (!droppedCourse) return;
    setRegistered(registered.filter((item) => item.code !== code));
    setCourses(courses.map((item) => item.code === code ? { ...item, enrolled: item.enrolled - 1 } : item));
    setMessage({ text: `${droppedCourse.name} dropped successfully.`, type: "success" });
  }

  return (
    <main className="page-container">
      <div className="page-heading"><p className="eyebrow">STUDENT PORTAL</p><h1>Register for Courses</h1><p>{student.name} · {student.id}</p></div>
      <div className="register-grid">
        <section className="panel available-panel">
          <h2>Available Courses</h2>
          <div className="table-wrapper"><table className="course-table register-table">
            <thead><tr><th>Code</th><th>Course Name</th><th>Cr</th><th>Enrolled</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>{courses.map((course) => <RegisterCourseRow key={course.code} course={course} onTake={takeCourse} />)}</tbody>
          </table></div>
        </section>
        <div className="side-column">
          <RegisteredList registered={registered} onDrop={dropCourse} />
          <section className="panel message-panel">
            <h2>Latest Message</h2>
            {message ? <p className={message.type === "success" ? "message-success" : "message-error"}>{message.text}</p> : <p className="empty-text">No registration activity yet.</p>}
          </section>
        </div>
      </div>
    </main>
  );
}

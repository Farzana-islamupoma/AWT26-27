"use client";

import { useState, useEffect } from "react";
import "./course-manager.css";

const initialCourses = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 0 },
];

function Header() {
  return <h1>Course Manager ⚛️</h1>;
}

function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    <div className="course-card">
      <h2>{name}</h2>
      <p>{students} students</p>
      {students >= 40 && <p>🔥 Popular</p>}
    </div>
  );
}

export default function CourseManager() {
  const [courses, setCourses] = useState(initialCourses);
  const [courseName, setCourseName] = useState("");
  const [showCourses, setShowCourses] = useState(true);

  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses]);

  function addCourse() {
    if (courseName.trim() === "") {
      alert("Please enter a course name!");
      return;
    }

    const newCourse = {
      id: Date.now(),
      name: courseName.trim(),
      students: 0,
    };

    setCourses([...courses, newCourse]);
    setCourseName("");
  }

  return (
    <div className="course-manager">
      <Header />

      <p>Total courses: {courses.length}</p>

      <div className="input-section">
        <input
          type="text"
          placeholder="New course name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />

        <button onClick={addCourse}>Add</button>

        <button onClick={() => setShowCourses(!showCourses)}>
          {showCourses ? "Hide" : "Show"}
        </button>
      </div>

      {showCourses ? (
        courses.map((course) => (
          <CourseCard
            key={course.id}
            name={course.name}
            students={course.students}
          />
        ))
      ) : (
        <p>Courses are hidden.</p>
      )}
    </div>
  );
}
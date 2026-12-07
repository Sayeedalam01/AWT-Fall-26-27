"use client";
import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";

function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  return (
    <div className="course-card">
      <div className="course-info">
        <h3>{course.code} - {course.name}</h3>
        <p>Credits: {course.credits}</p>
        <p>
          {course.enrolled >= MAX_SEATS ? (
            <span className="text-red">FULL</span>
          ) : (
            <span className="text-green">{course.enrolled} / {MAX_SEATS}</span>
          )}
        </p>
      </div>
      <button onClick={() => onTake(course.code)}>
        Take
      </button>
    </div>
  );
}

function RegisteredList({ registered, onDrop }: { registered: Course[]; onDrop: (code: string) => void }) {
  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  return (
    <div className="registered-panel">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul className="registered-list">
          {registered.map((c) => (
            <li key={c.code}>
              <span>{c.code} - {c.name} ({c.credits} cr)</span>
              <button onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="total-credits">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    if (registered.find((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({ text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`, type: "error" });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    const currentCredits = registered.reduce((sum, c) => sum + c.credits, 0);
    if (currentCredits + course.credits > MAX_CREDITS) {
      setMessage({ text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${currentCredits} cr).`, type: "error" });
      return;
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((c) => c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c));
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    const courseToDrop = registered.find((c) => c.code === code);
    if (!courseToDrop) return;

    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c));
    setMessage({ text: `${code} dropped successfully.`, type: "success" });
  }

  return (
    <div>
      <h1>Register for Courses</h1>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div>
        {courses.map((c) => (
          <CourseRow key={c.code} course={c} onTake={handleTake} />
        ))}
      </div>

      <RegisteredList registered={registered} onDrop={handleDrop} />
    </div>
  );
}
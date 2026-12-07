import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>
      
      {initialCourses.map((c) => (
        <div key={c.code} className="course-card">
          <div className="course-info">
            <Link href={`/registration/courses/${c.code.replace(" ", "-")}`}>
              <strong>{c.code}</strong>
            </Link>
            <h3>{c.name}</h3>
            <p>Credits: {c.credits}</p>
            <p>Prerequisite: {c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</p>
            <p>
              {c.enrolled >= MAX_SEATS ? (
                <span className="text-red">FULL</span>
              ) : (
                <span className="text-green">{c.enrolled} / {MAX_SEATS} seats left</span>
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
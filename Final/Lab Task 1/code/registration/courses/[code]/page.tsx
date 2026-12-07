import { notFound } from "next/navigation";
import { initialCourses, student } from "../../data";
import Link from "next/link";

export default async function CourseDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missingPrereqs = course.prereq.filter(p => !student.completed.includes(p));
  const isEligible = missingPrereqs.length === 0;

  return (
    <div>
      <h1>{course.name} ({course.code})</h1>
      
      <div className="course-info">
        <p><strong>Credits:</strong> {course.credits}</p>
        <p><strong>Enrolled:</strong> {course.enrolled} / 40</p>
        <p><strong>Prerequisites:</strong> {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      </div>

      {isEligible ? (
        <p className="message success">Eligible to take this course.</p>
      ) : (
        <p className="message error">Not eligible: missing {missingPrereqs.join(", ")}</p>
      )}

      <div className="back-link">
        <Link href="/registration/courses">← Back to Courses</Link>
      </div>
    </div>
  );
}
import Link from "next/link";
import { student } from "./data";

export default function Home() {
  return (
    <div>
      <h1>Welcome, {student.name}</h1>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Completed Courses:</strong> {student.completed.join(", ")}</p>

      <h2>Registration Rules</h2>
      <ul>
        <li>No duplicate registration for the same course.</li>
        <li>Prerequisite courses must be completed.</li>
        <li>Course must not be full (Max 40 seats).</li>
        <li>Total credits must not exceed 17.</li>
      </ul>

      <Link href="/registration/register" className="btn-link">
        Start Registration
      </Link>
    </div>
  );
}
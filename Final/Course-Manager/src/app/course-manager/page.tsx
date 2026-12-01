"use client";
import { useState, useEffect } from "react";

function Header() {
  return <h1 className="text-3xl font-bold text-gray-800">Course Manager ⚙️</h1>;
}

function CourseCard({ 
  id, 
  name, 
  students, 
  onAddStudent 
}: { 
  id: number; 
  name: string; 
  students: number; 
  onAddStudent: (id: number) => void; 
}) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm mb-4">
      <h3 className="text-lg font-semibold">{name}</h3>
      
      {}
      <div className="mt-2 flex items-center gap-4">
        <p className="text-sm text-gray-600">Number of Students: {students}</p>
        <button 
          onClick={() => onAddStudent(id)}
          className="rounded bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600"
        >
          +1 student
        </button>
      </div>

      {}
      {students >= 40 && (
        <p className="mt-2 text-sm font-bold text-orange-500">🔥 Popular</p>
      )}
    </div>
  );
}

function CourseList() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Web Technologies", students: 40 },
    { id: 2, name: "Data Structures", students: 35 },
    { id: 3, name: "Machine Learning", students: 0 },
  ]);

  const [newName, setName] = useState("");
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.title = `Total courses: ${courses.length}`;
  }, [courses]);

  function addCourse() {
    if (newName.trim() === "") return;

    setCourses([
      ...courses,
      { id: Date.now(), name: newName, students: 0 }
    ]);
    setName("");
  }

  function handleAddStudent(id: number) {
    const updatedCourses = courses.map((course) => {
      if (course.id === id) {
        return { ...course, students: course.students + 1 };
      }
      return course;
    });
    setCourses(updatedCourses);
  }

  return (
    <div>
      <h2 className="mt-4 text-lg text-gray-600">Total courses: {courses.length}</h2>
      
      {}
      <div className="mt-4 flex flex-wrap gap-2">
        <input
          value={newName}
          onChange={(e) => setName(e.target.value)}
          placeholder="New course name"
          className="rounded border px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          onClick={addCourse}
          className="rounded bg-green-500 px-4 py-1 text-white hover:bg-green-600"
        >
          Add
        </button>
        <button 
          onClick={() => setShow(!show)}
          className="rounded bg-gray-500 px-4 py-1 text-white hover:bg-gray-600"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>

      {}
      <div className="mt-6 grid gap-4">
        {show && 
          courses.map((c) => (
            <CourseCard 
              key={c.id} 
              id={c.id} 
              name={c.name} 
              students={c.students} 
              onAddStudent={handleAddStudent} 
            />
          ))
        }
      </div>
    </div>
  );
}

export default function ReactBasicPage() {
  return (
    <main className="mx-auto max-w-3xl p-10 font-sans">
      <Header />
      <CourseList />
    </main>
  );
}
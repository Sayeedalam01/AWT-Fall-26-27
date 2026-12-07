import Link from "next/link";
import React from "react";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="navbar">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Offered Courses</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <div className="container">
        {children}
      </div>
    </div>
  );
}
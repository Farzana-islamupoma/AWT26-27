import Link from "next/link";
import type { ReactNode } from "react";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="registration-shell">
      <header className="site-header">
        <div className="brand">AIUB <span>Course Registration</span></div>
        <nav className="navigation">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </nav>
      </header>
      {children}
      <footer className="site-footer">AIUB Course Registration System · AWT Lab Task 1</footer>
    </div>
  );
}

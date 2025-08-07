import Image from 'next/image';
import type React from "react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="homepage-container">
      <header className="homepage-header">
        
        <div className="homepage-buttons">
          <button className="btn primary">Get Started</button>
          <button className="btn">Login</button>
        </div>




      </header>
      <section className="homepage-hero">
        <img
          src="bg-homepage-img.jpg" // Change this path to your desired image
          alt="Task manager hero"
          className="hero-image"
        />
        {/* Overlay checklist effect here if needed */}
      </section>
      <section className="homepage-content">
        <h2>Task manager</h2>
        <div className="homepage-description">
          A task manager helps you stay organized, focused, and motivated by turning big goals into clear, manageable steps you can confidently achieve.
        </div>
      </section>
      <footer className="homepage-footer">
        <div>
          <span>©</span> 2025 Task manager
        </div>
        <div className="footer-links">
          <span>Term</span>
          <span>Privacy</span>
          <span>Cookies</span>
        </div>
      </footer>
    </main>
  )
}

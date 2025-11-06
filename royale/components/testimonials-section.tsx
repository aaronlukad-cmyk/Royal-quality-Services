"use client"

import { useEffect, useState, useRef } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Dr. Michael Schmidt",
    company: "Lufthansa Cargo AG",
    text: "Royal Quality Services überzeugt durch absolute Zuverlässigkeit und höchste Professionalität. Ein Partner, auf den man sich verlassen kann.",
    rating: 5,
  },
  {
    name: "Sarah Weber",
    company: "Frankfurt Airport Services",
    text: "Die Qualität der Dienstleistungen ist außergewöhnlich. Das Team arbeitet präzise, schnell und immer mit einem Lächeln.",
    rating: 5,
  },
  {
    name: "Thomas Müller",
    company: "Condor Flugdienst",
    text: "Seit Jahren unser bevorzugter Partner für Bodenabfertigung. Exzellenter Service und hervorragende Kommunikation.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gradient-to-b from-secondary/30 to-black relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Was unsere Kunden sagen</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[300px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10 pointer-events-none"
                }`}
              >
                <div className="p-8 md:p-12 border border-primary/20 bg-black/40 backdrop-blur-sm">
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-foreground mb-8 font-mono leading-relaxed text-center italic">
                    {`"${testimonial.text}"`}
                  </p>
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary mb-1">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground font-mono">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 transition-all duration-300 ${
                  index === currentIndex ? "bg-primary w-8" : "bg-primary/30 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

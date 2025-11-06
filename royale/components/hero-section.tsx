"use client"

import { Button } from "@/components/ui/button"
import { Crown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-secondary/20" />

      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-100" />
        <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-primary/20 rounded-full animate-pulse delay-200" />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-primary/30 rounded-full animate-pulse delay-300" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className={`flex justify-center mb-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
          >
            <div className="relative">
              <Crown className="w-16 h-16 text-primary animate-float" strokeWidth={1.5} />
              <div className="absolute inset-0 w-16 h-16 bg-primary/20 blur-xl animate-pulse" />
            </div>
          </div>

          <h1
            className={`text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 text-balance leading-tight transition-all duration-1000 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Royal Quality Services
          </h1>

          <div
            className={`w-32 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
          />

          <p
            className={`text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 font-mono tracking-wide text-balance transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Ihr zuverlässiger Partner für exklusive Flughafendienstleistungen in Frankfurt
          </p>

          <p
            className={`text-base md:text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto font-mono leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            Wir stehen für Qualität, Präzision und Perfektion – Tag für Tag, Dienstleistung für Dienstleistung.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono tracking-wide text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/40 relative overflow-hidden group"
            >
              <span className="relative z-10">Angebot anfragen</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-mono tracking-wide text-lg px-8 py-6 bg-transparent transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/40"
            >
              Mehr erfahren
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
    </section>
  )
}

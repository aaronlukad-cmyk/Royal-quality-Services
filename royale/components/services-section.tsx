"use client"

import { Plane, Sparkles, Truck, Snowflake, Wrench } from "lucide-react"
import { useEffect, useState, useRef } from "react"

const services = [
  {
    icon: Plane,
    title: "Bodenabfertigung",
    description:
      "Professionelle Abfertigung von Flugzeugen mit höchster Präzision und Effizienz. Unser erfahrenes Team sorgt für reibungslose Abläufe.",
  },
  {
    icon: Sparkles,
    title: "Gebäudereinigung",
    description:
      "Erstklassige Reinigungsdienstleistungen für Flughafengebäude und -einrichtungen. Hygiene und Sauberkeit auf höchstem Niveau.",
  },
  {
    icon: Truck,
    title: "Transport & Logistik",
    description:
      "Zuverlässige Transport- und Logistiklösungen für den Flughafenbetrieb. Pünktlich, sicher und effizient.",
  },
  {
    icon: Snowflake,
    title: "Winterdienst",
    description:
      "Professioneller Winterdienst für sichere Start- und Landebahnen. Schnelle Reaktionszeiten bei jedem Wetter.",
  },
  {
    icon: Wrench,
    title: "Sonder- & Zusatzservices",
    description: "Maßgeschneiderte Lösungen für spezielle Anforderungen. Flexibel, kompetent und kundenorientiert.",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section ref={sectionRef} id="services" className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Title */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Unsere Dienstleistungen</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8" />
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto leading-relaxed">
            Umfassende Servicelösungen für den Frankfurter Flughafen – professionell, zuverlässig und auf höchstem
            Qualitätsniveau.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group p-8 border border-primary/20 bg-black/40 backdrop-blur-sm hover:border-primary transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-center mb-6">
                <div className="relative p-4 border border-primary/30 group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                  <service.icon className="w-10 h-10 text-primary relative z-10" strokeWidth={1.5} />
                  <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 text-center font-mono group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

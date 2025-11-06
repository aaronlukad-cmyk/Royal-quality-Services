import { Award, Shield, Target } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Über uns</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-xl text-primary font-mono tracking-wide italic">
              "Qualität ist kein Zufall, sondern unser Standard."
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-8 mb-16">
            <p className="text-lg text-muted-foreground font-mono leading-relaxed text-center">
              Royal Quality Services GmbH ist Ihr vertrauenswürdiger Partner für hochwertige Dienstleistungen am
              Frankfurter Flughafen. Mit jahrelanger Erfahrung und einem engagierten Team bieten wir erstklassige
              Lösungen in den Bereichen Bodenabfertigung, Gebäudereinigung, Transport, Logistik und Winterdienst.
            </p>
            <p className="text-lg text-muted-foreground font-mono leading-relaxed text-center">
              Unser Fokus liegt auf Qualität, Zuverlässigkeit und Präzision. Wir verstehen die besonderen Anforderungen
              des Flughafenbetriebs und setzen höchste Standards in allen unseren Dienstleistungen um.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-primary/20 bg-card">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 font-mono">Exzellenz</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                Höchste Qualitätsstandards in jeder Dienstleistung
              </p>
            </div>

            <div className="text-center p-6 border border-primary/20 bg-card">
              <div className="flex justify-center mb-4">
                <Shield className="w-12 h-12 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 font-mono">Zuverlässigkeit</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                Pünktlich, professionell und vertrauenswürdig
              </p>
            </div>

            <div className="text-center p-6 border border-primary/20 bg-card">
              <div className="flex justify-center mb-4">
                <Target className="w-12 h-12 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 font-mono">Präzision</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                Detailgenauigkeit und perfekte Ausführung
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

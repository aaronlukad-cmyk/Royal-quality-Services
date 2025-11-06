"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Kontakt</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto leading-relaxed">
            Nehmen Sie Kontakt mit uns auf. Wir freuen uns auf Ihre Anfrage.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="border border-primary/20 p-8 bg-card">
            <h3 className="text-2xl font-bold text-foreground mb-6 font-mono">Anfrageformular</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-muted-foreground mb-2">
                  Name *
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-secondary border-primary/30 text-foreground focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-mono text-muted-foreground mb-2">
                  E-Mail *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-secondary border-primary/30 text-foreground focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-mono text-muted-foreground mb-2">
                  Telefonnummer
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-secondary border-primary/30 text-foreground focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-mono text-muted-foreground mb-2">
                  Nachricht *
                </label>
                <Textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-secondary border-primary/30 text-foreground focus:border-primary resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-mono tracking-wide text-lg py-6"
              >
                Anfrage senden
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="border border-primary/20 p-8 bg-card">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-mono">Kontaktinformationen</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 border border-primary/30 bg-secondary">
                    <Mail className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-mono mb-1">E-Mail</p>
                    <a
                      href="mailto:info@royalqualityservices.de"
                      className="text-primary hover:text-primary/80 font-mono"
                    >
                      info@royalqualityservices.de
                    </a>
                    <br />
                    <a
                      href="mailto:a.pizzo@royalqualityservices.de"
                      className="text-primary hover:text-primary/80 font-mono"
                    >
                      a.pizzo@royalqualityservices.de
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 border border-primary/30 bg-secondary">
                    <Phone className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-mono mb-1">Telefon</p>
                    <a href="tel:+496912345678" className="text-primary hover:text-primary/80 font-mono">
                      +49 (0) 69 123 456 78
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 border border-primary/30 bg-secondary">
                    <MapPin className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-mono mb-1">Standort</p>
                    <p className="text-foreground font-mono">
                      Frankfurt am Main
                      <br />
                      Flughafen Frankfurt
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-primary/20 p-8 bg-card">
              <h3 className="text-xl font-bold text-foreground mb-4 font-mono">Öffnungszeiten</h3>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                Wir sind 24/7 für Sie erreichbar und bieten rund um die Uhr professionelle Dienstleistungen am
                Frankfurter Flughafen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

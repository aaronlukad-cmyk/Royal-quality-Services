import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-primary/20 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Image
              src="/logo.png"
              alt="Royal Quality Services GmbH"
              width={180}
              height={60}
              className="h-12 w-auto mb-4"
            />
            <p className="text-muted-foreground font-mono text-sm leading-relaxed max-w-md">
              Ihr zuverlässiger Partner für exklusive Flughafendienstleistungen in Frankfurt. Qualität, Präzision und
              Perfektion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-bold font-mono mb-4">Schnellzugriff</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#home"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  Startseite
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  Über uns
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  Dienstleistungen
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-foreground font-bold font-mono mb-4">Rechtliches</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/impressum"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link
                  href="/agb"
                  className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm"
                >
                  AGB
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground font-mono text-sm">
              © 2025 Royal Quality Services GmbH. Alle Rechte vorbehalten.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all"
              >
                <Facebook className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all"
              >
                <Instagram className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all"
              >
                <Linkedin className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all"
              >
                <Twitter className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <p className="text-muted-foreground/60 font-mono text-xs text-center mt-4">
            Website erstellt von direkt-web.com
          </p>
        </div>
      </div>
    </footer>
  )
}

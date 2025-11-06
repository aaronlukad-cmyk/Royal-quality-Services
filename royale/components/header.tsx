"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-primary/30 shadow-lg shadow-primary/5"
          : "bg-black/50 backdrop-blur-sm border-b border-primary/10"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo.png"
              alt="Royal Quality Services GmbH"
              width={180}
              height={60}
              className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#home"
              className="text-muted-foreground hover:text-primary transition-all duration-300 font-mono text-sm tracking-wide relative group"
            >
              Startseite
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="#about"
              className="text-muted-foreground hover:text-primary transition-all duration-300 font-mono text-sm tracking-wide relative group"
            >
              Über uns
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="#services"
              className="text-muted-foreground hover:text-primary transition-all duration-300 font-mono text-sm tracking-wide relative group"
            >
              Dienstleistungen
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="#contact"
              className="text-muted-foreground hover:text-primary transition-all duration-300 font-mono text-sm tracking-wide relative group"
            >
              Kontakt
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30">
              Angebot anfragen
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary transition-transform duration-300 hover:scale-110"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary/20 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col gap-4">
              <Link
                href="#home"
                className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm tracking-wide"
                onClick={() => setMobileMenuOpen(false)}
              >
                Startseite
              </Link>
              <Link
                href="#about"
                className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm tracking-wide"
                onClick={() => setMobileMenuOpen(false)}
              >
                Über uns
              </Link>
              <Link
                href="#services"
                className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm tracking-wide"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dienstleistungen
              </Link>
              <Link
                href="#contact"
                className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm tracking-wide"
                onClick={() => setMobileMenuOpen(false)}
              >
                Kontakt
              </Link>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono tracking-wide">
                Angebot anfragen
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { GraduationCap, Menu, X, Award, Users } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }

    const links = document.querySelectorAll('a[href^="/"]')
    links.forEach((link) => {
      link.addEventListener("click", handleRouteChange)
    })

    return () => {
      links.forEach((link) => {
        link.removeEventListener("click", handleRouteChange)
      })
    }
  }, [])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <header className="border-b bg-background/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          {/* Left: Logo + Brand */}
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="relative">
              <GraduationCap className="h-10 w-10 text-primary" />
              <Award className="h-4 w-4 text-accent absolute -top-1 -right-1" />
            </div>
            <div>
              <span className="text-2xl font-bold font-sans text-primary">EduPath India</span>
              <div className="text-xs text-muted font-serif tracking-wide">
                A Unit of Join2Campus
              </div>
            </div>
          </Link>

          {/* Right: Nav links + CTA */}
          <div className="hidden md:flex items-center gap-8">
            {/* Nav Links */}
            <div className="flex items-center gap-6">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Leaders", href: "/team" },
                { label: "Courses", href: "/courses" },
                { label: "Services", href: "/services" },
                { label: "Contact", href: "/contact" },
              ].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={`transition-colors font-medium ${
                    isActive(href)
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-foreground hover:text-primary"
                  }`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Users className="h-4 w-4" />
                <span>5000+ Students</span>
              </div>
              <Button className="bg-primary hover:bg-primary/90 shadow-lg font-medium px-6" asChild>
                <Link href="/contact" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t">
            <div className="flex flex-col gap-4 pt-4">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Courses", href: "/courses" },
                { label: "Services", href: "/services" },
                { label: "Contact", href: "/contact" },
              ].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={`transition-colors font-medium ${
                    isActive(href)
                      ? "text-primary bg-primary/10 px-3 py-2 rounded-md"
                      : "text-foreground hover:text-primary"
                  }`}
                  onClick={() => {
                    setIsMenuOpen(false)
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                >
                  {label}
                </Link>
              ))}

              <Button className="bg-primary hover:bg-primary/90 w-fit shadow-lg font-medium" asChild>
                <Link
                  href="/contact"
                  onClick={() => {
                    setIsMenuOpen(false)
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                >
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

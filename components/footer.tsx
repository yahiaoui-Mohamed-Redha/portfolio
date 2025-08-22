"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { Github, Linkedin, Instagram, Twitter, Facebook } from "lucide-react"
import VisitorCounter from "@/components/visitor-counter"

export default function Footer() {
  const { t } = useLanguage()

  const currentYear = new Date().getFullYear()

  const navItems = [
    { name: t("nav.home"), href: "#home" },
    { name: t("nav.services"), href: "#services" },
    { name: t("nav.portfolio"), href: "#portfolio" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.contact"), href: "#contact" },
  ]

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, url: "https://github.com" },
    { icon: <Facebook className="h-5 w-5" />, url: "https://facebook.com" },
    { icon: <Linkedin className="h-5 w-5" />, url: "https://linkedin.com" },
    { icon: <Instagram className="h-5 w-5" />, url: "https://instagram.com" },
    { icon: <Twitter className="h-5 w-5" />, url: "https://twitter.com" },
  ]

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div>
            <Link href="/" className="text-2xl font-bold text-primary">
              Portfolio
            </Link>
            <p className="mt-4 text-muted-foreground">
              {t("footer.copyright").replace("2024", currentYear.toString())}
            </p>
            <p className="mt-2 text-muted-foreground">{t("footer.madeWith")}</p>
            <div className="mt-4">
              <VisitorCounter />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={`Social link ${index + 1}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

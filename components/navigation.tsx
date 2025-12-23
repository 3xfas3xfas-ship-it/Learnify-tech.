"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "./language-switcher"
import { translations, type Language } from "@/lib/i18n"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [lang, setLang] = useState<Language>("ar")

  const t = translations[lang].nav

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A237E]/95 backdrop-blur-sm border-b border-[#FF6D00]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/599146755-1433804548753025-4657717408092693377-n.jpg"
              alt="Learnify Logo"
              width={60}
              height={60}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-white">Learnify-tech</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-white hover:text-[#FF6D00] transition-colors">
              {t.home}
            </Link>
            <Link href="/services" className="text-white hover:text-[#FF6D00] transition-colors">
              {t.services}
            </Link>
            <Link href="/careers" className="text-white hover:text-[#FF6D00] transition-colors">
              {t.careers}
            </Link>
            <Link href="/about" className="text-white hover:text-[#FF6D00] transition-colors">
              {t.about}
            </Link>
            <Link href="#contact" className="text-white hover:text-[#FF6D00] transition-colors">
              {t.contact}
            </Link>
            <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-white hover:bg-[#FF6D00]/20 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.home}
            </Link>
            <Link
              href="/services"
              className="block px-4 py-2 text-white hover:bg-[#FF6D00]/20 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.services}
            </Link>
            <Link
              href="/careers"
              className="block px-4 py-2 text-white hover:bg-[#FF6D00]/20 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.careers}
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-white hover:bg-[#FF6D00]/20 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.about}
            </Link>
            <Link
              href="#contact"
              className="block px-4 py-2 text-white hover:bg-[#FF6D00]/20 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.contact}
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

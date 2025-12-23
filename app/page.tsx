"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Instagram, GraduationCap, Briefcase, Monitor, TabletSmartphone, Brain, Code } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 0,
      badge: "خدماتنا التقنية",
      title: "تطوير المواقع",
      titleEn: "Développement Web",
      description: "نبني مواقع احترافية متطورة باستخدام أحدث التقنيات",
      descriptionFr: "Création de sites web professionnels avec les dernières technologies",
      button: "اكتشف المزيد",
      icon: Monitor,
      bgColor: "from-cyan-500/20 via-blue-600/30 to-blue-800/20",
      textBg: "HTML CSS JavaScript React Node.js SQL SEO Joomla Unity Mobile Language",
    },
    {
      id: 1,
      badge: "خدماتنا التقنية",
      title: "تطوير التطبيقات",
      titleEn: "Développement Mobile",
      description: "تصميم وتطوير تطبيقات الهاتف والتابلت الحديثة",
      descriptionFr: "Conception et développement d'applications mobiles modernes",
      button: "اكتشف المزيد",
      icon: TabletSmartphone,
      bgColor: "from-purple-500/20 via-indigo-600/30 to-blue-700/20",
      textBg: "iOS Android Flutter React Native Kotlin Swift Mobile Apps",
    },
    {
      id: 2,
      badge: "خدماتنا التقنية",
      title: "الذكاء الاصطناعي",
      titleEn: "Intelligence Artificielle",
      description: "حلول ذكية متقدمة باستخدام تقنيات الذكاء الاصطناعي",
      descriptionFr: "Solutions intelligentes avancées avec les technologies d'IA",
      button: "اكتشف المزيد",
      icon: Brain,
      bgColor: "from-orange-500/20 via-red-600/30 to-pink-700/20",
      textBg: "AI Machine Learning Python TensorFlow PyTorch Neural Networks Deep Learning",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-blue-50">
      <Navigation />

      {/* Hero Carousel Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden min-h-[700px] bg-gradient-to-br from-[#EEF2F6] via-[#F8FAFC] to-[#E3F2FD]">
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-[#FF6D00]/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#1A237E]/10 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Background Tech Keywords */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute text-[200px] font-black text-[#E8E8EA] opacity-30 top-10 left-[-50px] select-none">
            React
          </div>
          <div className="absolute text-[120px] font-black text-[#E8E8EA] opacity-30 top-32 right-10 select-none">
            HTML
          </div>
          <div className="absolute text-[140px] font-black text-[#E8E8EA] opacity-30 bottom-40 left-20 select-none">
            Python
          </div>
          <div className="absolute text-[100px] font-black text-[#E8E8EA] opacity-30 bottom-10 right-32 select-none">
            JavaScript
          </div>
          <div className="absolute text-[90px] font-black text-[#E8E8EA] opacity-30 top-1/2 left-1/4 select-none">
            CSS
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#FF6D00] rounded-full animate-float-particle" />
          <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-[#1A237E] rounded-full animate-float-particle delay-500" />
          <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-[#FF6D00]/60 rounded-full animate-float-particle delay-1000" />
          <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-[#1A237E]/80 rounded-full animate-float-particle delay-700" />
        </div>

        {/* Orange Decorative Dots */}
        <div className="absolute top-32 right-[20%] w-3 h-3 rounded-full bg-[#FF6D00] animate-pulse" />
        <div className="absolute top-48 right-[18%] w-2 h-2 rounded-full bg-[#FF6D00] opacity-60 animate-pulse delay-300" />
        <div className="absolute bottom-64 right-[15%] w-2.5 h-2.5 rounded-full bg-[#FF6D00] opacity-80 animate-pulse delay-500" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[600px]">
            {/* Left Side - Text Content */}
            <div className="text-right order-2 lg:order-1 space-y-6">
              {/* Badge */}
              <div className="inline-block">
                <div className="bg-gradient-to-r from-[#FF6D00] to-[#FF8F00] text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg animate-pulse-slow">
                  {slides[currentSlide].badge}
                </div>
              </div>

              {/* Main Title */}
              <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#1A237E] to-[#3949AB] leading-tight animate-fade-in">
                {slides[currentSlide].title}
              </h1>

              {/* Subtitle */}
              <h2 className="text-3xl md:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#FF6D00] to-[#FF8F00] animate-fade-in delay-200">
                {slides[currentSlide].titleEn}
              </h2>

              {/* Description */}
              <p className="text-xl text-gray-600 leading-relaxed animate-fade-in delay-300">
                {slides[currentSlide].description}
              </p>
              <p className="text-lg text-gray-500 leading-relaxed animate-fade-in delay-400">
                {slides[currentSlide].descriptionFr}
              </p>

              {/* CTA Button */}
              <div className="pt-4 animate-fade-in delay-500">
                <Button className="bg-gradient-to-r from-[#1A237E] to-[#3949AB] hover:from-[#0D1642] hover:to-[#1A237E] text-white px-10 py-7 text-xl rounded-xl shadow-2xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-[#FF6D00]/50">
                  {slides[currentSlide].button}
                  <span className="mr-3">›</span>
                </Button>
              </div>
            </div>

            {/* Right Side - 3D Device Mockups */}
            <div className="relative flex justify-center items-center min-h-[600px] order-1 lg:order-2">
              <div className="relative w-full max-w-2xl h-[550px]">
                {/* Tablet - Orange (Left) */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 z-30 animate-float-3d">
                  <div className="relative w-[280px] h-[380px] transform-gpu transition-transform duration-700 hover:scale-105 hover:rotate-2">
                    {/* Tablet Body */}
                    <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl p-3">
                      {/* Inner Screen */}
                      <div className="w-full h-full rounded-[24px] bg-gradient-to-br from-[#FF6D00] via-[#FF8F00] to-[#FFA726] flex items-center justify-center overflow-hidden relative">
                        <GraduationCap className="w-24 h-24 text-white z-10 drop-shadow-2xl" />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent animate-shimmer" />
                      </div>
                    </div>
                    {/* Camera */}
                    <div className="absolute top-5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gray-700" />
                  </div>
                </div>

                {/* Laptop - Blue Gradient (Center) */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 animate-float-3d-delayed">
                  <div className="relative transform-gpu transition-transform duration-700 hover:scale-105">
                    {/* Screen */}
                    <div className="relative w-[480px] h-[300px]">
                      <div className="absolute inset-0 rounded-t-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl p-3">
                        <div className="w-full h-full rounded-t-xl bg-gradient-to-br from-[#1A237E] via-[#3949AB] to-[#5E35B1] flex items-center justify-center overflow-hidden relative">
                          <Code className="w-28 h-28 text-white z-10 drop-shadow-2xl" />
                          {/* Gradient overlays */}
                          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FF6D00]/20 to-[#FF6D00]/40 animate-gradient-shift" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                          {/* Small decorative dots */}
                          <div className="absolute top-6 left-6 w-2 h-2 rounded-full bg-[#FF6D00] animate-pulse" />
                          <div className="absolute bottom-8 right-8 w-2 h-2 rounded-full bg-[#FF6D00] animate-pulse delay-300" />
                          <div className="absolute bottom-12 left-12 w-1.5 h-1.5 rounded-full bg-[#FF6D00] opacity-60 animate-pulse delay-500" />
                        </div>
                      </div>
                      {/* Camera */}
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gray-700" />
                    </div>
                    {/* Keyboard Base */}
                    <div className="w-[520px] h-3 bg-gradient-to-b from-gray-700 to-gray-800 rounded-b-xl -ml-5 shadow-lg" />
                    <div className="w-[560px] h-2 bg-gray-800 rounded-b-2xl -ml-10 mt-0.5" />
                  </div>
                </div>

                {/* Phone - Dark Blue (Right) */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 z-30 animate-float-3d">
                  <div className="relative w-[200px] h-[400px] transform-gpu transition-transform duration-700 hover:scale-105 hover:-rotate-2">
                    {/* Phone Body */}
                    <div className="absolute inset-0 rounded-[48px] bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl p-2">
                      {/* Inner Screen */}
                      <div className="w-full h-full rounded-[40px] bg-gradient-to-br from-[#0D1642] via-[#1A237E] to-[#3949AB] flex items-center justify-center overflow-hidden relative">
                        <Briefcase className="w-16 h-16 text-white z-10 drop-shadow-2xl" />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-bl from-white/10 to-transparent animate-shimmer" />
                      </div>
                    </div>
                    {/* Notch */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-900 rounded-b-3xl flex items-center justify-center gap-2">
                      <div className="w-12 h-1 bg-gray-800 rounded-full" />
                      <div className="w-2 h-2 rounded-full bg-gray-800" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            {/* Previous Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all duration-300 hover:scale-110 group"
            >
              <span className="text-2xl text-gray-600 group-hover:text-[#1A237E]">‹</span>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-12 bg-gradient-to-r from-[#FF6D00] to-[#FF8F00]"
                      : "w-3 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all duration-300 hover:scale-110 group"
            >
              <span className="text-2xl text-gray-600 group-hover:text-[#1A237E]">›</span>
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-white via-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1A237E] to-[#3949AB] mb-4">
              خدماتنا
            </h2>
            <p className="text-xl text-gray-600">Nos Services</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education Service Card - Orange */}
            <Card className="relative p-10 bg-gradient-to-br from-[#FF6D00] via-[#FF8F00] to-[#FFA726] border-none overflow-hidden group hover:scale-[1.02] transition-all duration-500 shadow-2xl">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.3),transparent_70%)]" />
              </div>

              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/20 rounded-full blur-3xl animate-pulse-slow" />

              <div className="relative z-10">
                {/* Icon Badge */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1A237E] to-[#3949AB] flex items-center justify-center mb-6 shadow-lg transform hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">خدمة التعليم</h3>
                <p className="text-white/90 text-lg mb-6 leading-relaxed">
                  توفر خدمة منصة لجميع المستويات مع حصص مباشرة من مختصين مختارين في مختلف مجالات الإحترافية
                </p>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-lg">لغات البرمجة والتقنيات:</h4>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                        alt="JavaScript"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        JavaScript
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                        alt="Python"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Python
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                        alt="React"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        React
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                        alt="Node.js"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Node.js
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
                        alt="TypeScript"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        TypeScript
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
                        alt="HTML5"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        HTML5
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
                        alt="CSS3"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        CSS3
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
                        alt="Next.js"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto filter invert"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Next.js
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                        alt="MongoDB"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        MongoDB
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
                        alt="PostgreSQL"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        PostgreSQL
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg"
                        alt="Tailwind"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Tailwind
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
                        alt="Flutter"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Flutter
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tech Stack List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
                    <span className="text-white">مستوى المبتدئ</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
                    <span className="text-white">مستوى متوسط</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
                    <span className="text-white">مستوى متقدم</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
                    <span className="text-white">الذكاء الاصطناعي</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
                    <span className="text-white">التصميم الجرافيكي</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-[#1A237E] to-[#3949AB] hover:from-[#0D1642] hover:to-[#1A237E] text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    للتسجيل: تواصل معنا على الواتساب
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-[#FF6D00] py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    استكشف المسارات التعليمية ←
                  </Button>
                </div>

                {/* Contact Info */}
                <div className="mt-6 text-center">
                  <p className="text-white text-lg font-semibold drop-shadow-lg">0674575824</p>
                </div>
              </div>
            </Card>

            {/* Recruitment Service Card - Dark Blue */}
            <Card className="relative p-10 bg-gradient-to-br from-[#0D1642] via-[#1A237E] to-[#3949AB] border-none overflow-hidden group hover:scale-[1.02] transition-all duration-500 shadow-2xl">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,109,0,0.3),transparent_70%)]" />
              </div>

              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#FF6D00]/20 rounded-full blur-3xl animate-pulse-slow" />

              <div className="relative z-10">
                {/* Icon Badge */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF6D00] to-[#FF8F00] flex items-center justify-center mb-6 shadow-lg transform hover:scale-110 transition-transform duration-300">
                  <Briefcase className="w-10 h-10 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">خدمة التوظيف</h3>
                <p className="text-white/90 text-lg mb-6 leading-relaxed">
                  هل أنت متخصص في أحد المجالات التقنية؟ نبحث عن مواهب في:
                </p>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-lg">التخصصات المطلوبة:</h4>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
                        alt="Flutter"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Flutter
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                        alt="React Native"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        React Native
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                        alt="UI/UX"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        UI/UX
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                        alt="Machine Learning"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        ML/AI
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg"
                        alt="Data Science"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Data Science
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"
                        alt="WordPress"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        WordPress
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
                        alt="Vue.js"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Vue.js
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-110 group">
                      <Image
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
                        alt="DevOps"
                        width={48}
                        height={48}
                        className="w-12 h-12 mx-auto"
                      />
                      <p className="text-white text-xs text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        DevOps
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tech Stack List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FF6D00] shadow-lg" />
                    <span className="text-white">App Development</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FF6D00] shadow-lg" />
                    <span className="text-white">Web Development</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FF6D00] shadow-lg" />
                    <span className="text-white">Artificial Intelligence</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FF6D00] shadow-lg" />
                    <span className="text-white">Data Science</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FF6D00] shadow-lg" />
                    <span className="text-white">Graphic Design</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link href="/careers">
                    <Button className="w-full bg-gradient-to-r from-[#FF6D00] to-[#FF8F00] hover:from-[#E65100] hover:to-[#FF6D00] text-white py-6 text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                      اكتشف الفرص المتاحة
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full bg-white/10 backdrop-blur-sm border-2 border-[#FF6D00] text-white hover:bg-[#FF6D00] hover:border-[#FF6D00] py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    تواصل معنا: learnifytech@gmail.com
                  </Button>
                </div>

                {/* Contact Email */}
                <div className="mt-6 text-center">
                  <p className="text-[#FF6D00] text-lg font-semibold drop-shadow-lg">learnifytech@gmail.com</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section - تواصل معنا */}
      <section id="contact" className="py-20 px-4 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A237E] via-[#283593] to-[#1A237E]" />

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(#FF6D00 1px, transparent 1px), linear-gradient(90deg, #FF6D00 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">تواصل معنا</h2>
            <p className="text-white/80 text-xl">نحن هنا للإجابة على استفساراتك</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Email Card */}
            <Card className="p-10 bg-white hover:bg-gradient-to-br hover:from-white hover:to-gray-50 border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-300 group text-center shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-2">
              <div className="flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FF6D00] to-[#FF8F00] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <Mail className="w-10 h-10 text-white" />
                </div>
                <div>
                  <p className="text-[#1A237E] font-bold text-lg mb-3">البريد الإلكتروني</p>
                  <a
                    href="mailto:learnifyytech@gmail.com"
                    className="text-[#FF6D00] font-semibold hover:text-[#FF8F00] transition-colors text-base block"
                  >
                    learnifyytech@gmail.com
                  </a>
                </div>
              </div>
            </Card>

            {/* WhatsApp Card */}
            <Card className="p-10 bg-white hover:bg-gradient-to-br hover:from-white hover:to-gray-50 border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-300 group text-center shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-2">
              <div className="flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FF6D00] to-[#FF8F00] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <Phone className="w-10 h-10 text-white" />
                </div>
                <div>
                  <p className="text-[#1A237E] font-bold text-lg mb-3">واتساب</p>
                  <a
                    href="https://wa.me/213674575824"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FF6D00] font-semibold hover:text-[#FF8F00] transition-colors text-xl block"
                  >
                    0674575824
                  </a>
                </div>
              </div>
            </Card>

            {/* Instagram Card */}
            <Card className="p-10 bg-white hover:bg-gradient-to-br hover:from-white hover:to-gray-50 border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-300 group text-center shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-2">
              <div className="flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FF6D00] to-[#FF8F00] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <Instagram className="w-10 h-10 text-white" />
                </div>
                <div>
                  <p className="text-[#1A237E] font-bold text-lg mb-3">إنستغرام</p>
                  <a
                    href="https://instagram.com/learnifytech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FF6D00] font-semibold hover:text-[#FF8F00] transition-colors text-base block"
                  >
                    @learnifytech
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2022%20%D8%AF%D9%8A%D8%B3%D9%85%D8%A8%D8%B1%202025%D8%8C%2006_01_31%20%D9%85-LjqAogVmWno1v2BzPDL1Tq9mAg2Wd2.png"
            alt="Learnify Logo"
            width={50}
            height={50}
            className="opacity-80"
          />
          <p className="text-white/60">جميع الحقوق محفوظة © Learnify.tech 2025</p>
        </div>
      </footer>
    </div>
  )
}

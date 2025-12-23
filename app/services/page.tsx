"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Smartphone, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function ServicesPage() {
  const tracks = [
    {
      title: "Web Development",
      title_ar: "تطوير الويب",
      technologies: [
        { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
        { name: "Vue", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
        {
          name: "Angular",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
        },
        {
          name: "TypeScript",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        },
        { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      ],
      gradient: "from-blue-500/20 via-cyan-500/20 to-blue-500/20",
    },
    {
      title: "App Development",
      title_ar: "تطوير التطبيقات",
      technologies: [
        { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
        { name: "Swift", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" },
        { name: "Kotlin", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
        { name: "iOS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" },
        { name: "Android", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
      ],
      gradient: "from-purple-500/20 via-pink-500/20 to-purple-500/20",
    },
    {
      title: "Artificial Intelligence",
      title_ar: "الذكاء الاصطناعي",
      technologies: [
        {
          name: "TensorFlow",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        },
        { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
        { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "OpenCV", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
      ],
      gradient: "from-green-500/20 via-emerald-500/20 to-green-500/20",
    },
    {
      title: "Data Science",
      title_ar: "علوم البيانات",
      technologies: [
        { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Pandas", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
        { name: "NumPy", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
        { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
        { name: "R", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg" },
      ],
      gradient: "from-yellow-500/20 via-orange-500/20 to-yellow-500/20",
    },
    {
      title: "Machine Learning",
      title_ar: "التعلم الآلي",
      technologies: [
        { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        {
          name: "TensorFlow",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        },
        { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
        { name: "Keras", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg" },
      ],
      gradient: "from-red-500/20 via-rose-500/20 to-red-500/20",
    },
    {
      title: "Graphic Design",
      title_ar: "التصميم الجرافيكي",
      technologies: [
        { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
        { name: "Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
        {
          name: "Illustrator",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
        },
        { name: "XD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg" },
      ],
      gradient: "from-indigo-500/20 via-violet-500/20 to-indigo-500/20",
    },
  ]

  const levels = [
    {
      name: "Foundation",
      name_ar: "الأساسيات",
      description: "ابدأ من الصفر مع المفاهيم الأساسية",
      duration: "2-3 أشهر",
    },
    {
      name: "Core",
      name_ar: "الجوهر",
      description: "تعمق في المهارات الأساسية والمشاريع العملية",
      duration: "3-4 أشهر",
    },
    {
      name: "Professional",
      name_ar: "الاحتراف",
      description: "أتقن المهارات المتقدمة وابنِ مشاريع احترافية",
      duration: "4-6 أشهر",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A237E]/5 via-[#FF6D00]/5 to-transparent animate-gradient-shift pointer-events-none" />

      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-72 h-72 bg-[#FF6D00]/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#1A237E]/10 rounded-full blur-3xl animate-float-delayed" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-gradient-to-r from-[#FF6D00] to-[#FF8534] text-white text-lg px-6 py-2 animate-pulse shadow-lg">
            Learnify Track™
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-[#1A237E] mb-6 animate-fade-in-up text-balance">
            مساراتنا التعليمية
          </h1>
          <p className="text-xl md:text-2xl text-[#FF6D00] mb-8 animate-fade-in-up animation-delay-200 text-pretty">
            From Beginner to Professional
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto animate-fade-in-up animation-delay-400 leading-relaxed">
            جميع المسارات تحت هوية واحدة: Learnify Track™
          </p>
        </div>
      </section>

      {/* Learning Levels */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1A237E]/5 to-[#FF6D00]/5 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A237E] text-center mb-12">مستويات التعلم</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {levels.map((level, index) => (
              <Card
                key={index}
                className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-500 group relative overflow-hidden hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6D00]/5 to-[#1A237E]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 right-0 text-8xl font-bold text-[#FF6D00]/5 select-none">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-[#1A237E] mb-2 relative z-10">{level.name}</h3>
                <p className="text-[#FF6D00] font-semibold mb-4 relative z-10">{level.name_ar}</p>
                <p className="text-gray-700 mb-4 leading-relaxed relative z-10">{level.description}</p>
                <p className="text-gray-600 text-sm relative z-10">المدة: {level.duration}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks Section with 3D Effect */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A237E] text-center mb-16">مسارات Learnify Track™</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tracks.map((track, index) => (
              <Card
                key={index}
                className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] hover:scale-105 transition-all duration-500 group perspective-1000 relative overflow-hidden hover:shadow-2xl animate-3d-card"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${track.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-[#1A237E] mb-2">{track.title}</h3>
                  <p className="text-[#FF6D00] font-semibold mb-6">{track.title_ar}</p>

                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {track.technologies.map((tech, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center gap-2 p-3 bg-white/80 rounded-xl hover:bg-white transition-all duration-300 hover:scale-110 hover:shadow-lg border border-gray-200"
                        title={tech.name}
                      >
                        <Image
                          src={tech.logo || "/placeholder.svg"}
                          alt={tech.name}
                          width={32}
                          height={32}
                          className="w-8 h-8 object-contain"
                        />
                        <span className="text-xs text-gray-700 font-medium text-center">{tech.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-[#FF6D00] group-hover:text-[#1A237E] transition-colors font-semibold">
                    <span>استكشف المسار</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-shimmer" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#FF6D00] to-[#FF8534] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">ابدأ رحلتك التعليمية اليوم</h2>
          <p className="text-white/90 text-lg mb-8 leading-relaxed text-pretty">
            تواصل معنا على واتساب لمعرفة المزيد عن المسارات التعليمية والتسجيل
          </p>
          <a
            href="https://wa.me/213674575824"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-[#FF6D00] hover:bg-white/90 px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <Smartphone className="w-6 h-6" />
            تواصل معنا الآن
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-gray-600 border-t border-gray-200 relative z-10">
        <p>© 2025 Learnify-tech. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  )
}

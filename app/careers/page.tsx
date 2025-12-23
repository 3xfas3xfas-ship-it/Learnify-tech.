"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Mail, Send } from "lucide-react"
import Image from "next/image"

export default function CareersPage() {
  const positions = [
    {
      title: "مطور ويب",
      title_en: "Web Developer",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      description: "نبحث عن مطور ويب محترف يجيد تقنيات الواجهات الأمامية الحديثة",
      logos: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      ],
    },
    {
      title: "مطور تطبيقات",
      title_en: "App Developer",
      skills: ["React Native", "Flutter", "iOS", "Android"],
      description: "انضم لفريق تطوير التطبيقات المحمولة عبر المنصات المختلفة",
      logos: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
      ],
    },
    {
      title: "مهندس ذكاء اصطناعي",
      title_en: "AI Engineer",
      skills: ["Python", "TensorFlow", "PyTorch", "Machine Learning"],
      description: "ساهم في بناء حلول الذكاء الاصطناعي المبتكرة",
      logos: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
      ],
    },
    {
      title: "مختص علوم البيانات",
      title_en: "Data Scientist",
      skills: ["Python", "R", "SQL", "Data Analysis"],
      description: "حلل البيانات واستخرج الرؤى القيمة لتطوير المنصة",
      logos: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      ],
    },
    {
      title: "مهندس تعلم آلي",
      title_en: "ML Engineer",
      skills: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision"],
      description: "طور نماذج التعلم الآلي المتقدمة لتحسين تجربة التعلم",
      logos: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
      ],
    },
    {
      title: "مصمم جرافيك",
      title_en: "Graphic Designer",
      skills: ["Figma", "Adobe Creative Suite", "UI/UX", "Branding"],
      description: "صمم واجهات مستخدم جذابة وتجارب مرئية استثنائية",
      logos: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
      ],
    },
  ]

  const benefits = [
    "بيئة عمل مرنة وإبداعية",
    "دخل إضافي جيد",
    "فرص التعلم المستمر",
    "العمل مع فريق محترف",
    "بناء بورتفوليو قوي",
    "شهادات خبرة معتمدة",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A237E]/5 via-[#FF6D00]/5 to-transparent animate-gradient-shift pointer-events-none" />

      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF6D00]/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#1A237E]/10 rounded-full blur-3xl animate-float-delayed" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-[#1A237E] mb-6 animate-fade-in-up text-balance">
            انضم إلى فريقنا
          </h1>
          <p className="text-xl md:text-2xl text-[#FF6D00] mb-8 animate-fade-in-up animation-delay-200 text-pretty">
            نبحث عن المبدعين والمتميزين في مجال التقنية
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto animate-fade-in-up animation-delay-400 leading-relaxed">
            في Learnify-tech، نؤمن بأن الكفاءة هي العملة الحقيقية. نوفر بيئة خصبة للعمل والإنتاج مع ضمان دخل إضافي مجزٍ.
          </p>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A237E] text-center mb-16">الوظائف المتاحة</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {positions.map((position, index) => (
              <Card
                key={index}
                className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-500 group hover:scale-105 hover:shadow-2xl animate-3d-card relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6D00]/5 to-[#1A237E]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex gap-3 mb-6">
                    {position.logos.map((logo, i) => (
                      <div
                        key={i}
                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6D00]/10 to-[#1A237E]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 p-2"
                      >
                        <Image
                          src={logo || "/placeholder.svg"}
                          alt=""
                          width={32}
                          height={32}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-[#1A237E] mb-1">{position.title}</h3>
                  <p className="text-[#FF6D00] font-semibold mb-4 text-sm">{position.title_en}</p>
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm">{position.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {position.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gradient-to-r from-[#FF6D00]/20 to-[#FF6D00]/10 text-[#FF6D00] rounded-full text-xs font-semibold border border-[#FF6D00]/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <Button className="w-full bg-gradient-to-r from-[#FF6D00] to-[#FF8534] hover:from-[#FF8534] hover:to-[#FF6D00] text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    قدّم الآن
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1A237E]/5 to-[#FF6D00]/5 backdrop-blur-sm relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A237E] text-center mb-16">لماذا تنضم إلينا؟</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-sm rounded-xl hover:bg-white transition-all duration-300 border border-[#FF6D00]/20 hover:border-[#FF6D00] hover:scale-105 hover:shadow-xl"
              >
                <CheckCircle className="w-8 h-8 text-[#FF6D00] flex-shrink-0" />
                <span className="text-[#1A237E] text-lg font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-[#FF6D00] to-[#FF8534] border-0 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />

            <div className="text-center mb-8 relative z-10">
              <Send className="w-16 h-16 text-white mx-auto mb-4 animate-float" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">كيف تقدم طلبك؟</h2>
              <p className="text-white/90 text-lg leading-relaxed">
                أرسل سيرتك الذاتية وبورتفوليو أعمالك إلى بريدنا الإلكتروني مع ذكر الوظيفة المطلوبة في عنوان الرسالة
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 relative z-10">
              <a href="mailto:learnifyytech@gmail.com?subject=Job Application" className="w-full">
                <Button className="w-full bg-white text-[#FF6D00] hover:bg-white/90 text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-bold">
                  <Mail className="w-5 h-5 ml-2" />
                  أرسل طلبك الآن
                </Button>
              </a>
              <p className="text-white/80 text-center font-medium">learnifyytech@gmail.com</p>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-gray-600 border-t border-gray-200 relative z-10">
        <p>© 2025 Learnify-tech. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  )
}

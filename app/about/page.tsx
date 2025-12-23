"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Lightbulb, Target, Users, Rocket, Heart, Award } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "رؤيتنا",
      description: "أن نكون المنصة الرائدة في المحتوى التعليمي التقني العربي",
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Heart,
      title: "شغفنا",
      description: "نؤمن بقوة التعلم الذاتي وبناء مجتمع تقني قوي",
      gradient: "from-red-500/20 to-pink-500/20",
    },
    {
      icon: Award,
      title: "التميز",
      description: "معايير عالمية في كل ما نقدمه من محتوى وخدمات",
      gradient: "from-yellow-500/20 to-orange-500/20",
    },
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
          <h1 className="text-5xl md:text-7xl font-bold text-[#1A237E] mb-6 animate-fade-in-up text-balance">من نحن</h1>
          <p className="text-xl md:text-2xl text-[#FF6D00] mb-8 animate-fade-in-up animation-delay-200 text-pretty">
            Learnify-tech: منصة الابتكار والتعلم الرقمي
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-500 relative overflow-hidden hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6D00]/5 to-[#1A237E]/5 opacity-50" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF6D00] to-[#FF8534] flex items-center justify-center shadow-lg animate-float">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A237E]">نحن Learnify-tech</h2>
              </div>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  نحن وجهة تعليمية رائدة تهدف إلى إعادة صياغة مفهوم التعلّم الذاتي في مجال الإعلام الآلي. في{" "}
                  <span className="text-[#FF6D00] font-bold">Learnify-Tech</span>، لا نكتفي بتقديم المعلومات، بل نصمم
                  تجربة تعليمية متكاملة تعالج فجوة المحتوى العربي التقني.
                </p>
                <p>
                  نحن نؤمن بأن <span className="text-[#FF6D00] font-bold">الكفاءة هي العملة الحقيقية</span>؛ لذا نفتح
                  أبوابنا للمبدعين والطلاب المتميزين ليكونوا جزءاً من فريقنا، موفرين لهم بيئة خصبة للعمل والإنتاج والحصول
                  على دخل إضافي، مع ضمان تقديم مخرجات تعليمية ذات معايير عالمية لطلابنا.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#FF6D00]/10 to-[#1A237E]/10 backdrop-blur-sm relative z-10">
        <div className="max-w-5xl mx-auto">
          <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm border-2 border-[#FF6D00] hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF6D00]/5 to-transparent animate-shimmer" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-[#FF6D00] flex items-center justify-center shadow-lg animate-float-delayed">
                  <Rocket className="w-8 h-8 text-[#FF6D00]" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1A237E]">قصة Learnify</h2>
              </div>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  انطلقت رحلة <span className="text-[#FF6D00] font-bold">Learnify-Tech</span> من تجربة شخصية لمؤسسَيها؛
                  طالبان يملكان شغفاً لا حدود له بعالم البرمجة والإعلام الآلي، لكنهما واجها جداراً من التحديات:
                </p>
                <ul className="list-disc list-inside space-y-3 pr-4 bg-gradient-to-r from-[#FF6D00]/5 to-transparent p-6 rounded-xl">
                  <li>تشتت المسارات التعليمية</li>
                  <li>ندرة المحتوى العربي الجزائري الذي يشفي غليل الباحث عن الاحتراف</li>
                  <li>الصعوبة البالغة في إيجاد فرص عمل مرنة تليق بطلاب جامعيين يمتلكون الكفاءة</li>
                </ul>
                <p className="text-[#FF6D00] font-bold text-xl bg-gradient-to-r from-[#FF6D00]/10 to-transparent p-4 rounded-xl border-r-4 border-[#FF6D00]">
                  لم نجد الطريق الذي نبحث عنه، فقررنا أن نبنيه بأنفسنا ولأجلكم.
                </p>
                <p>
                  لقد أسسنا <span className="text-[#FF6D00] font-bold">Learnify-Tech</span> لتكون المكان الذي يتمنى كل
                  طالب تقني أن يجد فيه ضالته؛ مسارات تعلم واضحة المعالم، محتوى لغوي عربي جزائري قوي، وبيئة عمل تحتضن
                  المبدعين وتمنحهم الفرصة لتحويل مهاراتهم إلى واقع مادي ملموس.
                </p>
                <p className="text-[#1A237E] font-bold text-xl border-t-2 border-[#FF6D00]/30 pt-6 bg-gradient-to-r from-[#1A237E]/5 to-transparent p-4 rounded-xl">
                  نحن لا نقدم مجرد دورات، نحن نبني المجتمع الذي تمنينا يوماً أن نكون جزءاً منه.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A237E] text-center mb-16">قيمنا الأساسية</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#FF6D00]/20 hover:border-[#FF6D00] transition-all duration-500 group text-center hover:scale-105 hover:shadow-2xl relative overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF6D00] to-[#FF8534] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1A237E] mb-4">{value.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{value.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#FF6D00] to-[#FF8534] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Users className="w-20 h-20 text-white mx-auto mb-6 animate-float" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">فريق من المبدعين</h2>
          <p className="text-white/90 text-lg leading-relaxed max-w-3xl mx-auto text-pretty">
            فريقنا مكون من مختصين ومبدعين في مجالات متعددة: تطوير الويب والتطبيقات، الذكاء الاصطناعي، علوم البيانات،
            التعلم الآلي، والتصميم الجرافيكي. نختار كل عضو في الفريق بعناية فائقة لضمان تقديم أفضل تجربة تعليمية.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-gray-600 border-t border-gray-200 relative z-10">
        <p>© 2025 Learnify-tech. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  )
}

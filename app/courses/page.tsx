import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Heart, Scale, Briefcase, Stethoscope, Leaf, Users, Award } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function CoursesPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">
              Courses We <span className="text-yellow-300">Support</span>
            </h1>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Comprehensive admission support across all major fields of study in India's top colleges and universities.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Engineering",
                desc: "All branches including Computer Science, Mechanical, Civil, Electrical, and more",
                color: "text-blue-600",
                details: ["B.Tech/B.E.", "M.Tech/M.E.", "Diploma courses", "Integrated programs"],
              },
              {
                icon: Stethoscope,
                title: "Medical",
                desc: "MBBS, BDS, BAMS, BHMS, and allied health sciences",
                color: "text-red-600",
                details: ["MBBS", "BDS", "BAMS", "BHMS", "B.Sc Nursing", "Pharmacy"],
              },
              {
                icon: Scale,
                title: "Law",
                desc: "LLB, BA LLB, BBA LLB from top law schools across India",
                color: "text-purple-600",
                details: ["LLB (3 years)", "BA LLB (5 years)", "BBA LLB (5 years)", "LLM"],
              },
              {
                icon: Briefcase,
                title: "Management",
                desc: "MBA, BBA, PGDM from premier business schools",
                color: "text-green-600",
                details: ["MBA", "BBA", "PGDM", "Executive MBA", "Specialized programs"],
              },
              {
                icon: Heart,
                title: "Nursing",
                desc: "BSc Nursing, GNM, and specialized nursing programs",
                color: "text-pink-600",
                details: ["B.Sc Nursing", "GNM", "Post Basic B.Sc", "M.Sc Nursing"],
              },
              {
                icon: Users,
                title: "Physiotherapy",
                desc: "BPT, MPT, and rehabilitation sciences",
                color: "text-orange-600",
                details: ["BPT", "MPT", "Diploma in Physiotherapy", "Specialized courses"],
              },
              {
                icon: Leaf,
                title: "Ayurveda",
                desc: "BAMS, MD Ayurveda, and traditional medicine",
                color: "text-emerald-600",
                details: ["BAMS", "MD Ayurveda", "MS Ayurveda", "Diploma courses"],
              },
              {
                icon: Award,
                title: "Other Courses",
                desc: "Pharmacy, Agriculture, Arts, Science, and more",
                color: "text-indigo-600",
                details: ["B.Pharma", "Agriculture", "Arts & Science", "Architecture", "Design"],
              },
            ].map((course, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-white border shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <course.icon className={`h-8 w-8 ${course.color}`} />
                    <CardTitle className="font-heading text-gray-900">{course.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4 text-gray-700">{course.desc}</CardDescription>
                  <div className="space-y-1">
                    <p className="font-semibold text-sm text-gray-900">Programs Available:</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {course.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-primary rounded-full"></div>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Entrance Exams */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Entrance Exams We Cover</h2>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              Preparation and guidance for all major competitive exams across different fields
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: "Engineering", exams: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "SRMJEEE"] },
              { category: "Medical", exams: ["NEET UG", "NEET PG", "AIIMS", "JIPMER", "State PMTs"] },
              { category: "Management", exams: ["CAT", "XAT", "SNAP", "NMAT", "MAT"] },
              { category: "Law", exams: ["CLAT", "AILET", "LSAT", "DU LLB", "BHU UET"] },
            ].map((exam, index) => (
              <Card key={index} className="text-center bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="font-heading text-lg">{exam.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-white/90">
                    {exam.exams.map((examName, idx) => (
                      <li key={idx}>{examName}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4 text-gray-900">Our Admission Process</h2>
            <p className="text-xl max-w-2xl mx-auto text-gray-700">
              A streamlined 4-step process to secure your admission in top colleges
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Initial Consultation",
                desc: "Free career counseling and course selection based on your interests and academic background",
                icon: "💬",
              },
              {
                step: "02",
                title: "Document Preparation",
                desc: "Complete assistance in preparing and organizing all required documents and certificates",
                icon: "📋",
              },
              {
                step: "03",
                title: "Application Submission",
                desc: "Expert guidance in filling applications and meeting all deadlines for your chosen colleges",
                icon: "📝",
              },
              {
                step: "04",
                title: "Admission Confirmation",
                desc: "Support through counseling rounds, seat allocation, and final admission confirmation",
                icon: "🎓",
              },
            ].map((process, index) => (
              <Card
                key={index}
                className="text-center bg-white shadow-lg border hover:shadow-xl transition-shadow relative"
              >
                <CardHeader className="pb-4">
                  <div className="text-4xl mb-3">{process.icon}</div>
                  <div className="absolute top-4 right-4 bg-primary text-white text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center">
                    {process.step}
                  </div>
                  <CardTitle className="font-heading text-lg text-gray-900">{process.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-700">{process.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Globe, Award } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">
              About <span className="text-yellow-300">EduPath India</span>
            </h1>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Your trusted partner in navigating India's complex higher education landscape with expert guidance and
              proven success.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-heading text-gray-900 mb-6">Why Choose EduPath India?</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-gray-900">Expert Counselors</h3>
                    <p className="text-gray-700">
                      Our team of experienced education counselors provides personalized guidance.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-gray-900">Pan-India Network</h3>
                    <p className="text-gray-700">
                      Partnerships with colleges and universities across all states of India.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Award className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-gray-900">Proven Track Record</h3>
                    <p className="text-gray-700">98% success rate with thousands of successful admissions.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl text-white shadow-lg">
              <div className="text-center">
                <h3 className="text-2xl font-bold font-heading mb-4">Ready to Start Your Journey?</h3>
                <p className="mb-6 opacity-90">
                  Get personalized guidance from our expert counselors and take the first step towards your dream
                  education.
                </p>
                <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold">
                  Schedule Free Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Our Mission</h2>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              To democratize access to quality higher education in India by providing comprehensive admission support to
              students from all backgrounds, helping them achieve their academic and career aspirations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="font-heading">Accessibility</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-white/90">
                  Making quality education accessible to students regardless of their geographical or economic
                  background.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="font-heading">Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-white/90">
                  Maintaining the highest standards in counseling and admission support services.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="font-heading">Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-white/90">
                  Continuously improving our processes and adopting new technologies to serve students better.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-gray-900 mb-4">How We Help You Succeed</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Our proven 4-step process ensures you get into the right college for your career goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Assessment",
                description:
                  "We evaluate your academic background, interests, and career goals to understand your needs.",
              },
              {
                step: "02",
                title: "Planning",
                description: "Create a personalized roadmap with college options, entrance exams, and timelines.",
              },
              {
                step: "03",
                title: "Application",
                description: "Complete support with applications, documentation, and submission processes.",
              },
              {
                step: "04",
                title: "Success",
                description: "Follow-up support until admission confirmation and beyond for a smooth transition.",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold font-heading mb-3 text-gray-900">{process.title}</h3>
                <p className="text-gray-700">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

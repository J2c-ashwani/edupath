import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, FileText, BookOpen, Plane, Home, DollarSign, Users, Award } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">
              Our <span className="text-yellow-300">Services</span>
            </h1>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              End-to-end support for your educational journey in India with comprehensive services tailored to your
              needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "Admission Counseling",
                description:
                  "Personalized guidance to choose the right course and college based on your interests and career goals.",
                features: ["One-on-one counseling", "Career assessment", "College selection", "Course guidance"],
              },
              {
                icon: FileText,
                title: "Application Support",
                description: "Complete assistance with application forms, documentation, and submission processes.",
                features: ["Form filling", "Document preparation", "Application tracking", "Deadline management"],
              },
              {
                icon: BookOpen,
                title: "Entrance Exam Prep",
                description: "Coaching and preparation for JEE, NEET, CLAT, CAT, and other competitive exams.",
                features: ["Study materials", "Mock tests", "Performance analysis", "Expert guidance"],
              },
              {
                icon: Plane,
                title: "Visa Assistance",
                description:
                  "Complete support for international students with student visa applications and documentation.",
                features: ["Visa application", "Document verification", "Interview preparation", "Travel guidance"],
              },
              {
                icon: Home,
                title: "Accommodation Help",
                description: "Assistance in finding suitable hostels, PG accommodations, and housing near colleges.",
                features: ["Hostel booking", "PG arrangements", "Safety verification", "Cost comparison"],
              },
              {
                icon: DollarSign,
                title: "Scholarship Guidance",
                description: "Information and application support for various scholarships and financial aid programs.",
                features: ["Scholarship search", "Eligibility check", "Application support", "Financial planning"],
              },
            ].map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-white border shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-heading text-xl text-gray-900">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4 text-gray-700">{service.description}</CardDescription>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Our Service Process</h2>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              A systematic approach to ensure your success in getting admission to your dream college
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                step: "01",
                title: "Initial Consultation",
                description: "Free consultation to understand your goals and requirements",
              },
              {
                icon: FileText,
                step: "02",
                title: "Documentation",
                description: "Gather and prepare all necessary documents and certificates",
              },
              {
                icon: BookOpen,
                step: "03",
                title: "Preparation",
                description: "Entrance exam preparation and application form completion",
              },
              {
                icon: Award,
                step: "04",
                title: "Admission",
                description: "Follow-up until admission confirmation and enrollment",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <process.icon className="h-8 w-8 text-white" />
                </div>
                <div className="bg-yellow-400 text-gray-900 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold font-heading mb-3">{process.title}</h3>
                <p className="text-white/90 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-gray-900 mb-4">Service Packages</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Choose the package that best fits your needs and budget
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Basic",
                price: "₹15,000",
                description: "Essential guidance for college admission",
                features: ["Admission counseling", "College selection", "Application support", "Basic documentation"],
              },
              {
                name: "Premium",
                price: "₹25,000",
                description: "Comprehensive support with exam preparation",
                features: [
                  "Everything in Basic",
                  "Entrance exam prep",
                  "Mock tests",
                  "Scholarship guidance",
                  "Accommodation help",
                ],
                popular: true,
              },
              {
                name: "Elite",
                price: "₹40,000",
                description: "Complete end-to-end premium service",
                features: [
                  "Everything in Premium",
                  "Visa assistance",
                  "Personal mentor",
                  "Priority support",
                  "Post-admission support",
                ],
              },
            ].map((pkg, index) => (
              <Card
                key={index}
                className={`text-center relative bg-white ${pkg.popular ? "border-primary shadow-lg" : "shadow-sm border"}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-heading text-2xl text-gray-900">{pkg.name}</CardTitle>
                  <div className="text-3xl font-bold text-primary">{pkg.price}</div>
                  <CardDescription className="text-gray-700">{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-gray-700 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${pkg.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                    variant={pkg.popular ? "default" : "outline"}
                  >
                    Choose Plan
                  </Button>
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

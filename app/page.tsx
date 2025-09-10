import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import {
  Award,
  Users,
  Globe,
  Star,
  CheckCircle,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Shield,
  Clock,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-center gap-4 mb-8">
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                <Award className="h-3 w-3 mr-1" />
                ISO Certified
              </Badge>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                <Users className="h-3 w-3 mr-1" />
                5000+ Success Stories
              </Badge>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                <Globe className="h-3 w-3 mr-1" />
                Pan-India Network
              </Badge>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold font-sans text-foreground mb-8 leading-tight">
              Your Gateway to
              <span className="text-primary block mt-2">Indian Higher Education</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted mb-12 leading-relaxed max-w-4xl mx-auto font-serif">
              Premier educational consultancy providing comprehensive admission support for Indian and international
              students seeking excellence in India's top-tier institutions across all major disciplines.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-10 py-4 shadow-xl font-medium"
                asChild
              >
                <Link href="/contact">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Book Free Consultation
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-4 bg-transparent border-2 hover:bg-card font-medium"
                asChild
              >
                <Link href="/courses">
                  <GraduationCap className="h-5 w-5 mr-2" />
                  Explore Programs
                </Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex justify-center items-center gap-8 text-sm text-muted">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-sans text-foreground mb-4">Trusted by Thousands</h2>
            <p className="text-lg text-muted font-serif">Our track record speaks for itself</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 bg-background rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl font-bold text-primary mb-3 font-sans">5000+</div>
              <div className="text-muted font-serif">Students Placed</div>
              <div className="text-xs text-accent mt-1">Across all programs</div>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl font-bold text-primary mb-3 font-sans">500+</div>
              <div className="text-muted font-serif">Partner Colleges</div>
              <div className="text-xs text-accent mt-1">Top-tier institutions</div>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl font-bold text-primary mb-3 font-sans">50+</div>
              <div className="text-muted font-serif">Cities Covered</div>
              <div className="text-xs text-accent mt-1">Pan-India presence</div>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl font-bold text-primary mb-3 font-sans">98%</div>
              <div className="text-muted font-serif">Success Rate</div>
              <div className="text-xs text-accent mt-1">Admission guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Courses Overview */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-sans text-foreground mb-6">Premium Programs</h2>
          <p className="text-xl text-muted mb-16 max-w-3xl mx-auto font-serif leading-relaxed">
            Discover India's most prestigious programs across premier institutions with our expert guidance and
            comprehensive support
          </p>
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <Link
              href="/courses"
              className="group p-8 bg-card rounded-2xl hover:shadow-xl transition-all duration-300 border hover:border-primary/20"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary/20 transition-colors">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-3 font-sans">Engineering</h3>
              <p className="text-muted text-sm mb-4 font-serif">IITs, NITs, and top private institutions</p>
              <div className="flex items-center justify-center text-accent text-sm font-medium">
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            <Link
              href="/courses"
              className="group p-8 bg-card rounded-2xl hover:shadow-xl transition-all duration-300 border hover:border-primary/20"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-accent/20 transition-colors">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-bold text-xl mb-3 font-sans">Medical</h3>
              <p className="text-muted text-sm mb-4 font-serif">AIIMS, JIPMER, top medical colleges</p>
              <div className="flex items-center justify-center text-accent text-sm font-medium">
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            <Link
              href="/courses"
              className="group p-8 bg-card rounded-2xl hover:shadow-xl transition-all duration-300 border hover:border-primary/20"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-secondary/20 transition-colors">
                <BookOpen className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-bold text-xl mb-3 font-sans">Management</h3>
              <p className="text-muted text-sm mb-4 font-serif">IIMs, ISB, premier B-schools</p>
              <div className="flex items-center justify-center text-accent text-sm font-medium">
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            <Link
              href="/courses"
              className="group p-8 bg-card rounded-2xl hover:shadow-xl transition-all duration-300 border hover:border-primary/20"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary/20 transition-colors">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-3 font-sans">Law</h3>
              <p className="text-muted text-sm mb-4 font-serif">NLUs, top law schools nationwide</p>
              <div className="flex items-center justify-center text-accent text-sm font-medium">
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent border-2 hover:bg-card font-medium px-8"
            asChild
          >
            <Link href="/courses">
              View All Programs
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-br from-card/50 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-sans text-foreground mb-6">Why Choose EduPath India</h2>
            <p className="text-xl text-muted max-w-3xl mx-auto font-serif">
              Experience the difference of working with India's most trusted educational consultancy
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-sans">Guaranteed Results</h3>
              <p className="text-muted font-serif">
                98% success rate with money-back guarantee for our premium services
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-sans">Expert Counselors</h3>
              <p className="text-muted font-serif">Certified education consultants with 10+ years of experience</p>
            </div>
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Globe className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-4 font-sans">Global Network</h3>
              <p className="text-muted font-serif">Partnerships with 500+ institutions across India and abroad</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-sans text-foreground mb-8">
              Ready to Transform Your Future?
            </h2>
            <p className="text-xl md:text-2xl text-muted mb-12 font-serif leading-relaxed">
              Join thousands of successful students who trusted EduPath India for their educational journey. Get
              personalized guidance from our expert counselors today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-lg px-10 py-4 shadow-xl font-medium"
                asChild
              >
                <Link href="/contact">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Schedule Free Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

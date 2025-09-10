import { GraduationCap, Award, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <GraduationCap className="h-8 w-8" />
                <Award className="h-4 w-4 absolute -top-1 -right-1" />
              </div>
              <div>
                <span className="text-2xl font-bold font-sans">EduPath India</span>
                <div className="text-xs text-primary-foreground/70 font-serif">Premier Educational Consultancy</div>
              </div>
            </div>
            <p className="text-primary-foreground/80 font-serif leading-relaxed mb-4">
              Your trusted partner for premium higher education opportunities across India's most prestigious
              institutions.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Award className="h-4 w-4 text-accent" />
              <span className="text-primary-foreground/70">ISO Certified • 5000+ Success Stories</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 font-sans text-lg">Quick Links</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>
                <Link href="/" className="hover:text-primary-foreground transition-colors font-medium">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-foreground transition-colors font-medium">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-primary-foreground transition-colors font-medium">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-foreground transition-colors font-medium">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-foreground transition-colors font-medium">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 font-sans text-lg">Premium Programs</h4>
            <ul className="space-y-3 text-primary-foreground/80 font-serif">
              <li>Engineering (IITs, NITs)</li>
              <li>Medical (AIIMS, JIPMER)</li>
              <li>Law (NLUs)</li>
              <li>Management (IIMs, ISB)</li>
              <li>Nursing & Allied Health</li>
              <li>Ayurveda & Traditional Medicine</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 font-sans text-lg">Get In Touch</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span>info@edupathIndia.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent" />
                <span>Pan-India Network</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-primary-foreground/10 rounded-lg">
              <p className="text-sm font-medium mb-2">24/7 Support Available</p>
              <p className="text-xs text-primary-foreground/70">Emergency admission assistance</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-primary-foreground/60 font-serif">
              &copy; 2024 EduPath India. All rights reserved. | Trusted by 5000+ students nationwide
            </p>
            <div className="flex gap-8 text-primary-foreground/60 text-sm font-medium">
              <Link href="/privacy-policy" className="hover:text-primary-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-conditions" className="hover:text-primary-foreground transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/refund-cancellation" className="hover:text-primary-foreground transition-colors">
                Refund & Cancellation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

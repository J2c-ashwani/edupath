import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock, Users } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">
              Contact <span className="text-gray-900">Us</span>
            </h1>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Get in touch with our expert counselors for personalized guidance on your educational journey.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4 text-gray-900">Get In Touch</h2>
            <p className="text-xl max-w-2xl mx-auto text-gray-700">
              Reach out to us through any of these channels for immediate assistance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl text-gray-900">Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">+91 98765 43210</p>
                <p className="text-sm text-gray-600">Mon-Sat: 9 AM - 7 PM</p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl text-gray-900">Email Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">info@edupathindia.com</p>
                <p className="text-sm text-gray-600">We'll respond within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl text-gray-900">Visit Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">Schedule a consultation</p>
                <p className="text-sm text-gray-600">Free counseling sessions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold font-heading mb-4 text-gray-900">Send Us a Message</h2>
              <p className="text-xl text-gray-700">
                Fill out the form below and we'll get back to you as soon as possible
              </p>
            </div>

            <Card className="shadow-lg bg-white">
              <CardContent className="p-8 bg-white">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">First Name</label>
                      <Input placeholder="Enter your first name" className="text-black" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Last Name</label>
                      <Input placeholder="Enter your last name" className="text-black" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Email</label>
                    <Input type="email" placeholder="Enter your email" className="text-black" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                    <Input placeholder="Enter your phone number" className="text-black" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Course Interest</label>
                    <Input placeholder="e.g., Engineering, Medical, Law" className="text-black" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Message</label>
                    <Textarea
                      placeholder="Tell us about your educational goals and how we can help you"
                      rows={4}
                      className="text-black"
                    />
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4 text-white">Visit Our Office</h2>
            <p className="text-xl max-w-2xl mx-auto text-white/90">
              Visit our main office for in-person consultation and support
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Card className="bg-white shadow-lg border hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="font-heading text-xl text-gray-900">New Delhi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm text-gray-700">Connaught Place, Central Delhi</p>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <p className="text-sm text-gray-700">+91 98765 43210</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <p className="text-sm text-gray-700">Mon-Sat: 9 AM - 7 PM</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

import Header from "@/components/header"
import Footer from "@/components/footer"

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold font-heading text-foreground mb-8">Terms & Conditions</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">Last updated: January 2024</p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using EduPath India's services, you accept and agree to be bound by the terms and
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Services Provided</h2>
              <p className="text-muted-foreground mb-4">
                EduPath India provides educational consultation services including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>College and course selection guidance</li>
                <li>Application assistance and documentation support</li>
                <li>Entrance exam preparation guidance</li>
                <li>Visa assistance for international students</li>
                <li>Accommodation and scholarship guidance</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Responsibilities</h2>
              <p className="text-muted-foreground mb-4">As a user of our services, you agree to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate and complete information</li>
                <li>Maintain the confidentiality of your account</li>
                <li>Use our services for lawful purposes only</li>
                <li>Respect the intellectual property rights of others</li>
                <li>Follow all applicable laws and regulations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground">
                EduPath India provides consultation services to the best of our ability. However, we cannot guarantee
                admission to any specific institution. Our liability is limited to the fees paid for our services. We
                are not responsible for decisions made by educational institutions or government agencies.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Modifications</h2>
              <p className="text-muted-foreground">
                EduPath India reserves the right to modify these terms at any time. Users will be notified of
                significant changes via email or through our website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibent mb-4">Contact Information</h2>
              <p className="text-muted-foreground">For questions regarding these terms, please contact us at:</p>
              <p className="text-muted-foreground mt-2">
                Email: legal@edupathIndia.com
                <br />
                Phone: +91 98765 43210
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

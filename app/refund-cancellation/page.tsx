import Header from "@/components/header"
import Footer from "@/components/footer"

export default function RefundCancellationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold font-heading text-foreground mb-8">Refund & Cancellation Policy</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">Last updated: January 2024</p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Cancellation Policy</h2>
              <p className="text-muted-foreground mb-4">You may cancel our services under the following conditions:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Consultation services can be cancelled up to 24 hours before the scheduled appointment</li>
                <li>Application assistance services can be cancelled before we begin processing your documents</li>
                <li>Long-term counseling packages can be cancelled within 7 days of purchase</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Refund Eligibility</h2>
              <p className="text-muted-foreground mb-4">Refunds are available in the following scenarios:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Service cancellation within the allowed timeframe</li>
                <li>Failure to provide promised services due to our fault</li>
                <li>Duplicate payments or billing errors</li>
                <li>Services not rendered due to circumstances beyond student's control</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Refund Process</h2>
              <p className="text-muted-foreground mb-4">To request a refund:</p>
              <ol className="list-decimal pl-6 text-muted-foreground space-y-2">
                <li>Contact our support team with your request</li>
                <li>Provide your service agreement number and reason for refund</li>
                <li>Allow 5-7 business days for review</li>
                <li>Approved refunds will be processed within 10-15 business days</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Non-Refundable Services</h2>
              <p className="text-muted-foreground mb-4">The following services are non-refundable:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Completed consultation sessions</li>
                <li>Successfully submitted applications</li>
                <li>Third-party fees (application fees, exam fees, etc.)</li>
                <li>Services used beyond the cancellation period</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Partial Refunds</h2>
              <p className="text-muted-foreground">
                For partially completed services, refunds will be calculated based on the work completed and services
                already provided. A detailed breakdown will be provided with any partial refund.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Contact for Refunds</h2>
              <p className="text-muted-foreground">
                For refund requests or questions about this policy, contact us at:
              </p>
              <p className="text-muted-foreground mt-2">
                Email: refunds@edupathIndia.com
                <br />
                Phone: +91 98765 43210
                <br />
                Business Hours: Monday-Saturday, 9 AM - 7 PM
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

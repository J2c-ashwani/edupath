import Header from "@/components/Header"
import Footer from "@/components/Footer"
import TeamSection from "@/components/TeamSection"

export default function TeamPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <TeamSection />
      </main>
      <Footer />
    </>
  )
}

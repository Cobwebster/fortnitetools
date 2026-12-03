import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { LeaksIndex } from '@/components/LeaksIndex'

export default function LeaksPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <LeaksIndex page={1} />
      </main>
      <Footer />
    </>
  )
}

import Navbar from "./components/Navbar"
import WhatsappButton from "./components/WhatsappButton"

import Hero from "./sections/Hero"
import Benefits from "./sections/Benefits"
import Testimonials from "./sections/Testimonials"
import Faq from "./sections/Faq"

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar />
      <Hero />
      <Benefits />
      <Testimonials />
      <Faq />
      <WhatsappButton />
    </div>
  )
}

export default App
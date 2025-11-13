import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Download, MapPin, AlertCircle, Heart, Users, Bell } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/floodsync-icon.png" alt="FloodSync Logo" width={40} height={40} />
            <span className="font-bold text-xl text-primary">FloodSync</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#features" className="hover:text-primary transition">
              Features
            </a>
            <a href="#safety" className="hover:text-primary transition">
              Safety
            </a>
            <a href="#cta" className="hover:text-primary transition">
              Download
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-accent/5 to-background">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                Real-time Flood Alerts
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
                Stay Safe During Floods with Live Data
              </h1>
              <p className="text-lg text-foreground/70 text-balance">
                FloodSync provides real-time flooding information across Myanmar, safety check-ins for communities at
                risk, and coordination for emergency supplies—all in one powerful app.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  <Download className="w-5 h-5" />
                  Download App
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5 bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <Image
                src="/floodsync-logo-full.png"
                alt="FloodSync App"
                width={400}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-card">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features for Safety</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Everything you need to stay informed, safe, and connected during flood emergencies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Real-time Flood Map</h3>
              <p className="text-foreground/70">
                View live flooding data across Myanmar with interactive maps showing affected areas, water levels, and
                risk zones.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Safety Education</h3>
              <p className="text-foreground/70">
                Learn what to do before, during, and after floods. Access essential safety tips and emergency protocols.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Safety Check-in</h3>
              <p className="text-foreground/70">
                Users in high-risk areas can quickly check in to confirm they're safe, letting loved ones know
                immediately.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Supplies Coordination</h3>
              <p className="text-foreground/70">
                Submit what supplies you need or can provide. Community resources are mapped and shared in real-time.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Smart Notifications</h3>
              <p className="text-foreground/70">
                Receive instant alerts about flood warnings, updates, and community events in your area.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Community Support</h3>
              <p className="text-foreground/70">
                Connect with friends and family. Let them know you're safe and get updates from people you care about.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How FloodSync Works</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Simple, intuitive, and designed for emergencies.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "1", title: "Download", desc: "Get FloodSync on your phone" },
              { number: "2", title: "Get Alerts", desc: "Receive real-time flood notifications" },
              { number: "3", title: "Check In", desc: "Confirm your safety in high-risk areas" },
              { number: "4", title: "Help Others", desc: "Share supplies and coordinate help" },
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-foreground/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips Section */}
      <section id="safety" className="py-20 md:py-32 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Flood Safety Guide</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Essential information to protect yourself and your family.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="font-bold text-xl mb-4 text-primary">Before a Flood</h3>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Create an emergency kit with essentials and medications</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Know evacuation routes in your area</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Stay informed with weather alerts and flood warnings</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Have important documents in waterproof containers</span>
                </li>
              </ul>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="font-bold text-xl mb-4 text-primary">During a Flood</h3>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Move to higher ground immediately</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Don't drive or walk through flood waters</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Check in with family and friends using FloodSync</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Follow emergency services instructions</span>
                </li>
              </ul>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="font-bold text-xl mb-4 text-primary">After a Flood</h3>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Return home only when authorities say it's safe</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Document damage for insurance and aid purposes</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Avoid contaminated water and damaged structures</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Help coordinate community recovery through FloodSync</span>
                </li>
              </ul>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <h3 className="font-bold text-xl mb-4 text-primary">Emergency Contacts</h3>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Emergency Services: 999</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Police: 999</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Red Cross: +95 1 652 444</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Report on FloodSync: Use the in-app emergency feature</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 md:py-32 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Stay Safe?</h2>
          <p className="text-lg text-foreground/70 mb-8 text-balance">
            Download FloodSync now and join thousands of people protecting their communities from flood disasters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 sm:w-auto w-full">
              <Download className="w-5 h-5" />
              Download FloodSync
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/5 w-full sm:w-auto bg-transparent"
            >
              Visit Our Website
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image src="/floodsync-icon.png" alt="FloodSync" width={32} height={32} />
                <span className="font-bold text-primary">FloodSync</span>
              </div>
              <p className="text-sm text-foreground/70">Real-time flood data and community safety.</p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Download
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Safety Tips
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    About
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/70">
            <p>&copy; 2025 FloodSync. Empowering communities through real-time flood awareness.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

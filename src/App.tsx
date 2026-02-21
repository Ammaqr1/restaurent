import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Anchor, Star } from "lucide-react"

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[hsl(var(--navy-deep))]">
            <Anchor className="h-6 w-6" />
            <span className="font-bold text-xl tracking-tight uppercase">The Azure Anchor</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-semibold tracking-wider text-slate-600 uppercase">
            <a href="#story" className="hover:text-primary transition-colors">Our Story</a>
            <a href="#signature" className="hover:text-primary transition-colors">Signature</a>
            <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
            <a href="#reservations" className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent))] transition-colors">Reservations</a>
          </nav>
          <Button className="hidden md:flex bg-primary text-white hover:bg-primary/90 font-bold uppercase tracking-widest">
            Book Table
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 before:absolute before:inset-0 before:bg-[hsl(var(--navy-deep))]/60 before:z-10">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover absolute inset-0"
          >
            <source src="/13138828_1920_1080_30fps.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-tight">
            Coastal Elegance<br />Meets Modern Gastronomy
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            Experience the vibrant flavors of the sea, crafted with passion and served with breathtaking views.
          </p>
          <Button size="lg" className="bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-[hsl(var(--navy-deep))] font-bold uppercase tracking-widest px-8 py-6 text-lg">
            Reserve Your Experience
          </Button>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold uppercase text-xs tracking-widest mb-4 block">Tradition & Innovation</span>
            <h2 className="text-4xl font-normal text-[hsl(var(--navy-deep))] mb-6 serif-style">Our Seaside Roots</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Founded in 2012 by Chef Marco Rossi, The Azure Anchor began as a humble dockside eatery. Today, it stands as a beacon of culinary excellence, blending traditional coastal recipes with avant-garde techniques.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We source our seafood daily from local fishermen and harvest our produce from organic coastal farms, ensuring every dish tells the story of our unique maritime terroir.
            </p>
            <div className="h-1 w-20 bg-[hsl(var(--accent))]"></div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[hsl(var(--accent))] rounded-2xl"></div>
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Chef preparing dish" className="relative z-10 rounded-2xl shadow-xl w-full h-[500px] object-cover" />
          </div>
        </div>
      </section>

      {/* Signature Dish Carousel */}
      <section id="signature" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl text-center mb-16">
          <h2 className="text-4xl text-[hsl(var(--navy-deep))] mb-4 serif-style">The Chef's Signature</h2>
          <div className="h-1 w-20 bg-[hsl(var(--accent))] mx-auto"></div>
        </div>
        <div className="container mx-auto px-6 max-w-5xl">
          <Carousel className="w-full">
            <CarouselContent>
              {[
                { title: "Pan-Seared Sea Scallops", desc: "Hand-dived Atlantic scallops, served with a silky smooth cauliflower purée, crispy pancetta lardons, and a vibrant lemon-herb oil drizzle.", price: 38, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvNVCJRpdeb8fe4tzyRxh7SGTrJqbknsUH56MqhbJvFZjgPNEtEcy4qmY95ba-KDZM59-v6W5-1a0xo9noFlZLpd0hmO4JlkfgOVbJ7iZheEpaLANDsXcZQgCORev0NRA6c-fyoWBQujc2prwsVt0j7Qo0DIklwhz5i225IvpUGFwK4o0-rI3e9mMPH3jU_QLIpea_8wsODM5oQmj8U9LfOclBZ46uca4rOwAXx8Fa80t5o7blIRBV9kQF4DtKYaYkKIcdoKKKyw", label: "Featured Delicacy" },
                { title: "Maine Lobster Risotto", desc: "Creamy saffron-infused arborio rice mingled with fresh Maine lobster chunks, spring peas, and finished with mascarpone and chives.", price: 45, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvNVCJRpdeb8fe4tzyRxh7SGTrJqbknsUH56MqhbJvFZjgPNEtEcy4qmY95ba-KDZM59-v6W5-1a0xo9noFlZLpd0hmO4JlkfgOVbJ7iZheEpaLANDsXcZQgCORev0NRA6c-fyoWBQujc2prwsVt0j7Qo0DIklwhz5i225IvpUGFwK4o0-rI3e9mMPH3jU_QLIpea_8wsODM5oQmj8U9LfOclBZ46uca4rOwAXx8Fa80t5o7blIRBV9kQF4DtKYaYkKIcdoKKKyw", label: "Chef's Masterpiece" },
                { title: "The Azure Wagyu Burger", desc: "Aged wagyu beef patty topped with decadent truffle brie, caramelized onions, and our secret roasted garlic aioli on a brioche bun.", price: 32, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1400&auto=format&fit=crop", label: "Land Meets Sea" }
              ].map((dish, idx) => (
                <CarouselItem key={idx}>
                  <Card className="border-0 shadow-2xl rounded-2xl overflow-hidden overflow-hidden flex flex-col md:flex-row h-full">
                    <div className="md:w-3/5 h-64 md:h-[600px]">
                      <img src={dish.img} alt={dish.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="md:w-2/5 p-12 flex flex-col justify-center bg-white">
                      <span className="text-primary font-bold uppercase text-xs tracking-widest mb-4">{dish.label}</span>
                      <h3 className="serif-style text-3xl text-[hsl(var(--navy-deep))] mb-6">{dish.title}</h3>
                      <p className="text-slate-600 mb-8 leading-relaxed">
                        {dish.desc}
                      </p>
                      <div className="flex items-center justify-between mb-10">
                        <span className="text-3xl font-bold text-[hsl(var(--navy-deep))]">${dish.price}</span>
                        <div className="flex gap-1 text-[hsl(var(--accent))]">
                          <Star className="fill-current w-5 h-5" />
                          <Star className="fill-current w-5 h-5" />
                          <Star className="fill-current w-5 h-5" />
                          <Star className="fill-current w-5 h-5" />
                          <Star className="fill-current w-5 h-5" />
                        </div>
                      </div>
                      <Button className="w-full py-6 text-lg bg-[hsl(var(--navy-deep))] hover:bg-[hsl(var(--navy-deep))]/90 text-white">Order Now</Button>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90" />
          </Carousel>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[hsl(var(--navy-deep))] mb-4 serif-style">Menu Highlights</h2>
            <div className="h-1 w-20 bg-[hsl(var(--accent))] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {["Appetizers", "Main Courses", "Side Dishes", "Desserts"].map((category) => (
              <Card key={category} className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white pb-6 group cursor-pointer">
                <CardHeader className="text-center border-b border-slate-100 pb-6 mb-6">
                  <CardTitle className="text-xl uppercase tracking-widest text-[hsl(var(--navy-deep))] group-hover:text-primary transition-colors">{category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 px-8">
                  {(
                    category === "Appetizers" ? ["Crispy Calamari", "Spring Rolls", "Tomato Bruschetta"] :
                      category === "Main Courses" ? ["Grilled Salmon", "Filet Mignon", "Mushroom Risotto"] :
                        category === "Side Dishes" ? ["Garlic Mash", "Roasted Asparagus", "Truffle Fries"] :
                          ["Chocolate Lava Cake", "Classic Tiramisu", "NY Cheesecake"]
                  ).map((dish, i) => (
                    <div key={dish} className="flex justify-between items-baseline group/item">
                      <span className="font-semibold text-slate-800 transition-transform group-hover/item:translate-x-1">{dish}</span>
                      <span className="text-[hsl(var(--accent))] font-bold">${category === "Main Courses" ? 28 + i * 4 : 12 + i * 2}</span>
                    </div>
                  ))}
                  <div className="text-center mt-8 pt-4">
                    <Button variant="link" className="text-primary hover:text-[hsl(var(--navy-deep))] font-bold uppercase tracking-widest text-xs p-0">View All</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Reservations */}
      <footer id="reservations" className="bg-[hsl(var(--navy-deep))] text-white py-24 border-t-8 border-[hsl(var(--accent))]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-normal mb-6 serif-style">Reserve Your Table</h2>
            <p className="text-slate-400 mb-10 leading-relaxed">
              Join us for an unforgettable dining experience overlooking the azure waters. For parties of 6 or more, please contact us directly.
            </p>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold mb-2 text-slate-400">Date</label>
                  <input type="date" className="w-full bg-white/5 border border-white/20 rounded p-3 text-white focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold mb-2 text-slate-400">Time</label>
                  <input type="time" className="w-full bg-white/5 border border-white/20 rounded p-3 text-white focus:outline-none focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold mb-2 text-slate-400">Guests</label>
                <select className="w-full bg-white/5 border border-white/20 rounded p-3 text-white focus:outline-none focus:border-primary">
                  <option className="text-black">2 People</option>
                  <option className="text-black">3 People</option>
                  <option className="text-black">4 People</option>
                  <option className="text-black">5 People</option>
                </select>
              </div>
              <Button className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-[hsl(var(--navy-deep))] font-bold uppercase tracking-widest py-6">
                Confirm Reservation
              </Button>
            </form>
          </div>
          <div className="flex flex-col justify-center">
            <div className="mb-12">
              <h3 className="text-xl uppercase tracking-widest text-[hsl(var(--accent))] mb-4">Location</h3>
              <p className="text-slate-300 leading-relaxed">
                123 Azure Drive<br />
                Coastal Marina District<br />
                Seaport, SP 90210
              </p>
            </div>
            <div>
              <h3 className="text-xl uppercase tracking-widest text-[hsl(var(--accent))] mb-4">Hours</h3>
              <p className="text-slate-300 leading-relaxed space-y-2">
                <span className="block">Wed - Sun: 5:00 PM - 10:30 PM</span>
                <span className="block">Fri - Sat: Bar open until Midnight</span>
                <span className="block">Mon - Tue: Closed for gathering</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

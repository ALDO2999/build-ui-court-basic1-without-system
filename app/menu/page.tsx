import Image from "next/image";
import { Coffee, Utensils, Wifi, Clock, Sparkles, Users } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const menuCategories = [
  {
    category: "Beverages",
    items: [
      { name: "Black Coffee", price: "Rp 15.000" },
      { name: "Milk Coffee", price: "Rp 22.000" },
      { name: "Matcha Latte", price: "Rp 28.000" },
      { name: "Fresh Orange Juice", price: "Rp 20.000" },
      { name: "Mineral Water", price: "Rp 8.000" },
    ],
  },
  {
    category: "Light Bites",
    items: [
      { name: "French Fries", price: "Rp 25.000" },
      { name: "Chicken Wings", price: "Rp 35.000" },
      { name: "Nachos & Salsa", price: "Rp 30.000" },
      { name: "Grilled Toast", price: "Rp 20.000" },
      { name: "Mixed Nuts", price: "Rp 15.000" },
      { name: "Energy Bar", price: "Rp 18.000" },
    ],
  },
  {
    category: "Main Dishes",
    items: [
      { name: "Special Fried Rice", price: "Rp 45.000" },
      { name: "Fried Noodles", price: "Rp 40.000" },
      { name: "Pasta Aglio Olio", price: "Rp 55.000" },
      { name: "Grilled Sandwich", price: "Rp 48.000" },
      { name: "Salad Bowl", price: "Rp 42.000" },
      { name: "Chicken Wrap", price: "Rp 45.000" },
    ],
  },
  {
    category: "Healthy Drinks",
    items: [
      { name: "Fruit Smoothie", price: "Rp 32.000" },
      { name: "Protein Shake", price: "Rp 38.000" },
      { name: "Electrolyte Drink", price: "Rp 25.000" },
      { name: "Green Juice", price: "Rp 30.000" },
      { name: "Coconut Water", price: "Rp 22.000" },
      { name: "Infused Water", price: "Rp 15.000" },
    ],
  },
];

const cafeHighlights = [
  {
    icon: Coffee,
    title: "Specialty Coffee",
    description: "Freshly brewed specialty coffee and artisan beverages crafted to keep you energized.",
  },
  {
    icon: Utensils,
    title: "Fresh Kitchen",
    description: "Made-to-order meals using quality ingredients — light bites to satisfying mains.",
  },
  {
    icon: Sparkles,
    title: "Cozy Ambience",
    description: "A relaxed, modern atmosphere perfect for unwinding before or after your match.",
  },
  {
    icon: Users,
    title: "Social Space",
    description: "Gather with teammates, celebrate victories, and connect with the padel community.",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "Stay connected with complimentary high-speed internet throughout the café.",
  },
  {
    icon: Clock,
    title: "Open All Day",
    description: "Open from 7 AM to 10 PM daily — always ready to serve before and after your game.",
  },
];

const galleryImages = [
  { src: "/images/cafe1.jpg", alt: "Café interior" },
  { src: "/images/cafe5.jpg", alt: "Café atmosphere" },
  { src: "/images/cafe3.jpg", alt: "Café seating" },
  { src: "/images/cafe4.jpg", alt: "Café drinks" },
  { src: "/images/cafe6.jpg", alt: "Café ambience" },
  { src: "/images/pro-shop-cafe.jpg", alt: "Pro shop & café" },
];

export default function MenuPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-foreground pt-32 pb-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Food & Drinks
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            The Court Café
          </h1>
          <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-xl mx-auto">
            Fuel your game, relax between sets, and enjoy great food and drinks
            in a space designed for players.
          </p>
        </div>
      </div>

      {/* About the Café */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-0">
          {/* Text */}
          <div>
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              About the Café
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground uppercase tracking-tight mb-6">
              More Than Just a Break
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-4">
              The Court Café is your go-to spot before, during, and after every
              padel session. Nestled right inside the facility, it offers a warm,
              laid-back environment where players can recharge with great food and
              quality beverages.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Whether you&apos;re fueling up before a match, recovering with a
              protein shake, or simply hanging out with your team, our café is
              built for the padel lifestyle — casual, social, and always welcoming.
            </p>
          </div>

          {/* Featured Image */}
          <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/cafe1.jpg"
              alt="The Court Café"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* Highlights */}
      <Section background="beige">
        <SectionHeading
          title="What We Offer"
          subtitle="Everything you need to make your visit complete."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cafeHighlights.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-muted-foreground/10 p-6 hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-foreground font-semibold text-base mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section>
        <SectionHeading
          title="Café Gallery"
          subtitle="A glimpse inside The Court Café."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Large featured image */}
          <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden aspect-square md:aspect-auto md:h-80">
            <Image
              src="/images/cafe5.jpg"
              alt="Café interior featured"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </div>
          {/* Smaller images */}
          {galleryImages.slice(2).map((img) => (
            <div
              key={img.src}
              className="relative rounded-2xl overflow-hidden h-36 md:h-[calc(10rem)]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Full Menu Image */}
      <Section background="beige">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading
            title="Our Full Menu"
            subtitle="A wide selection of food and beverages to fuel your game and keep you refreshed."
          />
          <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-muted-foreground/10">
            <Image
              src="/images/menu_caffe2.png"
              alt="Cafe Menu — The Next Padel"
              width={1200}
              height={1600}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
          <p className="text-sm text-muted text-center mt-2">
            *Prices are subject to change. Contact us for the latest information.
          </p>
        </div>
      </Section>

      {/* Menu Categories Grid */}
      <Section>
        <SectionHeading
          title="Menu Overview"
          subtitle="Browse our menu categories available at the café."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {menuCategories.map((cat) => (
            <div
              key={cat.category}
              className="bg-white rounded-2xl border border-muted-foreground/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="bg-foreground px-6 py-4">
                <h3 className="text-white font-semibold text-lg uppercase tracking-wide">
                  {cat.category}
                </h3>
              </div>
              <div className="divide-y divide-muted-foreground/10">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between px-6 py-3 hover:bg-surface transition-colors duration-200"
                  >
                    <span className="text-foreground text-sm font-medium">
                      {item.name}
                    </span>
                    <span className="text-accent font-semibold text-sm">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Banner */}
      <Section background="black">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
            Ready to Play & Dine?
          </h2>
          <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">
            Reserve your court now and enjoy a complete padel experience with
            great food, drinks, and good company.
          </p>
          <a
            href="/booking"
            className="inline-block mt-8 px-8 py-3 bg-accent text-white font-semibold uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity duration-300"
          >
            Book Now
          </a>
        </div>
      </Section>
    </>
  );
}

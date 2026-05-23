import { products } from "../data/products";
import { Chatbot } from "./components/Chatbox";

const categories = [
  { name: "Skincare", icon: "✦" },
  { name: "Sleep", icon: "☁" },
  { name: "Feeding", icon: "◈" },
  { name: "Bath", icon: "≈" },
  { name: "Diapering", icon: "◇" },
  { name: "Play", icon: "◌" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-surface overflow-hidden">
      <Nav />
      <Hero />
      <BrandStory />
      <Categories />
      <FeaturedProducts />
      <ChatSection />
      <Footer />
      <Chatbot />
    </main>
  );
}

function Nav() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-40px)] max-w-5xl mx-auto bg-surface/80 backdrop-blur-[10px] rounded-full px-6 py-3 flex items-center justify-between shadow-[0_8px_40px_rgba(0,69,60,0.05)]">
      <span className="text-headline-md text-primary">Natural Baby</span>
      <div className="hidden sm:flex items-center gap-8 text-label-md text-on-surface-variant">
        <a href="#story" className="hover:text-primary transition-colors">Our Story</a>
        <a href="#products" className="hover:text-primary transition-colors">Products</a>
        <a href="#chat" className="hover:text-primary transition-colors">Ask Us</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-[20px] md:px-[80px] pt-24 pb-20">
      <BlobDecorations />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="text-label-md text-secondary uppercase tracking-[0.15em] inline-block mb-6">
          Premium Organic Baby Care
        </span>
        <h1 className="text-headline-xl mb-6 text-on-surface leading-[1.1]">
          The
          <span className="text-primary block mt-1">Softest Touch</span>
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto mb-10">
          Thoughtfully crafted for the purest skin. Every Natural Baby product is born
          from nature&apos;s gentlest ingredients, wrapped in care that mothers trust.
        </p>
        <a
          href="#chat"
          className="inline-flex items-center gap-2 bg-primary text-on-primary px-10 py-4 rounded-full text-body-md font-semibold shadow-[0_12px_40px_rgba(0,69,60,0.2)] hover:bg-primary-container hover:text-on-primary-container transition-all duration-300"
        >
          Meet Your Baby Care Assistant
          <span className="text-lg">→</span>
        </a>
      </div>
    </section>
  );
}

function BlobDecorations() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        className="absolute -top-40 -right-40 w-[600px] h-[600px] opacity-30"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M300 0C372 0 440 40 490 100C540 160 570 240 560 320C550 400 520 480 460 530C400 580 320 600 240 590C160 580 80 540 40 460C0 380 -10 280 30 200C70 120 160 60 250 20C270 10 285 0 300 0Z"
          fill="currentColor"
          className="text-secondary-container"
        />
      </svg>
      <svg
        className="absolute -bottom-32 -left-32 w-[500px] h-[500px] opacity-20"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M250 0C320 10 390 50 430 110C470 170 490 250 470 320C450 390 400 450 330 480C260 510 180 500 110 460C40 420 -10 350 -20 270C-30 190 10 110 80 50C130 10 190 0 250 0Z"
          fill="currentColor"
          className="text-secondary-fixed-dim"
        />
      </svg>
      <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-secondary-container/10 blur-[80px]" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-primary-fixed-dim/10 blur-[80px]" />
    </div>
  );
}

function BrandStory() {
  return (
    <section id="story" className="px-[20px] md:px-[80px] py-[120px]">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-[120px] md:gap-16">
          {[
            {
              title: "Pure Ingredients",
              desc: "Every formula begins with nature. Organic botanicals, mineral-rich compounds, and plant-derived nutrients — nothing less.",
            },
            {
              title: "Gentle Science",
              desc: "Pediatrician-tested, dermatologist-approved. Our processes preserve the integrity of each ingredient while ensuring safety.",
            },
            {
              title: "Eco-Conscious",
              desc: "From biodegradable packaging to carbon-neutral sourcing, we care for your baby and the planet they will inherit.",
            },
          ].map((item) => (
            <div key={item.title} className="text-center md:text-left">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mx-auto md:mx-0 mb-6">
                <span className="text-secondary text-lg">✦</span>
              </div>
              <h3 className="text-headline-md mb-4 text-on-surface">{item.title}</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="px-[20px] md:px-[80px] pb-[120px]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-headline-lg text-center mb-16 text-on-surface">
          Thoughtfully Curated Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="flex flex-col items-center gap-3 p-6 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors duration-300"
            >
              <span className="text-2xl text-primary">{cat.icon}</span>
              <span className="text-label-md text-on-surface-variant text-center">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = products.slice(0, 6);

  return (
    <section id="products" className="px-[20px] md:px-[80px] pb-[120px]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-headline-lg text-center mb-4 text-on-surface">
          Our Collection
        </h2>
        <p className="text-body-lg text-on-surface-variant text-center max-w-lg mx-auto mb-16">
          Each product is a promise of purity. Explore our range and ask our
          assistant anything.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <div
              key={product.id}
              className="group rounded-xl bg-surface-container-low p-8 hover:bg-surface-container transition-all duration-300 shadow-[0_4px_20px_rgba(0,69,60,0.04)] hover:shadow-[0_8px_40px_rgba(0,69,60,0.08)]"
            >
              <span className="text-label-md text-secondary uppercase tracking-wider">
                {product.category}
              </span>
              <h3 className="text-headline-md mt-3 mb-2 text-on-surface">
                {product.name}
              </h3>
              <p className="text-body-md text-on-surface-variant mb-4">
                {product.shortDescription}
              </p>
              <span className="text-sm text-on-surface-variant/60">
                {product.ageRange}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChatSection() {
  return (
    <section
      id="chat"
      className="px-[20px] md:px-[80px] pb-[120px]"
    >
      <div className="max-w-3xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-container/10 to-transparent rounded-[3rem] blur-[60px] -z-10" />
        <div className="rounded-[3rem] bg-surface-container-lowest/60 backdrop-blur-[10px] border border-outline/10 p-12 md:p-16 shadow-[0_20px_60px_rgba(0,69,60,0.06)]">
          <span className="text-label-md text-primary uppercase tracking-[0.15em]">
            AI-Powered Assistant
          </span>
          <h2 className="text-headline-lg mt-4 mb-6 text-on-surface">
            Ask Natural Baby Anything
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-lg mx-auto mb-8">
            Not sure which product is right for your little one? Our AI assistant
            knows everything about every Natural Baby product. Ingredients, age
            suitability, safety — just ask.
          </p>
          <p className="text-body-md text-primary font-semibold">
            Tap the chat bubble → to start a conversation.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-[20px] md:px-[80px] py-12 border-t border-outline/10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-headline-md text-primary">Natural Baby</span>
        <span className="text-body-md text-on-surface-variant">
          The Softest Touch
        </span>
        <span className="text-sm text-on-surface-variant/60">
          &copy; {new Date().getFullYear()} Natural Baby. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

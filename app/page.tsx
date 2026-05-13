"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [impactCount, setImpactCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setImpactCount((prev) => (prev < 50000 ? prev + 1000 : 50000));
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" fill="#00B4D8" opacity="0.1" />
              <path
                d="M20 8C20 8 14 12 14 20C14 28 20 32 20 32C20 32 26 28 26 20C26 12 20 8 20 8Z"
                fill="#00B4D8"
              />
              <circle cx="20" cy="20" r="4" fill="#00D9FF" />
            </svg>
            <span className="text-2xl font-bold text-gray-900">Hydra</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-gray-700 hover:text-primary transition-colors">
              Products
            </a>
            <a href="#benefits" className="text-gray-700 hover:text-primary transition-colors">
              Benefits
            </a>
            <a href="#reviews" className="text-gray-700 hover:text-primary transition-colors">
              Reviews
            </a>
            <a
              href="#checkout"
              className="bg-primary text-white px-8 py-3 rounded-full hover:bg-secondary transition-all hover:scale-105 shadow-lg"
            >
              Shop Now
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <svg className="absolute top-20 right-0 w-1/2" viewBox="0 0 500 500">
            <path
              d="M0,250 Q125,200 250,250 T500,250"
              fill="none"
              stroke="#00D9FF"
              strokeWidth="2"
              opacity="0.3"
            >
              <animate
                attributeName="d"
                values="M0,250 Q125,200 250,250 T500,250;M0,250 Q125,300 250,250 T500,250;M0,250 Q125,200 250,250 T500,250"
                dur="6s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-primary/20 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">10,000+ Happy Customers</span>
            </div>

            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Stay hydrated,
              <span className="block text-primary mt-2">stay unstoppable</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Performance meets sustainability. Our smart water bottles keep you powered through every
              workout, adventure, and day. Join 10,000+ people who refuse to compromise.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#checkout"
                className="group bg-primary text-white px-10 py-4 rounded-full font-semibold hover:bg-secondary transition-all hover:scale-105 shadow-xl flex items-center gap-2"
              >
                Shop Now
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#benefits"
                className="bg-white text-gray-900 px-10 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all border-2 border-gray-200 hover:border-primary"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
            <img
              src="/product-1.jpeg"
              alt="Hydra Pro Smart Bottle"
              className="relative z-10 w-full h-auto object-cover rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl z-20">
              <div className="text-sm text-gray-500 mb-1">Temperature Control</div>
              <div className="text-3xl font-bold text-primary">24hrs</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32">
          <svg viewBox="0 0 1440 120" className="w-full h-full">
            <path
              fill="#ffffff"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Impact Counter */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm">
              <div className="text-5xl font-bold text-primary mb-2">{impactCount.toLocaleString()}+</div>
              <div className="text-gray-700 font-medium">Plastic Bottles Saved</div>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-secondary/10 to-primary/10 backdrop-blur-sm">
              <div className="text-5xl font-bold text-secondary mb-2">10,000+</div>
              <div className="text-gray-700 font-medium">Happy Customers</div>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-accent/10 to-secondary/10 backdrop-blur-sm">
              <div className="text-5xl font-bold text-accent mb-2">100%</div>
              <div className="text-gray-700 font-medium">Recyclable Materials</div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Hydra Pro Smart Bottle</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Lightweight, durable, and eco-friendly. Hydra Pro keeps your drinks at the perfect
              temperature for 24 hours while tracking your daily hydration goals through our app.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
              <img
                src="/product-2.jpeg"
                alt="Hydra Pro"
                className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <div className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full font-semibold">
                Smart Technology
              </div>
              <h3 className="text-4xl font-bold text-gray-900">
                Built from 100% recyclable materials because performance shouldn't cost the planet.
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every Hydra Pro is engineered with precision and care for both your health and the
                environment. Our smart sensors sync with your phone to track hydration patterns and
                keep you accountable.
              </p>
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-bold text-primary">₹2,499</span>
                <span className="text-gray-500 line-through text-xl">₹3,499</span>
              </div>
              <a
                href="#checkout"
                className="inline-block bg-primary text-white px-12 py-4 rounded-full font-semibold hover:bg-secondary transition-all hover:scale-105 shadow-xl"
              >
                Buy Now
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group overflow-hidden rounded-3xl">
              <img
                src="/product-3.jpeg"
                alt="Hydra lifestyle"
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h4 className="text-2xl font-bold mb-2">Adventure Ready</h4>
                  <p className="text-white/90">Take it anywhere. Built to last.</p>
                </div>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-3xl">
              <img
                src="/product-4.jpeg"
                alt="Hydra features"
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h4 className="text-2xl font-bold mb-2">Lifestyle Essential</h4>
                  <p className="text-white/90">Fits seamlessly into your daily routine.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section id="benefits" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Why Choose Hydra</h2>
            <p className="text-xl text-gray-600">Performance, sustainability, and smart technology in one bottle</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-100 hover:border-primary/50 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4">💧</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart Hydration Tracking</h3>
              <p className="text-gray-600">
                App-connected reminders keep you accountable and crushes your wellness goals daily.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-100 hover:border-primary/50 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">All-Day Temperature Control</h3>
              <p className="text-gray-600">
                Vacuum-insulated design keeps cold drinks cold and hot drinks hot for 24 hours straight.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-100 hover:border-primary/50 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">100% Sustainable Materials</h3>
              <p className="text-gray-600">
                Recyclable, BPA-free, and built to last—zero guilt, maximum impact.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-100 hover:border-primary/50 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Leak-Proof Guarantee</h3>
              <p className="text-gray-600">
                Gym bag safe, car-cup safe, backpack safe—no surprises, just performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">How Hydra Works</h2>
            <p className="text-xl text-gray-600">Simple, sustainable, smart</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-20"></div>

            <div className="relative bg-white p-8 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Fill & Connect</h3>
              <p className="text-gray-600">
                Fill your Hydra Pro with your favorite beverage and sync with our free mobile app in seconds.
              </p>
            </div>

            <div className="relative bg-white p-8 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Track & Stay Accountable</h3>
              <p className="text-gray-600">
                Receive smart reminders throughout the day. Watch your hydration streak grow and hit your goals.
              </p>
            </div>

            <div className="relative bg-white p-8 rounded-3xl shadow-lg text-center">
              <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Refill & Repeat</h3>
              <p className="text-gray-600">
                Built to last years, not months. Every refill is another plastic bottle saved from landfills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="reviews" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Loved by Thousands</h2>
            <p className="text-xl text-gray-600">Real people, real results</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm p-8 rounded-3xl border border-primary/10">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Hydra changed my fitness routine completely. Staying hydrated is now effortless, and I love that it's actually good for the planet."
              </p>
              <div>
                <div className="font-semibold text-gray-900">Priya</div>
                <div className="text-sm text-gray-500">Mumbai</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary/5 to-primary/5 backdrop-blur-sm p-8 rounded-3xl border border-secondary/10">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "The app tracking feature is genius. I never realized how much I was missing my hydration goals until Hydra made it visible."
              </p>
              <div>
                <div className="font-semibold text-gray-900">Rahul</div>
                <div className="text-sm text-gray-500">Delhi</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent/5 to-secondary/5 backdrop-blur-sm p-8 rounded-3xl border border-accent/10">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Stylish, durable, and eco-friendly. This bottle has become my daily essential. Worth every rupee!"
              </p>
              <div>
                <div className="font-semibold text-gray-900">Anita</div>
                <div className="text-sm text-gray-500">Ahmedabad</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="checkout" className="py-32 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <circle cx="200" cy="200" r="300" fill="white" />
            <circle cx="800" cy="800" r="400" fill="white" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Join the Hydration Revolution
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Limited time offer: Get 30% off your first Hydra Pro + free shipping across India.
            10,000+ people have already made the switch.
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 inline-block">
            <div className="flex items-baseline justify-center gap-4 mb-4">
              <span className="text-6xl font-bold text-white">₹2,499</span>
              <span className="text-2xl text-white/70 line-through">₹3,499</span>
            </div>
            <div className="text-white/90 mb-6">Save ₹1,000 • Free Shipping • 30-Day Returns</div>
            <a
              href="#checkout"
              className="inline-block bg-white text-primary px-16 py-5 rounded-full font-bold text-lg hover:bg-gray-50 transition-all hover:scale-105 shadow-2xl"
            >
              Buy Now
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>30-Day Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>2-Year Warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="#00B4D8" opacity="0.2" />
                  <path
                    d="M20 8C20 8 14 12 14 20C14 28 20 32 20 32C20 32 26 28 26 20C26 12 20 8 20 8Z"
                    fill="#00D9FF"
                  />
                  <circle cx="20" cy="20" r="4" fill="white" />
                </svg>
                <span className="text-2xl font-bold">Hydra</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                Hydra exists to empower active people to perform their best while respecting the planet we all share.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#products" className="hover:text-primary transition-colors">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-primary transition-colors">
                    Benefits
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-primary transition-colors">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#checkout" className="hover:text-primary transition-colors">
                    Shop
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2024 Hydra. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
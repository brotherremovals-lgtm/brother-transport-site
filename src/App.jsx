import React from "react";
import {
  Phone,
  MessageCircle,
  Truck,
  ShieldCheck,
  Users,
  PackageCheck,
  Building2,
  Container,
  CheckCircle2,
  Send,
  Mail,
  Menu,
  ArrowRight,
  Box,
} from "lucide-react";

export default function App() {
  const phone = "0424 547 699";
  const secondaryPhone = "0489 196 777";
  const email = "brotherremovals@gmail.com";
  const whatsapp = `https://wa.me/61${phone.replace(/\s/g, "").replace(/^0/, "")}`;

  const heroPoints = [
    "Cabinets and Joinery Transport",
    "Transport for Small or Big Clients",
    "Kitchen Delivery Factory to Site",
    "Delivery as per plans and placed in the relevant rooms",
  ];

  const highlights = [
    {
      icon: <ShieldCheck className="w-9 h-9" />,
      title: "Fully Insured",
      text: "Your goods are handled safely and professionally.",
    },
    {
      icon: <Users className="w-9 h-9" />,
      title: "Experienced Team",
      text: "Reliable movers trained for furniture, cabinets and site delivery.",
    },
    {
      icon: <Truck className="w-9 h-9" />,
      title: "On Time Delivery",
      text: "We understand builder schedules and delivery deadlines.",
    },
    {
      icon: <Box className="w-9 h-9" />,
      title: "Careful Handling",
      text: "Every item is protected, loaded and delivered with care.",
    },
  ];

  const services = [
    {
      icon: <PackageCheck className="w-7 h-7" />,
      title: "Cabinets & Joinery Transport",
      text: "Factory-to-site delivery for kitchens, cabinets, joinery, shopfitting and construction projects.",
    },
    {
      icon: <Building2 className="w-7 h-7" />,
      title: "Builder Logistics",
      text: "Project delivery, site coordination, room allocation and staged delivery for builders and contractors.",
    },
    {
      icon: <Container className="w-7 h-7" />,
      title: "Container & Warehouse",
      text: "Container unpacking, storage support, warehouse staging and final-mile distribution.",
    },
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Moving & Interstate",
      text: "House moving, commercial moving, furniture transport and interstate delivery options.",
    },
  ];

  const fleet = ["4.5T", "6T", "8T", "10T", "12T"];

  const projectPhotos = [
    {
      title: "Kitchen Factory to Site Delivery",
      desc: "Cabinets carefully delivered and staged according to plans.",
    },
    {
      title: "Joinery Project Delivery",
      desc: "Professional handling for builders and cabinet makers.",
    },
    {
      title: "Cabinet Staging & Placement",
      desc: "Room allocation and organised site delivery.",
    },
    {
      title: "Commercial Joinery Logistics",
      desc: "Reliable transport for small and large projects.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center shadow-md">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="text-3xl font-black leading-none">Brother</div>
              <div className="text-orange-600 font-black text-lg leading-none">Transport and Storage</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-9 text-sm font-black uppercase tracking-wide">
            <a href="#top" className="text-orange-600 border-b-2 border-orange-600 pb-2">Home</a>
            <a href="#services" className="hover:text-orange-600">Services</a>
            <a href="#why" className="hover:text-orange-600">Why Choose Us</a>
            <a href="#contact" className="hover:text-orange-600">Contact</a>
          </nav>

          <a href="#quote" className="hidden md:flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-black px-7 py-4 rounded-xl shadow-lg uppercase">
            Get a Quote <ArrowRight className="w-5 h-5" />
          </a>
          <button className="lg:hidden p-3 rounded-xl bg-slate-100" aria-label="Open menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(249,115,22,0.35),transparent_28%),linear-gradient(90deg,rgba(2,6,23,1)_0%,rgba(2,6,23,0.92)_36%,rgba(2,6,23,0.45)_68%,rgba(2,6,23,0.2)_100%)]" />
          <div className="absolute right-0 top-0 bottom-0 w-2/3 opacity-40 bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_25%,transparent_25%),linear-gradient(225deg,rgba(255,255,255,0.08)_25%,transparent_25%)] bg-[length:40px_40px]" />

          <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
            <div className="max-w-3xl">
              <div className="mb-8 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1400&auto=format&fit=crop"
                  alt="Brother Transport and Storage Truck"
                  className="w-full h-[260px] lg:h-[340px] object-cover"
                />
              </div>
              <div className="text-orange-500 font-black uppercase tracking-wide mb-5">Reliable & Professional</div>
              <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
                Cabinets and Joinery Transport Specialists
              </h1>
              <p className="text-2xl text-white/90 mb-8">Safe. On time. Every time.</p>
              <div className="space-y-4 mb-10">
                {heroPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3 text-white text-lg lg:text-xl">
                    <CheckCircle2 className="w-6 h-6 text-orange-500 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-3 max-w-2xl">
                {fleet.map((item) => (
                  <div key={item} className="bg-white/10 border border-white/15 rounded-2xl p-4 text-center">
                    <div className="text-2xl font-black text-white">{item}</div>
                    <div className="text-xs text-white/60">Truck</div>
                  </div>
                ))}
              </div>
            </div>

            <div id="quote" className="lg:translate-y-12">
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-2xl border border-slate-200">
                <h2 className="text-3xl font-black text-center mb-2">Get a <span className="text-orange-600">Free</span> Quote</h2>
                <p className="text-slate-500 text-center mb-6">Fill out the form and we will get back to you.</p>
                <div className="grid sm:grid-cols-2 gap-3 mb-3">
                  <input className="rounded-xl px-4 py-3 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Full Name*" />
                  <input className="rounded-xl px-4 py-3 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Phone Number*" />
                </div>
                <input className="w-full rounded-xl px-4 py-3 border border-slate-300 mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Email*" />
                <select className="w-full rounded-xl px-4 py-3 border border-slate-300 mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-500">
                  <option>Project Type / Service*</option>
                  <option>Cabinets & Joinery Transport</option>
                  <option>Kitchen Factory to Site Delivery</option>
                  <option>House Moving</option>
                  <option>Commercial Moving</option>
                  <option>Container / Warehouse</option>
                  <option>Interstate</option>
                </select>
                <div className="grid sm:grid-cols-2 gap-3 mb-3">
                  <input className="rounded-xl px-4 py-3 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Pick Up Location*" />
                  <input className="rounded-xl px-4 py-3 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Delivery Location*" />
                </div>
                <textarea className="w-full rounded-xl px-4 py-3 border border-slate-300 min-h-28 mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Message / Details" />
                <a href={`mailto:${email}?subject=Website%20Quote%20Enquiry`} className="w-full flex items-center justify-center gap-3 bg-orange-600 hover:bg-orange-500 text-white font-black px-6 py-4 rounded-xl shadow-lg uppercase">
                  Submit Enquiry <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className="bg-orange-50 py-14 border-b border-orange-100">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-0">
            {highlights.map((item, index) => (
              <div key={item.title} className={`text-center px-6 py-6 ${index !== highlights.length - 1 ? "md:border-r border-orange-200" : ""}`}>
                <div className="text-orange-600 flex justify-center mb-4">{item.icon}</div>
                <h3 className="font-black uppercase mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-7">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-orange-100 py-10">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-5">
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center justify-center gap-4 bg-slate-950 text-white rounded-2xl px-6 py-5 font-black text-lg shadow-lg">
              <Phone className="w-7 h-7" /> {phone} / {secondaryPhone}
            </a>
            <a href={`mailto:${email}`} className="flex items-center justify-center gap-4 bg-white text-slate-950 rounded-2xl px-6 py-5 font-black text-lg shadow-lg border border-orange-100">
              <Mail className="w-7 h-7" /> {email}
            </a>
            <a href={whatsapp} className="flex items-center justify-center gap-4 bg-orange-600 hover:bg-orange-500 text-slate-950 rounded-2xl px-6 py-5 font-black text-xl shadow-lg">
              <Send className="w-7 h-7" /> WhatsApp
            </a>
          </div>
        </section>

        <section id="services" className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-orange-600 font-black uppercase mb-3">What We Do</div>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">Transport, Storage & Site Delivery</h2>
            <p className="text-slate-600 text-lg leading-8">Brother Transport and Storage provides reliable solutions for builders, cabinet makers, importers, businesses and residential customers across Sydney and interstate.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition bg-white">
                <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-5">{service.icon}</div>
                <h3 className="text-xl font-black mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-7">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-100 py-20 border-t border-slate-200 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="text-orange-600 font-black uppercase mb-3">Recent Projects</div>
              <h2 className="text-4xl lg:text-5xl font-black mb-5">Real Cabinet & Joinery Deliveries</h2>
              <p className="text-slate-600 text-lg leading-8">
                Real projects completed across Sydney for builders, cabinet makers and commercial clients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {projectPhotos.map((project) => (
                <div key={project.title} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition">
                  <div className="h-64 bg-slate-200 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black mb-3">{project.title}</h3>
                    <p className="text-slate-600 leading-7">{project.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-orange-500 font-black uppercase mb-3">Built for Trade Clients</div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6">Factory to Site Joinery Logistics</h2>
              <p className="text-slate-300 text-lg leading-8 mb-8">
                We help cabinet makers, builders, shopfitters and importers move goods safely from factory, warehouse or container directly to site. We understand fragile cabinetry, project staging, apartment access, site coordination and room-by-room placement.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {heroPoints.map((item) => (
                  <div key={item} className="flex gap-3 bg-white/8 border border-white/10 rounded-2xl p-4">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 mt-1 shrink-0" />
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white text-slate-950 rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-black mb-6">Simple Delivery Workflow</h3>
              {[
                ["1", "Send job details", "Photos, pickup/delivery suburb, access and preferred date."],
                ["2", "Confirm quote", "Clear pricing for transport, waiting, stairs, storage or extra labour."],
                ["3", "Pickup & delivery", "Items are handled carefully and delivered to agreed location."],
                ["4", "POD completed", "Proof of delivery, site photos and customer confirmation."],
              ].map(([n, title, text]) => (
                <div key={n} className="flex gap-4 mb-5 last:mb-0">
                  <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-black flex items-center justify-center shrink-0">{n}</div>
                  <div>
                    <div className="font-black">{title}</div>
                    <div className="text-slate-600 leading-7">{text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="text-orange-600 font-black uppercase mb-3">Our Fleet</div>
              <h2 className="text-4xl lg:text-5xl font-black mb-5">Professional Transport Fleet</h2>
              <p className="text-slate-600 text-lg leading-8">
                Our fleet is suitable for residential moving, joinery transport, commercial logistics and interstate delivery.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fleet.map((truck) => (
                <div key={truck} className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition bg-white">
                  <div className="h-64 bg-slate-200 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1400&auto=format&fit=crop"
                      alt={`${truck} Truck`}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-3xl font-black mb-2">{truck}</div>
                    <p className="text-slate-600 leading-7">
                      Suitable for transport, moving, cabinet delivery, builder logistics and interstate work.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-white border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row justify-between gap-6 items-center">
          <div>
            <div className="font-black text-xl">© 2025 Brother Transport and Storage. All Rights Reserved.</div>
            <div className="text-slate-400 mt-2">House Moving • Commercial Moving • Joinery Transport • Interstate • Storage & Containers</div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-black uppercase">
            <a href="#top" className="hover:text-orange-500">Home</a>
            <a href="#services" className="hover:text-orange-500">Services</a>
            <a href="#why" className="hover:text-orange-500">Why Choose Us</a>
            <a href="#contact" className="hover:text-orange-500">Contact</a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-4 right-4 z-50 flex gap-3 sm:hidden">
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex-1 flex items-center justify-center gap-2 bg-slate-950 text-white font-black px-4 py-4 rounded-2xl shadow-xl">
          <Phone className="w-5 h-5" /> Call
        </a>
        <a href={whatsapp} className="flex-1 flex items-center justify-center gap-2 bg-orange-600 text-slate-950 font-black px-4 py-4 rounded-2xl shadow-xl">
          <MessageCircle className="w-5 h-5" /> WhatsApp
        </a>
      </div>
    </div>
  );
}

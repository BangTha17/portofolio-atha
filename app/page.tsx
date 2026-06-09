"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
// Import data & terjemahan
import {
  skillsData,
  portfolioData,
  experienceData,
  translations,
} from "./data";
import {
  User,
  Code,
  Briefcase,
  Mail,
  Globe,
  Palette,
  ExternalLink,
  ArrowUpRight,
  GraduationCap,
  Terminal,
  Layers,
  X,
  Menu,
  Calendar,
  Eye,
} from "lucide-react";

export default function Home() {
  // State Bahasa Utama (Default: 'id' / Indonesia)
  const [lang, setLang] = useState<"id" | "en">("id");

  const [filter, setFilter] = useState<"all" | "website" | "design">("all");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Mengambil kamus teks berdasarkan state bahasa aktif
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  const filteredPortfolio = portfolioData.filter((item) =>
    filter === "all" ? true : item.category === filter,
  );

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-white selection:bg-white selection:text-black">
      {/* ----------------- NAVBAR ----------------- */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-zinc-800 bg-[#0c0c0e]/85">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="relative w-9 h-9">
            <Image
              src="/logo.png"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <nav className="hidden md:flex gap-6 text-xs uppercase tracking-wider text-zinc-400 font-medium items-center">
            <a href="#about" className="hover:text-white transition-colors">
              {t.nav.about}
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              {t.nav.skills}
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              {t.nav.portfolio}
            </a>
            <a
              href="#experience"
              className="hover:text-white transition-colors"
            >
              {t.nav.experience}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {t.nav.contact}
            </a>

            {/* SAKELAR BAHASA (DESKTOP) */}
            <div className="ml-4 flex bg-zinc-900 border border-zinc-800 p-0.5 rounded text-[10px] font-bold">
              <button
                onClick={() => setLang("id")}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${lang === "id" ? "bg-white text-black" : "text-zinc-500 hover:text-white"}`}
              >
                ID
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${lang === "en" ? "bg-white text-black" : "text-zinc-500 hover:text-white"}`}
              >
                EN
              </button>
            </div>
          </nav>

          {/* Nav Kanan Mobile */}
          <div className="flex items-center gap-3 md:hidden">
            {/* SAKELAR BAHASA (MOBILE) */}
            <div className="flex bg-zinc-900 border border-zinc-800 p-0.5 rounded text-[9px] font-bold">
              <button
                onClick={() => setLang("id")}
                className={`px-1.5 py-0.5 rounded ${lang === "id" ? "bg-white text-black" : "text-zinc-500"}`}
              >
                ID
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-1.5 py-0.5 rounded ${lang === "en" ? "bg-white text-black" : "text-zinc-500"}`}
              >
                EN
              </button>
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white cursor-pointer z-50 rounded-md bg-zinc-900/50 border border-zinc-800"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden transition-opacity duration-300 ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      <div
        className={`fixed top-0 right-0 h-screen w-64 z-40 bg-[#0c0c0e]/95 backdrop-blur-xl border-l border-zinc-800 p-8 pt-24 flex flex-col gap-6 text-sm uppercase tracking-widest font-bold transition-all duration-300 ease-in-out md:hidden shadow-2xl ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        <div className="text-[10px] text-zinc-500 tracking-widest font-bold pb-2 border-b border-zinc-900">
          Menu
        </div>
        <a
          href="#about"
          onClick={() => setIsMenuOpen(false)}
          className="text-zinc-400 hover:text-white py-1 flex items-center justify-between group"
        >
          {t.nav.about}{" "}
          <ArrowUpRight
            size={14}
            className="opacity-0 group-hover:opacity-100"
          />
        </a>
        <a
          href="#skills"
          onClick={() => setIsMenuOpen(false)}
          className="text-zinc-400 hover:text-white py-1 flex items-center justify-between group"
        >
          {t.nav.skills}{" "}
          <ArrowUpRight
            size={14}
            className="opacity-0 group-hover:opacity-100"
          />
        </a>
        <a
          href="#portfolio"
          onClick={() => setIsMenuOpen(false)}
          className="text-zinc-400 hover:text-white py-1 flex items-center justify-between group"
        >
          {t.nav.portfolio}{" "}
          <ArrowUpRight
            size={14}
            className="opacity-0 group-hover:opacity-100"
          />
        </a>
        <a
          href="#experience"
          onClick={() => setIsMenuOpen(false)}
          className="text-zinc-400 hover:text-white py-1 flex items-center justify-between group"
        >
          {t.nav.experience}{" "}
          <ArrowUpRight
            size={14}
            className="opacity-0 group-hover:opacity-100"
          />
        </a>
        <a
          href="#contact"
          onClick={() => setIsMenuOpen(false)}
          className="text-zinc-400 hover:text-white py-1 flex items-center justify-between group"
        >
          {t.nav.contact}{" "}
          <ArrowUpRight
            size={14}
            className="opacity-0 group-hover:opacity-100"
          />
        </a>
      </div>

      {/* ----------------- SECTIONS FLOW ----------------- */}

      {/* SECTION 1: ABOUT ME */}
      <section
        id="about"
        className="bg-grid-dark relative overflow-hidden py-24 md:py-32"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[600px] h-[300px] bg-white/[0.04] blur-[100px] pointer-events-none rounded-full" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/40 text-xs text-zinc-400">
              <GraduationCap size={14} /> {t.about.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
              {t.about.title1} <br />
              <span className="text-zinc-500">{t.about.title2}</span>
            </h1>
            <p className="text-zinc-400 leading-relaxed max-w-xl text-sm sm:text-base mx-auto md:mx-0">
              {t.about.desc}
            </p>
            <div className="flex justify-center md:justify-start gap-4 pt-2">
              <a
                href="#contact"
                className="px-5 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-zinc-200 transition-colors shadow-lg"
              >
                {t.about.btnContact}
              </a>
              <a
                href="#portfolio"
                className="px-5 py-3 border border-zinc-800 text-xs uppercase tracking-widest rounded hover:bg-zinc-900 transition-colors text-zinc-300"
              >
                {t.about.btnWorks}
              </a>
            </div>
          </div>

          <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[360px] lg:h-[360px] relative rounded-2xl border border-zinc-800 p-2 bg-zinc-900/20 backdrop-blur-sm overflow-hidden group shadow-2xl md:shrink-0">
            <Image
              src="/foto-atha.jpg"
              alt={t.about.photoLabel}
              fill
              sizes="(max-w-768px) 224px, (max-w-1024px) 320px, 360px"
              className="object-cover rounded-xl transition-all duration-500 scale-100 group-hover:scale-105 border border-zinc-800/50"
              priority
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: SKILLS */}
      <section
        id="skills"
        className="w-full bg-white text-black bg-grid-light py-24 border-y border-zinc-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center gap-2 text-zinc-500 text-xs tracking-widest uppercase font-bold justify-center md:justify-start">
              <Code size={14} /> {t.skills.subtitle}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900">
              {t.skills.title}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {skillsData.map((skill, index) => (
              <div
                key={index}
                className="p-4 border border-zinc-200 bg-zinc-50/40 backdrop-blur-xs rounded-xl space-y-3"
              >
                <div className="flex justify-between text-xs uppercase tracking-wider font-bold">
                  <span className="text-zinc-700">
                    {lang === "id" ? skill.nameId : skill.nameEn}
                  </span>
                  <span className="text-black font-extrabold">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="w-full h-2 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black rounded-full"
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PORTFOLIO (SUDAH DIOPTIMASI SUPER RINGAN) */}
      <section id="portfolio" className="bg-[#060608] bg-grid-dark py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center gap-2 text-zinc-500 text-xs tracking-widest uppercase font-bold justify-center md:justify-start">
                <Briefcase size={14} /> {t.portfolio.subtitle}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {t.portfolio.title}
              </h2>
            </div>
            <div className="flex bg-zinc-900/60 p-1 rounded-lg border border-zinc-800 text-xs self-center md:self-auto shadow-inner">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-md transition-all uppercase tracking-wider font-bold cursor-pointer ${filter === "all" ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
              >
                {t.portfolio.all}
              </button>
              <button
                onClick={() => setFilter("website")}
                className={`px-4 py-2 rounded-md transition-all uppercase tracking-wider flex items-center gap-1.5 font-bold cursor-pointer ${filter === "website" ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
              >
                <Terminal size={12} /> {t.portfolio.web}
              </button>
              <button
                onClick={() => setFilter("design")}
                className={`px-4 py-2 rounded-md transition-all uppercase tracking-wider flex items-center gap-1.5 font-bold cursor-pointer ${filter === "design" ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
              >
                <Layers size={12} /> {t.portfolio.design}
              </button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {filteredPortfolio.map((item) => (
              <div
                key={item.id}
                className="group border border-zinc-900 bg-zinc-950/40 backdrop-blur-xs rounded-xl p-6 sm:p-8 hover:border-zinc-500 transition-all duration-300 flex flex-col justify-between shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-black tracking-widest uppercase px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-300 inline-block">
                      {item.category === "website"
                        ? t.portfolio.web
                        : t.portfolio.design}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-medium italic">
                      {item.tech}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-zinc-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {lang === "id" ? item.descId : item.descEn}
                  </p>

                  {/* NEXT.JS OPTIMIZED THUMBNAIL (JAUH LEBIH ENTENG & GENERATE WEBP OTOMATIS) */}
                  {item.category === "design" && item.image && (
                    <div
                      onClick={() => setPreviewImage(item.image!)}
                      className="mt-4 relative aspect-square w-full rounded-xl overflow-hidden border border-zinc-900 bg-zinc-900/30 cursor-pointer group/img"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-w-640px) 100vw, (max-w-1024px) 50vw, 400px"
                        className="object-cover transition-transform duration-500 scale-100 group-hover/img:scale-105 opacity-95 group-hover/img:opacity-100"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                        <span className="bg-white text-black text-[10px] font-black px-3 py-2 rounded-lg flex items-center gap-1.5 uppercase tracking-wider shadow-lg">
                          <Eye size={12} /> {t.portfolio.previewBtn}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-900/50">
                  {item.category === "website" ? (
                    <a
                      href={item.link}
                      className="inline-flex items-center gap-1 text-xs text-white underline underline-offset-4 hover:text-zinc-400 transition-colors font-semibold"
                    >
                      {t.portfolio.viewProject} <ExternalLink size={12} />
                    </a>
                  ) : (
                    <button
                      onClick={() => setPreviewImage(item.image!)}
                      className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white transition-colors font-semibold cursor-pointer"
                    >
                      {t.portfolio.previewDesign} <ArrowUpRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WORK EXPERIENCE */}
      <section
        id="experience"
        className="w-full bg-white text-black bg-grid-light py-24 border-y border-zinc-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center gap-2 text-zinc-500 text-xs tracking-widest uppercase font-bold justify-center md:justify-start">
              <Briefcase size={14} /> {t.experience.subtitle}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900">
              {t.experience.title}
            </h2>
          </div>
          <div className="space-y-14 relative before:absolute before:inset-y-1 before:left-3 md:before:left-4 before:w-[1px] before:bg-zinc-200">
            {experienceData.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 md:pl-12 group space-y-3"
              >
                <div className="absolute left-1.5 md:left-2.5 top-1.5 w-3 h-3 rounded-full bg-black border-2 border-white group-hover:scale-125 transition-transform" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-lg font-black text-zinc-900 tracking-tight">
                      {exp.company}
                    </h3>
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                      {lang === "id" ? exp.roleId : exp.roleEn}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-400 text-xs font-semibold sm:text-right">
                    <Calendar size={12} />{" "}
                    {lang === "id" ? exp.periodId : exp.periodEn}
                  </div>
                </div>
                <ul className="list-disc list-outside pl-4 text-xs text-zinc-600 space-y-1.5 leading-relaxed">
                  {(lang === "id" ? exp.tasksId : exp.tasksEn).map(
                    (task, i) => (
                      <li key={i}>{task}</li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CONTACT */}
      <section
        id="contact"
        className="bg-[#0c0c0e] text-white bg-grid-dark border-t border-zinc-900 py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-zinc-500 text-xs tracking-widest uppercase font-bold justify-center">
              <Mail size={14} /> {t.contact.subtitle}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {t.contact.title}
            </h2>
            <p className="text-zinc-400 text-xs max-w-sm mx-auto">
              {t.contact.desc}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {/* WA */}
            <a
              href="https://wa.me/6281545871856"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 border border-zinc-900 bg-zinc-950/40 backdrop-blur-xs rounded-xl flex items-center justify-between group hover:border-emerald-500/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 group-hover:text-emerald-400 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-zinc-300">
                    WhatsApp
                  </h4>
                  <p className="text-[11px] text-zinc-500">
                    {t.contact.waDesc}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="text-zinc-600 group-hover:text-white transition-colors"
              />
            </a>
            {/* IG */}
            <a
              href="https://www.instagram.com/bangthaa_"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 border border-zinc-900 bg-zinc-950/40 backdrop-blur-xs rounded-xl flex items-center justify-between group hover:border-pink-500/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 group-hover:text-pink-400 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-zinc-300">
                    Instagram
                  </h4>
                  <p className="text-[11px] text-zinc-500">
                    {t.contact.igDesc}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="text-zinc-600 group-hover:text-white transition-colors"
              />
            </a>
            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/bangtha"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 border border-zinc-900 bg-zinc-950/40 backdrop-blur-xs rounded-xl flex items-center justify-between group hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 group-hover:text-blue-400 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-zinc-300">
                    LinkedIn
                  </h4>
                  <p className="text-[11px] text-zinc-500">
                    {t.contact.liDesc}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="text-zinc-600 group-hover:text-white transition-colors"
              />
            </a>
            {/* EMAIL */}
            <a
              href="mailto:a.zainumm@gmail.com"
              className="p-5 border border-zinc-900 bg-zinc-950/40 backdrop-blur-xs rounded-xl flex items-center justify-between group hover:border-zinc-400 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-zinc-300">
                    Email
                  </h4>
                  <p className="text-[11px] text-zinc-500">
                    a.zainumm@gmail.com
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                className="text-zinc-600 group-hover:text-white transition-colors"
              />
            </a>
          </div>
        </div>
      </section>

      {/* MODAL PREVIEW (SUDAH DIOPTIMASI PAKAI NEXT.JS IMAGE LAZY LAYOUT) */}
      {previewImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 transition-all">
          <div className="relative max-w-4xl w-full max-h-[85vh] bg-zinc-950 border border-zinc-800 p-2 rounded-xl flex flex-col items-center">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 sm:-right-2 text-white hover:text-zinc-400 transition-colors bg-zinc-900 p-2 rounded-full border border-zinc-800 cursor-pointer z-10"
            >
              <X size={20} />
            </button>
            {/* Mengubah kontainer modal menjadi responsif Next.js Image agar loading aset raksasa tidak membekukan browser */}
            <div className="relative w-full h-[70vh] sm:h-[80vh]">
              <Image
                src={previewImage}
                alt="Preview Desain"
                fill
                sizes="(max-w-1200px) 100vw, 1200px"
                className="object-contain rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-[#060608]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500 uppercase tracking-widest font-medium">
          <div>
            © {new Date().getFullYear()} ATHA ZAINUM. All rights reserved.
          </div>
          <a href="#about" className="hover:text-white transition-colors">
            {lang === "id" ? "Kembali Ke Atas" : "Back To Top"}
          </a>
        </div>
      </footer>
    </div>
  );
}

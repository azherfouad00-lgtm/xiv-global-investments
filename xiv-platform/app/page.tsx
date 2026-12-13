
"use client";

import { useState } from "react";

const sectors = [
  {
    number: "01",
    en: "Real Estate",
    ar: "العقارات والتطوير العمراني",
    descEn:
      "Strategic property investments and landmark residential and commercial developments.",
    descAr:
      "استثمارات عقارية استراتيجية وتطوير مشاريع سكنية وتجارية ذات قيمة طويلة الأمد.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    en: "Hospitality",
    ar: "الضيافة والمنتجعات",
    descEn:
      "Distinctive hospitality concepts, destination experiences and premium developments.",
    descAr:
      "رؤى متكاملة في قطاع الضيافة والمنتجعات وتجارب الوجهات الراقية.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    en: "Healthcare",
    ar: "الرعاية الصحية",
    descEn:
      "Supporting modern healthcare infrastructure and services that improve quality of life.",
    descAr:
      "دعم البنية التحتية الصحية الحديثة والخدمات التي تسهم في تحسين جودة الحياة.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "04",
    en: "Retail & Commerce",
    ar: "التجارة والتجزئة",
    descEn:
      "Building commercial ecosystems, retail destinations and forward-looking business opportunities.",
    descAr:
      "تطوير منظومات تجارية ووجهات تسوق وفرص أعمال تستجيب لمتطلبات الأسواق المتغيرة.",
    image:
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "05",
    en: "Private Enterprise",
    ar: "المشاريع والشركات الخاصة",
    descEn:
      "Partnering with ambitious enterprises to unlock potential and create sustainable growth.",
    descAr:
      "الشراكة مع الشركات الطموحة لتعزيز إمكاناتها وبناء فرص نمو مستدامة.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "06",
    en: "Urban Development",
    ar: "التطوير الحضري",
    descEn:
      "Shaping connected, resilient and future-ready urban environments.",
    descAr:
      "المساهمة في تشكيل بيئات حضرية مترابطة ومرنة ومستعدة لمتطلبات المستقبل.",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSector, setActiveSector] = useState<string | null>(null);

  const ar = lang === "ar";

  const nav = [
    { en: "Home", ar: "الرئيسية", href: "#home" },
    { en: "About", ar: "من نحن", href: "#about" },
    { en: "Sectors", ar: "قطاعاتنا", href: "#sectors" },
    { en: "Philosophy", ar: "رؤيتنا", href: "#philosophy" },
    { en: "Contact", ar: "تواصل معنا", href: "#contact" },
  ];

  return (
    <main className="xiv-site" dir={ar ? "rtl" : "ltr"}>
      <header className="xiv-header">
        <a className="xiv-brand" href="#home" aria-label="XIV Global Investments">
          <span className="xiv-brand-mark">XIV</span>
          <span className="xiv-brand-name">
            <strong>XIV GLOBAL</strong>
            <small>INVESTMENTS</small>
          </span>
        </a>

        <nav className={`xiv-nav ${menuOpen ? "is-open" : ""}`}>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {ar ? item.ar : item.en}
            </a>
          ))}
        </nav>

        <div className="xiv-header-actions">
          <button
            className="xiv-language"
            onClick={() => setLang(ar ? "en" : "ar")}
            aria-label="Change language"
          >
            {ar ? "EN" : "عربي"}
          </button>
          <a className="xiv-header-contact" href="#contact">
            {ar ? "ابدأ التواصل" : "Get in Touch"}
            <span>↗</span>
          </a>
          <button
            className={`xiv-menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="xiv-hero" id="home">
        <div className="xiv-hero-image" />
        <div className="xiv-hero-shade" />

        <div className="xiv-hero-content">
          <div className="xiv-eyebrow">
            <span />
            {ar ? "رؤية عالمية. قيمة مستدامة." : "A GLOBAL VISION. ENDURING VALUE."}
          </div>

          <h1>
            {ar ? (
              <>
                أبعد من رأس المال.
                <br />
                <em>أبعد من اليوم.</em>
              </>
            ) : (
              <>
                Beyond Capital.
                <br />
                <em>Beyond Today.</em>
              </>
            )}
          </h1>

          <p className="xiv-hero-description">
            {ar
              ? "نؤمن بأن الاستثمار الحقيقي لا يقتصر على بناء الأصول، بل يمتد إلى صناعة الفرص وخلق قيمة تستمر للأجيال."
              : "We believe true investment goes beyond building assets. It is about creating opportunities and lasting value for generations."}
          </p>

          <div className="xiv-hero-actions">
            <a href="#about" className="xiv-button-primary">
              {ar ? "اكتشف رؤيتنا" : "Discover Our Vision"}
              <span>↗</span>
            </a>
            <a href="#sectors" className="xiv-button-text">
              {ar ? "استكشف قطاعاتنا" : "Explore Our Sectors"}
              <span>↓</span>
            </a>
          </div>
        </div>

        <div className="xiv-hero-orbit">
          <div className="xiv-orbit">
            <span className="xiv-orbit-dot" />
            <div className="xiv-orbit-inner">XIV</div>
          </div>
          <div className="xiv-orbit-slogan">
            {ar
              ? "ثقة راسخة. قيمة مستدامة."
              : "LASTING TRUST. ENDURING VALUE."}
          </div>
        </div>

        <div className="xiv-hero-bottom">
          <span>{ar ? "استثمار برؤية أبعد" : "INVESTING WITH A WIDER VISION"}</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="xiv-intro xiv-section" id="about">
        <div className="xiv-section-label">
          <span>01</span>
          {ar ? "من نحن" : "WHO WE ARE"}
        </div>

        <div className="xiv-intro-grid">
          <h2>
            {ar ? (
              <>
                نبني للمستقبل،
                <br />
                <em>لا للحظة فقط.</em>
              </>
            ) : (
              <>
                Built for the future,
                <br />
                <em>not just the moment.</em>
              </>
            )}
          </h2>

          <div className="xiv-intro-copy">
            <p>
              {ar
                ? "XIV GLOBAL INVESTMENTS هي رؤية استثمارية تسعى إلى استكشاف الفرص الواعدة وبناء شراكات استراتيجية في قطاعات متعددة، وفق منظور طويل الأمد يضع القيمة والاستدامة في المقدمة."
                : "XIV GLOBAL INVESTMENTS is an investment vision focused on identifying promising opportunities and building strategic partnerships across diverse sectors, guided by a long-term perspective that places value and sustainability first."}
            </p>
            <a href="#philosophy" className="xiv-inline-link">
              {ar ? "تعرف على فلسفتنا" : "Discover Our Philosophy"} <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="xiv-statement">
        <div className="xiv-statement-image" />
        <div className="xiv-statement-overlay" />
        <div className="xiv-statement-content">
          <span className="xiv-gold-line" />
          <p>
            {ar
              ? "القيمة الحقيقية لا تُقاس بما نمتلكه اليوم، بل بما نبنيه للغد."
              : "True value is not measured by what we own today, but by what we build for tomorrow."}
          </p>
          <small>XIV GLOBAL INVESTMENTS</small>
        </div>
      </section>

      <section className="xiv-sectors xiv-section" id="sectors">
        <div className="xiv-section-heading">
          <div>
            <div className="xiv-section-label">
              <span>02</span>
              {ar ? "مجالات اهتمامنا" : "OUR FOCUS"}
            </div>
            <h2>
              {ar ? (
                <>
                  قطاعات تصنع
                  <br />
                  <em>فرص المستقبل.</em>
                </>
              ) : (
                <>
                  Sectors shaping
                  <br />
                  <em>future opportunities.</em>
                </>
              )}
            </h2>
          </div>
          <p>
            {ar
              ? "ننظر إلى الفرص من منظور شامل، ونستكشف قطاعات تمتلك مقومات النمو والتطور على المدى الطويل."
              : "We approach opportunities with a broader perspective, exploring sectors with the potential for long-term growth and development."}
          </p>
        </div>

        <div className="xiv-sector-grid">
          {sectors.map((sector) => {
            const isActive = activeSector === sector.number;
            return (
              <button
                type="button"
                className={`xiv-sector-card ${isActive ? "expanded" : ""}`}
                key={sector.number}
                onClick={() =>
                  setActiveSector(isActive ? null : sector.number)
                }
                style={{ backgroundImage: `url("${sector.image}")` }}
                aria-expanded={isActive}
              >
                <span className="xiv-sector-number">{sector.number}</span>
                <span className="xiv-sector-card-content">
                  <span className="xiv-sector-title">
                    {ar ? sector.ar : sector.en}
                  </span>
                  <span className="xiv-sector-description">
                    {isActive
                      ? ar
                        ? sector.descAr
                        : sector.descEn
                      : ar
                        ? "اكتشف المزيد"
                        : "Discover More"}
                  </span>
                </span>
                <span className="xiv-sector-arrow">{isActive ? "−" : "↗"}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="xiv-philosophy xiv-section" id="philosophy">
        <div className="xiv-philosophy-top">
          <div className="xiv-section-label">
            <span>03</span>
            {ar ? "فلسفتنا" : "OUR PHILOSOPHY"}
          </div>
          <h2>
            {ar ? (
              <>
                رؤيتنا تتجاوز
                <br />
                <em>حدود الاستثمار.</em>
              </>
            ) : (
              <>
                Our vision goes beyond
                <br />
                <em>the boundaries of investment.</em>
              </>
            )}
          </h2>
        </div>

        <div className="xiv-principles">
          <article>
            <span>01</span>
            <h3>{ar ? "رؤية استراتيجية" : "Strategic Vision"}</h3>
            <p>
              {ar
                ? "قراءة الفرص بعقلية بعيدة المدى وفهم أعمق للتحولات والأسواق."
                : "Identifying opportunities through long-term thinking and a deeper understanding of markets."}
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>{ar ? "شراكات هادفة" : "Meaningful Partnerships"}</h3>
            <p>
              {ar
                ? "بناء علاقات تقوم على الثقة والشفافية وتوافق الرؤى."
                : "Building relationships founded on trust, transparency and shared vision."}
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>{ar ? "قيمة مستدامة" : "Enduring Value"}</h3>
            <p>
              {ar
                ? "التركيز على الأثر طويل الأمد والنمو المسؤول والمستدام."
                : "Focusing on long-term impact, responsible growth and sustainability."}
            </p>
          </article>
        </div>
      </section>

      <section className="xiv-contact" id="contact">
        <div className="xiv-contact-image" />
        <div className="xiv-contact-overlay" />
        <div className="xiv-contact-content">
          <div className="xiv-section-label">
            <span>04</span>
            {ar ? "لنبدأ حواراً" : "START A CONVERSATION"}
          </div>
          <h2>
            {ar ? (
              <>
                المستقبل يبدأ
                <br />
                <em>برؤية مشتركة.</em>
              </>
            ) : (
              <>
                The future begins
                <br />
                <em>with a shared vision.</em>
              </>
            )}
          </h2>
          <p>
            {ar
              ? "نرحب بالتواصل مع أصحاب الرؤى والفرص والشراكات الطموحة."
              : "We welcome conversations with visionary people, promising opportunities and ambitious partnerships."}
          </p>
          <a href="mailto:info@xivglobal.com" className="xiv-button-primary">
            {ar ? "تواصل معنا" : "Contact Us"} <span>↗</span>
          </a>
        </div>
      </section>

      <footer className="xiv-footer">
        <a className="xiv-brand xiv-footer-brand" href="#home">
          <span className="xiv-brand-mark">XIV</span>
          <span className="xiv-brand-name">
            <strong>XIV GLOBAL</strong>
            <small>INVESTMENTS</small>
          </span>
        </a>

        <p>
          {ar
            ? "رؤية عالمية. قيمة مستدامة."
            : "A global vision. Enduring value."}
        </p>

        <div className="xiv-footer-bottom">
          <span>© {new Date().getFullYear()} XIV GLOBAL INVESTMENTS</span>
          <span>
            {ar
              ? "المحتوى تعريفي ولا يمثل عرضاً استثمارياً أو ضماناً للعوائد."
              : "Information only. Not an investment offer or a guarantee of returns."}
          </span>
        </div>
      </footer>
    </main>
  );
}

"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import ProductStage from "./ProductStage";
import StudioCreditPill from "./StudioCreditPill";
import { STUDIO_SITE_URL } from "@/lib/studio-links";

type Lang = "en" | "th";

type Flavor = {
  id: "mango" | "pineapple" | "dragon";
  name: string;
  accent: string;
  tint: string;
  image: string;
  copy: Record<Lang, string>;
  ingredient: Record<Lang, string>;
};

const flavors: Flavor[] = [
  {
    id: "mango",
    name: "Golden Mango",
    accent: "#F5A623",
    tint: "#FDF4E4",
    image: "/products/tropica-mango-v2.png",
    copy: {
      en: "Deep tropical sweetness with a bright, crispy finish.",
      th: "หวานเข้มแบบผลไม้เมืองร้อน ตัดด้วยความกรอบสดใส",
    },
    ingredient: {
      en: "Freeze-dried mango.",
      th: "มะม่วงอบแห้งแบบแช่เยือกแข็ง",
    },
  },
  {
    id: "pineapple",
    name: "Bright Pineapple",
    accent: "#F4C542",
    tint: "#FCF7E4",
    image: "/products/tropica-pineapple-v2.png",
    copy: {
      en: "Tangy, sunny and sharply satisfying.",
      th: "เปรี้ยวสดใส จบด้วยความกรอบคมชัด",
    },
    ingredient: {
      en: "Freeze-dried pineapple.",
      th: "สับปะรดอบแห้งแบบแช่เยือกแข็ง",
    },
  },
  {
    id: "dragon",
    name: "Dragon Fruit",
    accent: "#EF665B",
    tint: "#FDEDEB",
    image: "/products/tropica-dragon-v2.png",
    copy: {
      en: "Delicate tropical flavor with a playful pink crunch.",
      th: "รสละมุนอ่อนโยน กับความกรอบสีชมพูสนุก ๆ",
    },
    ingredient: {
      en: "Freeze-dried dragon fruit.",
      th: "แก้วมังกรอบแห้งแบบแช่เยือกแข็ง",
    },
  },
];

const text = {
  en: {
    skip: "Skip to content",
    story: "Story",
    flavors: "Flavors",
    process: "Process",
    nutrition: "Nutrition",
    exploreNav: "Explore Flavors",
    menu: "Menu",
    close: "Close",
    eyebrow: "Tropical fruit, reimagined.",
    hero1: "Real fruit.",
    hero2: "Loud crunch.",
    heroCopy:
      "Meet the tropical snack that keeps the fruit and turns up the texture.",
    explore: "Explore the flavors",
    how: "See how it’s made",
    drag: "Drag to rotate",
    model: "Interactive concept pouch — drag to explore",
    storyEyebrow: "The story",
    storyTitle: "Fruit first. Everything else, simplified.",
    storyCopy:
      "TROPICA CRISP begins with ripe tropical fruit, carefully prepared and freeze-dried to create a naturally light, crisp texture.",
    storyPoints: [
      "Made with real fruit",
      "Lightweight crunch",
      "Resealable pouch",
    ],
    flavorsEyebrow: "Three flavors",
    flavorsTitle: "Pick a crunch",
    now: "Now showing:",
    selected: "Selected",
    flavor: "Flavor",
    journey: "Ingredient journey",
    journeyTitle: "From picked to crisped in three steps.",
    journeyCaption: "Illustrative shapes — the journey from fruit to crunch",
    steps: [
      {
        label: "Step 01",
        title: "Picked",
        copy: "Ripe tropical fruit selected for flavor and color.",
      },
      {
        label: "Step 02",
        title: "Prepared",
        copy: "Cleanly sliced to keep every piece simple and recognizable.",
      },
      {
        label: "Step 03",
        title: "Crisped",
        copy: "Freeze-dried into a light texture made for snacking.",
      },
    ],
    texture: "Hear the crunch before the first bite.",
    textureCaption: "Original macro study — tropical crunch in close-up",
    transparency: "Transparency",
    inside: "What’s inside",
    ingredients: "Ingredients:",
    disclaimer:
      "Final ingredient and nutrition information should be replaced with verified product data before commercial use.",
    concept: "Concept data — replace before launch",
    tableCaption: "Nutrition panel (example)",
    rows: [
      ["Serving size", "20 g"],
      ["Servings per pouch", "2"],
      ["Energy", "—"],
      ["Total sugars", "—"],
      ["Dietary fiber", "—"],
      ["Sodium", "—"],
    ],
    tableNote:
      "Values are intentionally left blank. Populate them from verified laboratory analysis for the finished product.",
    finalTitle: "Pick your tropical favorite.",
    exploreMango: "Explore Mango",
    explorePineapple: "Explore Pineapple",
    exploreDragon: "Explore Dragon Fruit",
    tagline: "Real fruit. Loud crunch.",
    site: "Site",
    contact: "Contact",
    instagram: "Instagram — placeholder handle",
    email: "Email — placeholder address",
    footer:
      "Independent concept project created for portfolio demonstration. TROPICA CRISP is a fictional brand.",
    footerStudio: "Built by",
    studioCredit: {
      label: "Concept project · Jedsada Studio",
      labelShort: "Jedsada Studio",
      expand: "About this project and the studio that built it",
      work: "See all work",
      contact: "Start a project",
    },
  },
  th: {
    skip: "ข้ามไปยังเนื้อหา",
    story: "เรื่องราว",
    flavors: "รสชาติ",
    process: "กระบวนการ",
    nutrition: "โภชนาการ",
    exploreNav: "ดูรสชาติทั้งหมด",
    menu: "เมนู",
    close: "ปิด",
    eyebrow: "ผลไม้เมืองร้อนในมุมใหม่",
    hero1: "ผลไม้แท้",
    hero2: "กรอบดังชัด",
    heroCopy:
      "ขนมผลไม้เมืองร้อนที่ยังคงความเป็นผลไม้ไว้ครบ และเพิ่มความกรอบให้ชัดขึ้น",
    explore: "สำรวจรสชาติ",
    how: "ดูวิธีการผลิต",
    drag: "ลากเพื่อหมุน",
    model: "ถุงสินค้าคอนเซปต์แบบโต้ตอบ — ลากเพื่อสำรวจ",
    storyEyebrow: "เรื่องราว",
    storyTitle: "เริ่มจากผลไม้ ที่เหลือเรียบง่าย",
    storyCopy:
      "TROPICA CRISP เริ่มจากผลไม้เมืองร้อนสุกกำลังดี เตรียมอย่างพิถีพิถัน แล้วทำแห้งแบบแช่เยือกแข็งเพื่อให้ได้เนื้อสัมผัสที่เบาและกรอบตามธรรมชาติ",
    storyPoints: ["ทำจากผลไม้จริง", "ความกรอบเบา", "ถุงปิดผนึกซ้ำได้"],
    flavorsEyebrow: "สามรสชาติ",
    flavorsTitle: "เลือกความกรอบของคุณ",
    now: "กำลังแสดง:",
    selected: "เลือกอยู่",
    flavor: "รสชาติ",
    journey: "เส้นทางของวัตถุดิบ",
    journeyTitle: "จากเก็บเกี่ยวถึงกรอบ ในสามขั้นตอน",
    journeyCaption: "รูปทรงประกอบ — เส้นทางจากผลไม้สู่ความกรอบ",
    steps: [
      {
        label: "ขั้นที่ 01",
        title: "คัดเลือก",
        copy: "คัดผลไม้เมืองร้อนสุกกำลังดี ทั้งรสและสี",
      },
      {
        label: "ขั้นที่ 02",
        title: "เตรียม",
        copy: "หั่นอย่างสะอาด ให้ทุกชิ้นเรียบง่ายและเห็นชัดว่าเป็นผลไม้อะไร",
      },
      {
        label: "ขั้นที่ 03",
        title: "ทำให้กรอบ",
        copy: "ทำแห้งแบบแช่เยือกแข็ง ให้เนื้อสัมผัสเบาพร้อมทาน",
      },
    ],
    texture: "ได้ยินเสียงกรอบ ก่อนคำแรก",
    textureCaption: "ภาพมาโครต้นฉบับ — ซูมใกล้ความกรอบแบบทรอปิคอล",
    transparency: "ความโปร่งใส",
    inside: "ส่วนประกอบภายใน",
    ingredients: "ส่วนประกอบ:",
    disclaimer:
      "ข้อมูลส่วนประกอบและโภชนาการฉบับจริง ต้องแทนที่ด้วยข้อมูลสินค้าที่ผ่านการตรวจสอบก่อนนำไปใช้เชิงพาณิชย์",
    concept: "ข้อมูลตัวอย่าง — เปลี่ยนก่อนเปิดขายจริง",
    tableCaption: "ตารางโภชนาการ (ตัวอย่าง)",
    rows: [
      ["ปริมาณต่อหนึ่งหน่วยบริโภค", "20 กรัม"],
      ["จำนวนหน่วยบริโภคต่อถุง", "2"],
      ["พลังงาน", "—"],
      ["น้ำตาลทั้งหมด", "—"],
      ["ใยอาหาร", "—"],
      ["โซเดียม", "—"],
    ],
    tableNote:
      "ค่าต่าง ๆ เว้นว่างไว้โดยเจตนา ให้กรอกจากผลวิเคราะห์ที่ผ่านการตรวจสอบของสินค้าจริง",
    finalTitle: "เลือกรสเมืองร้อนที่คุณชอบ",
    exploreMango: "สำรวจ Mango",
    explorePineapple: "สำรวจ Pineapple",
    exploreDragon: "สำรวจ Dragon Fruit",
    tagline: "ผลไม้แท้ กรอบดังชัด",
    site: "เมนู",
    contact: "ติดต่อ",
    instagram: "Instagram — บัญชีตัวอย่าง",
    email: "อีเมล — ที่อยู่ตัวอย่าง",
    footer:
      "โปรเจกต์แนวคิดอิสระ สร้างขึ้นเพื่อแสดงผลงานเท่านั้น TROPICA CRISP เป็นแบรนด์สมมติ",
    footerStudio: "ออกแบบและพัฒนาโดย",
    studioCredit: {
      label: "งานคอนเซปต์ · Jedsada Studio",
      labelShort: "Jedsada Studio",
      expand: "เกี่ยวกับงานชิ้นนี้และสตูดิโอที่สร้าง",
      work: "ดูผลงานทั้งหมด",
      contact: "คุยเรื่องโปรเจกต์",
    },
  },
} as const;

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [flavorIndex, setFlavorIndex] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [textureVisible, setTextureVisible] = useState(false);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const flavorRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const textureRef = useRef<HTMLDivElement | null>(null);

  const flavor = flavors[flavorIndex];
  const copy = text[lang];

  useEffect(() => {
    const saved = window.localStorage.getItem("tropica-lang");
    if (saved !== "th") return;

    const timeoutId = window.setTimeout(() => setLang("th"), 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("tropica-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.style.setProperty("--tc-accent", flavor.accent);
    document.documentElement.style.setProperty("--tc-tint", flavor.tint);
  }, [flavor]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveStep(Number(visible.target.getAttribute("data-step")));
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: [0, 0.25, 0.6] },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = textureRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTextureVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    const safety = window.setTimeout(() => setTextureVisible(true), 4000);
    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  const closeNav = () => setNavOpen(false);

  const chooseAndJump = (index: number) => {
    setFlavorIndex(index);
    const section = document.getElementById("flavors");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.setTimeout(
      () => flavorRefs.current[index]?.focus({ preventScroll: true }),
      reduced ? 0 : 620,
    );
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        {copy.skip}
      </a>

      <header className="site-header">
        <div className="nav-row">
          <a className="brand" href="#main" aria-label="TROPICA CRISP — home">
            <span className="brand-dot" aria-hidden="true" />
            <span lang="en">TROPICA CRISP</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#story">{copy.story}</a>
            <a href="#flavors">{copy.flavors}</a>
            <a href="#process">{copy.process}</a>
            <a href="#nutrition">{copy.nutrition}</a>
            <a className="pill pill-dark nav-cta" href="#flavors">
              {copy.exploreNav}
            </a>
          </nav>

          <div className="nav-actions">
            <div className="language-toggle" role="group" aria-label="Language / ภาษา">
              <button
                type="button"
                aria-pressed={lang === "th"}
                className={lang === "th" ? "active" : ""}
                onClick={() => setLang("th")}
                lang="th"
              >
                TH
              </button>
              <button
                type="button"
                aria-pressed={lang === "en"}
                className={lang === "en" ? "active" : ""}
                onClick={() => setLang("en")}
                lang="en"
              >
                EN
              </button>
            </div>
            <button
              className="menu-button"
              type="button"
              aria-expanded={navOpen}
              aria-controls="mobile-nav"
              onClick={() => setNavOpen((open) => !open)}
            >
              <span className="menu-lines" aria-hidden="true">
                <i />
                <i />
              </span>
              {navOpen ? copy.close : copy.menu}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          className={`mobile-nav ${navOpen ? "open" : ""}`}
          aria-label="Mobile navigation"
        >
          <a href="#story" onClick={closeNav}>{copy.story}</a>
          <a href="#flavors" onClick={closeNav}>{copy.flavors}</a>
          <a href="#process" onClick={closeNav}>{copy.process}</a>
          <a href="#nutrition" onClick={closeNav}>{copy.nutrition}</a>
          <a className="pill pill-dark" href="#flavors" onClick={closeNav}>
            {copy.exploreNav}
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 id="hero-title">
              <span>{copy.hero1}</span>
              <span className="accent-text">{copy.hero2}</span>
            </h1>
            <p className="hero-description">{copy.heroCopy}</p>
            <div className="button-row">
              <a className="pill pill-dark" href="#flavors">{copy.explore}</a>
              <a className="pill pill-outline" href="#process">{copy.how}</a>
            </div>
          </div>

          <figure className="product-figure">
            <div className="product-stage">
              <ProductStage
                accent={flavor.accent}
                flavorName={flavor.name}
                imageSrc={flavor.image}
                ariaLabel={copy.model}
              />
            </div>
            <figcaption>
              <span>{copy.model}</span>
              <span>{copy.drag}</span>
            </figcaption>
          </figure>
        </section>

        <section id="story" className="story-section dark-section" aria-labelledby="story-title">
          <div className="section-container story-grid">
            <div>
              <p className="eyebrow eyebrow-light">{copy.storyEyebrow}</p>
              <h2 id="story-title">{copy.storyTitle}</h2>
            </div>
            <div>
              <p className="lead light-copy">{copy.storyCopy}</p>
              <ol className="story-points">
                {copy.storyPoints.map((point, index) => (
                  <li key={point}>
                    <span className={`point-index point-${index}`}>0{index + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="flavors" className="flavor-section" aria-labelledby="flavors-title">
          <div className="section-container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">{copy.flavorsEyebrow}</p>
                <h2 id="flavors-title">{copy.flavorsTitle}</h2>
              </div>
              <p className="current-flavor" role="status">
                {copy.now} <strong lang="en">{flavor.name}</strong>
              </p>
            </div>

            <div className="flavor-grid">
              {flavors.map((item, index) => {
                const selected = index === flavorIndex;
                return (
                  <button
                    ref={(node) => { flavorRefs.current[index] = node; }}
                    key={item.id}
                    className={`flavor-card ${selected ? "selected" : ""}`}
                    style={
                      {
                        "--card-accent": item.accent,
                        "--card-shadow": selected ? item.accent : "transparent",
                      } as CSSProperties
                    }
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFlavorIndex(index)}
                  >
                    <span className="flavor-swatch" aria-hidden="true">
                      <img
                        src={item.image}
                        alt=""
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                      <span>0{index + 1}</span>
                    </span>
                    <span className="flavor-status">
                      {selected && <i aria-hidden="true" />}
                      {selected ? copy.selected : `${copy.flavor} 0${index + 1}`}
                    </span>
                    <strong className="flavor-name" lang="en">{item.name}</strong>
                    <span className="flavor-copy">{item.copy[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="process-section section-container" aria-labelledby="process-title">
          <p className="eyebrow">{copy.journey}</p>
          <h2 id="process-title" className="process-title">{copy.journeyTitle}</h2>
          <div className="journey-grid">
            <div className="journey-sticky">
              <div className="journey-visual" aria-hidden="true">
                <div className={`journey-scene picked ${activeStep === 0 ? "active" : ""}`}>
                  <span className="picked-fruit" />
                  <span className="picked-leaf" />
                  <span className="orbit-label">01</span>
                </div>
                <div className={`journey-scene prepared ${activeStep === 1 ? "active" : ""}`}>
                  <span />
                  <span />
                  <span />
                  <span className="orbit-label">02</span>
                </div>
                <div className={`journey-scene crisped ${activeStep === 2 ? "active" : ""}`}>
                  <span />
                  <span />
                  <span />
                  <span />
                  <span className="orbit-label">03</span>
                </div>
              </div>
              <p className="mono-caption">{copy.journeyCaption}</p>
            </div>

            <ol className="journey-steps">
              {copy.steps.map((step, index) => (
                <li
                  ref={(node) => { stepRefs.current[index] = node; }}
                  key={step.title}
                  data-step={index}
                  className={activeStep === index ? "active" : ""}
                >
                  <p className="step-label">{step.label}</p>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="texture-section" aria-labelledby="texture-title">
          <div className="section-container">
            <h2 id="texture-title">{copy.texture}</h2>
            <div
              ref={textureRef}
              className={`texture-reveal ${textureVisible ? "visible" : ""}`}
            >
              <img
                src="/tropical-crisp-texture.png"
                alt="Macro view of golden mango, pineapple, and coral dragon-fruit crisps"
              />
              <span className="texture-badge" aria-hidden="true">CRISP / 01</span>
            </div>
            <p className="mono-caption texture-caption">{copy.textureCaption}</p>
          </div>
        </section>

        <section id="nutrition" className="nutrition-section section-container" aria-labelledby="nutrition-title">
          <div className="nutrition-copy">
            <p className="eyebrow">{copy.transparency}</p>
            <h2 id="nutrition-title">{copy.inside}</h2>
            <p className="ingredient-line">
              {copy.ingredients} <strong>{flavor.ingredient[lang]}</strong>
            </p>
            <p className="nutrition-disclaimer">{copy.disclaimer}</p>
          </div>

          <div className="nutrition-panel">
            <p className="concept-banner">{copy.concept}</p>
            <table>
              <caption>{copy.tableCaption}</caption>
              <tbody>
                {copy.rows.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="table-note">{copy.tableNote}</p>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="final-title">
          <div className="section-container final-inner">
            <p className="cta-kicker">TROPICA / 03 FLAVORS</p>
            <h2 id="final-title">{copy.finalTitle}</h2>
            <div className="button-row cta-buttons">
              <button type="button" className="pill pill-dark" onClick={() => chooseAndJump(0)}>
                {copy.exploreMango}
              </button>
              <button type="button" className="pill pill-dark" onClick={() => chooseAndJump(1)}>
                {copy.explorePineapple}
              </button>
              <button type="button" className="pill pill-dark" onClick={() => chooseAndJump(2)}>
                {copy.exploreDragon}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <strong lang="en">TROPICA CRISP</strong>
              <p>{copy.tagline}</p>
            </div>
            <div>
              <p className="footer-label">{copy.site}</p>
              <nav aria-label="Footer navigation">
                <a href="#story">{copy.story}</a>
                <a href="#flavors">{copy.flavors}</a>
                <a href="#process">{copy.process}</a>
              </nav>
            </div>
            <div>
              <p className="footer-label">{copy.contact}</p>
              <ul className="contact-list">
                <li>{copy.instagram}</li>
                <li>{copy.email}</li>
              </ul>
            </div>
          </div>
          <p className="footer-disclaimer">
            {copy.footer}{" "}
            {copy.footerStudio}{" "}
            <a
              className="footer-studio-link"
              href={STUDIO_SITE_URL}
              target="_blank"
              rel="noreferrer"
            >
              Jedsada Creative Technology Studio
            </a>
            .
          </p>
        </div>
      </footer>

      <StudioCreditPill copy={copy.studioCredit} />
    </div>
  );
}

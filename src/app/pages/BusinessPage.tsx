import { motion } from "motion/react";
import { Link } from "react-router";
import { PageLayout } from "../components/PageLayout";
import { PageHero } from "../components/PageHero";
import {
  QuoteBand,
  SectionDivider,
  IbmGrid,
  HoneycombPattern,
  LogisticsMesh,
  GiantNumber,
} from "../components/BrandDecor";
import { GoldCheck } from "../components/BrandIcons";
import { FadeImage } from "../components/FadeImage";
import { Gallery } from "../components/Gallery";
import { ArisSection } from "../components/ArisSection";
import { SemeySection } from "../components/SemeySection";
import { useCms } from "../cms/store";
import { safeHttpUrl } from "../lib/safeUrl";
import type { DirectionItem } from "../cms/types";

import ecobornHero from "../../assets/ecoborn-5.webp";
import ecobornFacility from "../../assets/ecoborn-3.webp";
import ecobornBoilers from "../../assets/ecoborn-2.webp";
import ecobornStorage from "../../assets/ecoborn-1.webp";
import ecobornLine from "../../assets/ecoborn-6.webp";
import ecobornSeeds from "../../assets/ecoborn-4.webp";
import jibField from "../../assets/jib/field.webp";
import importPanorama from "../../assets/import.webp";
import bannerBusiness from "../../assets/banner11.webp";
import ecobornLogo from "../../assets/ecoborn-logo.svg";

const GOLD = "#C9A24B";
const GOLD_LIGHT = "#E8C97A";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
} as const;

/* ─── EcoBorn (Производство) ─────────────────── */
const ECOBORN_BRANDS = [
  { name: "ЛЕККЕР", note: "Флагманский бренд · рафинированное масло", featured: true },
  { name: "Златожар", note: "Подсолнечное масло" },
  { name: "Донской Янтарь", note: "Подсолнечное масло" },
  { name: "Нонна", note: "Подсолнечное масло" },
  { name: "Чойс", note: "Подсолнечное масло" },
  { name: "Рамазан", note: "Подсолнечное масло" },
];
const ECOBORN_ADV = [
  "Собственная железнодорожная ветка на территории комплекса",
  "Рафинированное, дезодорированное и вымороженное масло",
  "Поставки на внутренний рынок и в соседние регионы",
  "Один из крупнейших экспортёров отрасли в стране",
];

const IMPORT_POINTS = [
  "Прямые отношения с производителями",
  "Международная логистика и управление запасами",
  "Региональная дистрибуция по Узбекистану",
  "Оптовые продажи и работа с ключевыми клиентами",
];
const HORECA_POINTS = [
  "Поставки предприятиям HoReCa и пищевым производствам",
  "Специализированный ассортимент и крупная фасовка",
  "Решения для регулярных поставок",
  "Профессиональный коммерческий канал, не отдельная компания",
];
const TRADE_POINTS = [
  "Прямая работа с производителями из России, Казахстана и других стран",
  "Закупка, импорт и движение продукции между рынками",
  "Контрактование, ВЭД и международные расчёты",
  "Транспортная цепочка до рынка реализации",
];
const LOGISTICS_POINTS = [
  "Международные железнодорожные и автомобильные перевозки",
  "Управление товарами в пути",
  "Региональное складирование и внутреннее распределение",
  "Логистический и распределительный центр Акча (г. Ангрен) — запуск в 2027 году",
];
const PROJECT_POINTS = [
  "ARIS — запуск завода планируется в 2027 году, Казахстан",
  "SEMEY — запуск завода планируется в 2027 году, Казахстан",
  "Акча — логистический и распределительный центр, г. Ангрен, запуск в 2027 году",
  "Торговый дом в Афганистане — действующий",
];

function DirHeader({ dir }: { dir?: DirectionItem }) {
  if (!dir) return null;
  return (
    <motion.div {...reveal} style={{ marginBottom: 40 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
        <span style={{ fontSize: "clamp(34px, 4vw, 52px)", fontWeight: 800, color: "rgba(213,162,81,0.35)", lineHeight: 1, letterSpacing: "-0.03em" }}>
          {dir.number}
        </span>
        <div>
          <div style={{ color: GOLD, fontSize: 14, fontWeight: 700, letterSpacing: "0.18em", marginBottom: 10 }}>
            {dir.tagline.toUpperCase()}
          </div>
          <h2 style={{ fontSize: "clamp(32px, 3.9vw, 54px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.08, margin: 0 }}>
            {dir.name}
          </h2>
        </div>
      </div>
      <p className="ng-bz-lead" style={{ color: "rgba(255,255,255,0.78)", fontSize: 19, lineHeight: 1.75, maxWidth: 780, marginTop: 22, marginBottom: 0 }}>
        {dir.desc}
      </p>
    </motion.div>
  );
}

/** Info block for directions without a dedicated page. `reverse` puts the photo on the left (desktop) */
function InfoDirection({
  dir,
  points,
  img,
  reverse = false,
  position,
}: {
  dir?: DirectionItem;
  points: string[];
  img?: string;
  reverse?: boolean;
  position?: string;
}) {
  return (
    <div className={`ng-grid-2 ${reverse ? "ng-bz-rev" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
      <div>
        <DirHeader dir={dir} />
        <motion.div {...reveal} style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 580 }}>
          {points.map((p) => (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", padding: "18px 22px" }}>
              <GoldCheck size={17} />
              <span className="ng-bz-point" style={{ color: "rgba(255,255,255,0.9)", fontSize: 17 }}>{p}</span>
            </div>
          ))}
        </motion.div>
      </div>
      {img && <FadeImage src={img} alt={dir?.name ?? ""} position={position} />}
    </div>
  );
}

export function BusinessPage() {
  const { data } = useCms();
  const directions = [...data.business.directions].filter((d) => d.published).sort((a, b) => a.order - b.order);
  const dir = (id: string) => directions.find((d) => d.id === id);
  const jib = data.jib;
  const ecobornUrl = safeHttpUrl(data.companies.find((c) => c.id === "ecoborn")?.website) || "https://ecoborn.uz";
  const jibProducts = [...(jib?.products ?? [])].sort((a, b) => a.order - b.order);

  return (
    <PageLayout title="Направления бизнеса — Nobel Group" description="Производство, импорт и дистрибуция, логистика, международная торговля, HoReCa и инвестиционные проекты Nobel Group.">
      <PageHero
        eyebrow="НАПРАВЛЕНИЯ БИЗНЕСА"
        title="От производства"
        titleAccent="до рынка."
        subtitle="Nobel Group объединяет взаимосвязанные направления: производство продуктов питания, международную торговлю и импорт, логистику, складскую инфраструктуру, дистрибуцию и продажи."
        crumbs={[{ label: "Направления бизнеса" }]}
        bgImage={bannerBusiness}
      />

      {/* Quick nav */}
      <section className="ng-sec-pad-sm" style={{ background: "var(--ng-void)", padding: "34px 40px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="ng-bz-quicknav">
          {directions.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, whiteSpace: "nowrap", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.85)", textDecoration: "none", transition: "all 0.25s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(213,162,81,0.5)"; e.currentTarget.style.color = GOLD; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
            >
              <span style={{ color: GOLD, fontWeight: 700 }}>{d.number}</span>
              {d.name}
            </a>
          ))}
        </div>
      </section>

      <section id="import" className="ng-sec-pad" style={{ background: "var(--ng-charcoal)", padding: "100px 80px", position: "relative", overflow: "hidden", scrollMarginTop: 90 }}>
        <HoneycombPattern opacity={0.03} />
        <div className="ng-decor"><GiantNumber n="01" /></div>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="ng-grid-2" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.25fr", gap: 56, alignItems: "center" }}>
            <div>
              <DirHeader dir={dir("import")} />
              <motion.div {...reveal} style={{ marginTop: 8 }}>
                <a href="https://nobeltrade.uz" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid rgba(213,162,81,0.5)", color: GOLD, textDecoration: "none", fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", padding: "15px 30px" }}>
                  NOBELTRADE.UZ →
                </a>
              </motion.div>
            </div>
            <div>
              {/* whole panorama, nothing cropped */}
              <FadeImage src={importPanorama} alt={dir("import")?.name ?? ""} aspect="1600 / 671" minHeight={0} />
              <motion.div {...reveal} className="ng-bz-points2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 18 }}>
                {IMPORT_POINTS.map((pt) => (
                  <div key={pt} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", padding: "16px 18px" }}>
                    <GoldCheck size={17} />
                    <span className="ng-bz-point" style={{ color: "rgba(255,255,255,0.9)", fontSize: 16, lineHeight: 1.4 }}>{pt}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 02 · Производство — EcoBorn + J.I.B. ═══ */}
      <section id="production" className="ng-sec-pad" style={{ background: "linear-gradient(165deg, #12110F 0%, #1A1712 50%, #12110F 100%)", padding: "100px 80px", position: "relative", overflow: "hidden", scrollMarginTop: 90 }}>
        <LogisticsMesh opacity={0.06} />
        <div className="ng-decor"><GiantNumber n="02" /></div>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <DirHeader dir={dir("production")} />

          {/* — EcoBorn — */}
          <motion.div {...reveal} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12, marginBottom: 26 }}>
            <img src={ecobornLogo} alt="EcoBorn" style={{ width: 58, height: 58, objectFit: "contain" }} />
            <div>
              <div style={{ color: "#FFFFFF", fontSize: 28, fontWeight: 800 }}>EcoBorn <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 500, fontSize: 19 }}>INC</span></div>
              <div style={{ color: "#8FCD1E", fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", marginTop: 6 }}>ДЕЙСТВУЮЩЕЕ ПРЕДПРИЯТИЕ · УЗБЕКИСТАН</div>
            </div>
          </motion.div>

          <div className="ng-grid-2 ng-bz-rev" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", marginBottom: 48 }}>
            <motion.div {...reveal}>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 18, lineHeight: 1.8, marginBottom: 24 }}>
                Ecoborn INC — маслоэкстракционный комплекс в Ташкенте (с 2016 года). Производит рафинированное,
                дезодорированное и вымороженное подсолнечное масло и подсолнечный шрот, входит в число крупнейших
                экспортёров отрасли в Узбекистане.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {ECOBORN_ADV.map((a) => (
                  <div key={a} style={{ display: "flex", alignItems: "center", gap: 14, color: "rgba(255,255,255,0.88)", fontSize: 16.5 }}>
                    <GoldCheck size={16} /> {a}
                  </div>
                ))}
              </div>
            </motion.div>
            <Gallery
              images={[
                { src: dir("production")?.img || ecobornHero, alt: "Производство EcoBorn" },
                { src: ecobornHero, alt: "Территория и автоцистерны" },
                { src: ecobornFacility, alt: "Заводской комплекс" },
                { src: ecobornBoilers, alt: "Котельная" },
                { src: ecobornStorage, alt: "Склад сырья" },
                { src: ecobornLine, alt: "Линия розлива масла" },
                { src: ecobornSeeds, alt: "Семена подсолнечника" },
              ]}
            />
          </div>

          {/* brands */}
          <motion.div {...reveal}>
            <div style={{ color: GOLD, fontSize: 14, fontWeight: 700, letterSpacing: "0.16em", marginBottom: 18 }}>БРЕНДЫ ПОДСОЛНЕЧНОГО МАСЛА</div>
            <div className="ng-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 30 }}>
              {ECOBORN_BRANDS.map((b) => (
                <div key={b.name} style={{ background: b.featured ? "linear-gradient(150deg, rgba(213,162,81,0.14), var(--ng-elevated))" : "var(--ng-elevated)", border: b.featured ? "1px solid rgba(213,162,81,0.45)" : "1px solid rgba(255,255,255,0.07)", borderLeft: `2px solid ${GOLD}`, padding: "20px 22px", boxSizing: "border-box", minHeight: 100 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ color: "#FFFFFF", fontSize: 21, fontWeight: 800 }}>{b.name}</div>
                    {b.featured && <span style={{ color: "#0A0A0A", background: GOLD, fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", padding: "3px 7px" }}>ФЛАГМАН</span>}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.68)", fontSize: 14.5, marginTop: 10 }}>{b.note}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal} style={{ marginBottom: 8 }}>
            <a href={ecobornUrl} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid rgba(213,162,81,0.5)`, color: GOLD, textDecoration: "none", fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", padding: "15px 30px" }}>
              ПЕРЕЙТИ НА ECOBORN.UZ →
            </a>
          </motion.div>

          {/* divider between production assets */}
          <div style={{ height: 1, background: "rgba(255,255,255,0.09)", margin: "56px 0" }} />

          {jib && (
            <>
              <motion.div {...reveal} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26, flexWrap: "wrap" }}>
                {jib.logoUrl && <img src={jib.logoUrl} alt="J.I.B. INVEST" style={{ height: 56, width: "auto", maxWidth: 300, objectFit: "contain" }} />}
                <div>
                  <div style={{ color: GOLD_LIGHT, fontSize: 17, fontWeight: 600 }}>{jib.titleAccent}</div>
                  <div style={{ color: GOLD, fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", marginTop: 6 }}>ПРОИЗВОДСТВЕННЫЙ АКТИВ · РОССИЯ</div>
                </div>
              </motion.div>

              <div className="ng-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", marginBottom: 48 }}>
                <motion.div {...reveal}>
                  <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 18, lineHeight: 1.8, marginBottom: 22 }}>{jib.about}</p>
                  <div style={{ borderLeft: `3px solid ${GOLD}`, background: "rgba(201,162,75,0.06)", padding: "20px 24px" }}>
                    <div style={{ color: GOLD, fontSize: 13, fontWeight: 700, letterSpacing: "0.16em", marginBottom: 10 }}>МИССИЯ</div>
                    <p style={{ color: "rgba(255,255,255,0.92)", fontSize: 17.5, lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>«{jib.mission}»</p>
                  </div>
                </motion.div>
                <Gallery
                  images={[
                    { src: jib.aboutImage, alt: "Продукция завода", position: "center 62%" },
                    { src: jibField, alt: "Подсолнечные поля" },
                  ]}
                />
              </div>

              {/* products */}
              <motion.div {...reveal}>
                <div style={{ color: GOLD, fontSize: 14, fontWeight: 700, letterSpacing: "0.16em", marginBottom: 18 }}>МАРКИ ЗАВОДА</div>
                <div className="ng-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 30 }}>
                  {jibProducts.map((p) => (
                    <div key={p.id} style={{ position: "relative", border: "1px solid rgba(255,255,255,0.08)", background: "radial-gradient(120% 80% at 50% 0%, rgba(232,201,122,0.10), transparent 60%), var(--ng-elevated)", padding: "12px 12px 22px", borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "stretch", textAlign: "center" }}>
                      {p.img && (
                        <div style={{ position: "relative", height: 330, marginBottom: 14 }}>
                          {/* soft golden glow behind the bottles */}
                          <div aria-hidden style={{ position: "absolute", inset: "-4% 8%", background: "radial-gradient(ellipse at center, rgba(232,201,122,0.20) 0%, transparent 68%)", pointerEvents: "none" }} />
                          {/* photo edges dissolve into the card (transparent fade), nothing is cropped */}
                          <img
                            src={p.img}
                            alt={p.name}
                            style={{
                              position: "relative",
                              display: "block",
                              height: "100%",
                              width: "auto",
                              maxWidth: "100%",
                              margin: "0 auto",
                              WebkitMaskImage: "linear-gradient(to right, transparent 0, rgba(0,0,0,0.55) 3%, #000 7%, #000 93%, rgba(0,0,0,0.55) 97%, transparent 100%), linear-gradient(to bottom, transparent 0, rgba(0,0,0,0.55) 3%, #000 7%, #000 93%, rgba(0,0,0,0.55) 97%, transparent 100%)",
                              maskImage: "linear-gradient(to right, transparent 0, rgba(0,0,0,0.55) 3%, #000 7%, #000 93%, rgba(0,0,0,0.55) 97%, transparent 100%), linear-gradient(to bottom, transparent 0, rgba(0,0,0,0.55) 3%, #000 7%, #000 93%, rgba(0,0,0,0.55) 97%, transparent 100%)",
                              WebkitMaskComposite: "source-in",
                              maskComposite: "intersect",
                            }}
                          />
                        </div>
                      )}
                      <div style={{ color: "#FFFFFF", fontSize: 21, fontWeight: 800, marginBottom: 8, padding: "0 10px" }}>{p.name}</div>
                      <p style={{ color: "rgba(255,255,255,0.68)", fontSize: 15, lineHeight: 1.65, margin: 0, padding: "0 10px" }}>{p.note}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* standards */}
              {jib.standards?.length > 0 && (
                <motion.div {...reveal} style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 30 }}>
                  {jib.standards.map((s) => (
                    <div key={s} style={{ border: `1px solid rgba(213,162,81,0.4)`, background: "rgba(201,162,75,0.06)", color: GOLD_LIGHT, fontSize: 14.5, fontWeight: 700, padding: "12px 18px" }}>{s}</div>
                  ))}
                </motion.div>
              )}

              <motion.div {...reveal}>
                <a href={safeHttpUrl(jib.website) || "https://www.vmpz.pro/"} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid rgba(213,162,81,0.5)`, color: GOLD, textDecoration: "none", fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", padding: "15px 30px" }}>
                  ПЕРЕЙТИ НА САЙТ ЗАВОДА →
                </a>
              </motion.div>
            </>
          )}

        </div>
      </section>

      <section id="logistics" className="ng-sec-pad" style={{ background: "var(--ng-void)", padding: "100px 80px", position: "relative", overflow: "hidden", scrollMarginTop: 90 }}>
        <IbmGrid opacity={0.02} />
        <div className="ng-decor"><GiantNumber n="03" /></div>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <InfoDirection dir={dir("logistics")} points={LOGISTICS_POINTS} img={dir("logistics")?.img} position="58% 62%" reverse />
        </div>
      </section>

      <section id="trade" className="ng-sec-pad" style={{ background: "var(--ng-charcoal)", padding: "100px 80px", position: "relative", overflow: "hidden", scrollMarginTop: 90 }}>
        <HoneycombPattern opacity={0.03} />
        <div className="ng-decor"><GiantNumber n="04" /></div>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <InfoDirection dir={dir("trade")} points={TRADE_POINTS} img={dir("trade")?.img} position="24% 50%" />
        </div>
      </section>

      <section id="horeca" className="ng-sec-pad" style={{ background: "var(--ng-void)", padding: "100px 80px", position: "relative", overflow: "hidden", scrollMarginTop: 90 }}>
        <IbmGrid opacity={0.02} />
        <div className="ng-decor"><GiantNumber n="05" /></div>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <InfoDirection dir={dir("horeca")} points={HORECA_POINTS} img={dir("horeca")?.img} reverse />
        </div>
      </section>

      <section id="projects" className="ng-sec-pad" style={{ background: "var(--ng-charcoal)", padding: "80px 80px 20px", position: "relative", overflow: "hidden", scrollMarginTop: 90 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <InfoDirection dir={dir("projects")} points={PROJECT_POINTS} />
        </div>
      </section>

      <ArisSection />
      <SemeySection />

      <QuoteBand
        quote="Опыт работы с крупными объёмами, региональная сеть и гибкая партнёрская модель — наша операционная сила."
        author="Nobel Group"
        role="Направления деятельности"
      />

      <section className="ng-sec-pad" style={{ background: "var(--ng-void)", padding: "60px 80px 40px", textAlign: "center" }}>
        <Link
          to="/partnership#partner-form"
          style={{ display: "inline-block", background: GOLD, color: "#0A0A0A", textDecoration: "none", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", padding: "14px 30px" }}
        >
          ОБСУДИТЬ СОТРУДНИЧЕСТВО →
        </Link>
      </section>

      <SectionDivider mark="diamond" />

      <style>{`
        @media (max-width: 900px) {
          .ng-grid-2 { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </PageLayout>
  );
}

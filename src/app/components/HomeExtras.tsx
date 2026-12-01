import { useRef } from "react";
import { Link } from "react-router";
import { motion, useInView } from "motion/react";
import { ArrowRight, Briefcase, Building2, Check, Handshake, Instagram, MapPin, Phone, Send, Tags, type LucideIcon } from "lucide-react";
import { IbmGrid, LogisticsMesh } from "./BrandDecor";
import { useCms } from "../cms/store";
import { pickSrc } from "../lib/images";
import { safeInstagram, safeTelegram } from "../lib/safeUrl";
import careersPhoto from "../../assets/careers-team.webp";

const GOLD = "#C9A24B";
const GOLD_LIGHT = "#E8C97A";

function Eyebrow({ children, center = false }: { children: string; center?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: center ? "center" : "flex-start", gap: 12, marginBottom: 18 }}>
      <div style={{ width: 24, height: 1, background: GOLD }} />
      <span style={{ color: GOLD, fontSize: 13, fontWeight: 600, letterSpacing: "0.26em" }}>{children}</span>
      {center && <div style={{ width: 24, height: 1, background: GOLD }} />}
    </div>
  );
}

const h2: React.CSSProperties = { margin: 0, color: "#fff", fontSize: "clamp(28px, 3.4vw, 46px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 };

/** the earliest year in the history list → "N years" (same rule as the About page headline) */
function useYears() {
  const { data } = useCms();
  const first = Math.min(...data.milestones.filter((m) => m.published).map((m) => parseInt(m.year, 10)).filter((y) => y > 0), new Date().getFullYear());
  return Math.max(new Date().getFullYear() - first, 1);
}

/* ─────────────────────────── 1 · the site at a glance (About · Business · Brands · Partners) ─────────────────────────── */

function CardHead({ icon: Icon, eyebrow, title }: { icon: LucideIcon; eyebrow: string; title: string }) {
  return (
    <div className="ng-hs-head">
      <span className="ng-home-card-icon"><Icon size={24} strokeWidth={1.6} /></span>
      <span>
        <span className="ng-hs-eyebrow">{eyebrow}</span>
        <span className="ng-hs-title">{title}</span>
      </span>
    </div>
  );
}

function Stat({ big, unit }: { big: string; unit: string }) {
  return (
    <div className="ng-hs-stat">
      <span className="ng-hs-big">{big}</span>
      <span className="ng-hs-unit">{unit}</span>
    </div>
  );
}

export function HomeSections() {
  const { data } = useCms();
  const years = useYears();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const milestones = data.milestones.filter((m) => m.published);
  const companies = data.companies.filter((c) => c.published);
  const directions = [...data.business.directions].filter((d) => d.published).sort((a, b) => a.order - b.order);
  const own = [...data.brands.own].sort((a, b) => a.order - b.order);
  const packs = own.filter((b) => b.img && !b.img.includes("mark-"));
  const partners = [...(data.brands.partners ?? [])].sort((a, b) => a.order - b.order);
  const audiences = [...data.partnership.audiences].filter((a) => a.published).sort((a, b) => a.order - b.order);
  const countries = Array.from(new Set(data.geography.rows.map((r) => r.value.split("—")[0].trim()).filter(Boolean)));
  const marks = milestones.filter((m) => m.logo);

  const reveal = (i: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { delay: 0.08 + i * 0.09, duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });

  return (
    <section ref={ref} className="ng-sec-pad" style={{ background: "var(--ng-charcoal)", padding: "100px 40px", position: "relative", overflow: "hidden" }}>
      <IbmGrid opacity={0.02} />
      <div style={{ maxWidth: 1500, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ textAlign: "center", marginBottom: 52 }}>
          <Eyebrow center>NOBEL GROUP КОРОТКО</Eyebrow>
          <h2 style={h2}>
            Что такое Nobel Group — <span style={{ color: GOLD }}>коротко и по делу.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 17, lineHeight: 1.7, maxWidth: 760, margin: "16px auto 0" }}>
            Производство, торговля, дистрибуция и логистика продуктов питания. Вот главное из каждого раздела сайта — нажмите на карточку, чтобы узнать подробнее.
          </p>
        </motion.div>

        <div className="ng-hs-grid">
          {/* About */}
          <motion.article {...reveal(0)} className="ng-hs-card ng-hs-5">
            <CardHead icon={Building2} eyebrow="РАЗДЕЛ «О ГРУППЕ»" title="Кто мы" />
            <Stat big={String(years)} unit="лет истории" />
            <p className="ng-hs-lead">От первых поставок продуктов питания до группы компаний, которая объединяет производство, импорт, дистрибуцию и логистику.</p>
            <ul className="ng-hs-facts">
              <li><Check size={16} /> {companies.length} компаний и направлений в структуре группы</li>
              <li><Check size={16} /> {milestones.length} ключевых этапов развития — от {Math.min(...milestones.map((m) => parseInt(m.year, 10)).filter((y) => y > 0))} года</li>
              {countries.length > 0 && <li><Check size={16} /> Присутствие: {countries.join(", ")}</li>}
            </ul>
            {marks.length > 0 && (
              <div className="ng-hs-marks" aria-label="Компании группы">
                {marks.slice(0, 6).map((m) => (
                  <span key={m.id} className="ng-hs-mark" title={m.title}><img src={m.logo} alt={m.title} loading="lazy" draggable={false} /></span>
                ))}
              </div>
            )}
            <Link to="/about" className="ng-solid-link ng-hs-cta">Подробнее о группе <ArrowRight size={16} /></Link>
          </motion.article>

          {/* Business */}
          <motion.article {...reveal(1)} className="ng-hs-card ng-hs-7">
            <CardHead icon={Briefcase} eyebrow="РАЗДЕЛ «БИЗНЕС»" title="Чем мы занимаемся" />
            <Stat big={String(directions.length)} unit="направлений бизнеса" />
            <p className="ng-hs-lead">Единая цепочка от производства и международной закупки до склада, логистики и продажи клиенту. Выберите направление:</p>
            <div className="ng-hs-dirs">
              {directions.map((d, i) => (
                <Link key={d.id} to={`/business#${d.id}`} className="ng-hs-dir" style={{ backgroundImage: `url(${pickSrc(d.img, 3)})` }}>
                  <span className="ng-hs-dir-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ng-hs-dir-name">{d.name}</span>
                </Link>
              ))}
            </div>
            <Link to="/business" className="ng-solid-link ng-hs-cta">Все направления <ArrowRight size={16} /></Link>
          </motion.article>

          {/* Brands */}
          <motion.article {...reveal(2)} className="ng-hs-card ng-hs-7">
            <CardHead icon={Tags} eyebrow="РАЗДЕЛ «БРЕНДЫ И ПРОДУКЦИЯ»" title="Что мы производим и поставляем" />
            <div className="ng-hs-stats2">
              <Stat big={String(own.length)} unit="собственных марок масла" />
              <Stat big={String(partners.length)} unit="партнёров по поставкам" />
            </div>
            <p className="ng-hs-lead">Подсолнечное масло EcoBorn и J.I.B. INVEST для дома и HoReCa — рафинированное, дезодорированное, без ГМО. Фасовка от 0,5 до 20 литров.</p>
            {packs.length > 0 && (
              <div className="ng-hs-packs">
                {packs.map((b) => (
                  <span key={b.id} className="ng-hs-pack" title={b.name}><img src={b.img} alt={b.name} loading="lazy" draggable={false} /><span>{b.name}</span></span>
                ))}
              {own.length > packs.length && (
                  <Link to="/brands" className="ng-hs-pack ng-hs-pack-more"><b>+{own.length - packs.length}</b><span>и другие марки</span></Link>
                )}
              </div>
            )}
            {partners.length > 0 && (
              <div className="ng-hs-logos" aria-label="Партнёры">
                {partners.map((pt) => (
                  <span key={pt.id} className="ng-hs-logo" title={pt.name}><img src={pt.logo} alt={pt.name} loading="lazy" draggable={false} /></span>
                ))}
              </div>
            )}
            <Link to="/brands" className="ng-solid-link ng-hs-cta">Бренды и партнёры <ArrowRight size={16} /></Link>
          </motion.article>

          {/* Partnership */}
          <motion.article {...reveal(3)} className="ng-hs-card ng-hs-5">
            <CardHead icon={Handshake} eyebrow="РАЗДЕЛ «ПАРТНЁРАМ»" title="С кем и как работаем" />
            <Stat big={String(audiences.length)} unit="форматов сотрудничества" />
            <p className="ng-hs-lead">Для производителей, торговых сетей, оптовиков, HoReCa и инвесторов. Подберём формат, который подходит вашему бизнесу.</p>
            <ul className="ng-hs-list">
              {audiences.map((a) => (
                <li key={a.id}>
                  <span className="ng-hs-tick"><Check size={14} strokeWidth={2.6} /></span>
                  <span><b>{a.label}</b><small>{a.subtitle}</small></span>
                </li>
              ))}
            </ul>
            <Link to="/partnership" className="ng-solid-link ng-hs-cta">Стать партнёром <ArrowRight size={16} /></Link>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── 2 · history preview ─────────────────────────── */

export function HomeTimeline() {
  const { data } = useCms();
  const years = useYears();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const items = data.milestones
    .filter((m) => m.published)
    .sort((a, b) => (parseInt(a.year, 10) || 0) - (parseInt(b.year, 10) || 0) || a.order - b.order);
  if (!items.length) return null;

  return (
    <section ref={ref} className="ng-sec-pad" style={{ background: "var(--ng-void)", padding: "100px 40px", position: "relative", overflow: "hidden" }}>
      <LogisticsMesh opacity={0.05} />
      <div style={{ maxWidth: 1500, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap", marginBottom: 44 }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
            <Eyebrow>ИСТОРИЯ ГРУППЫ</Eyebrow>
            <h2 style={h2}>
              {years} лет пути — <span style={{ color: GOLD }}>от первых поставок до группы компаний.</span>
            </h2>
          </motion.div>
          <Link to="/about#history" className="ng-ghost-link">Вся история →</Link>
        </div>

        <div className="ng-home-tl">
          {items.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.05 + i * 0.05, duration: 0.55 }} className="ng-home-tl-item">
              <span className="ng-home-tl-year">{m.year}</span>
              <span className="ng-home-tl-dot" aria-hidden />
              {m.logo && <img src={m.logo} alt="" loading="lazy" draggable={false} className="ng-home-tl-logo" />}
              <span className="ng-home-tl-title">{m.title}</span>
              <span className="ng-home-tl-tag">{m.tag}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── 3 · careers + contacts ─────────────────────────── */

export function HomeCareersContact() {
  const { data } = useCms();
  const c = data.contact;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const handle = (u: string) => (u.match(/(?:instagram\.com|t\.me)\/([^/?#]+)/i)?.[1] ? "@" + u.match(/(?:instagram\.com|t\.me)\/([^/?#]+)/i)![1] : u);
  const instagram = safeInstagram(c.instagram);
  const telegram = safeTelegram(c.telegram);
  const rows = [
    c.phone && { icon: Phone, label: c.phone, href: "tel:" + c.phone.replace(/[^\d+]/g, "") },
    telegram && { icon: Send, label: handle(telegram), href: telegram },
    instagram && { icon: Instagram, label: handle(instagram), href: instagram },
    c.address && { icon: MapPin, label: c.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery || c.address)}` },
  ].filter(Boolean) as { icon: LucideIcon; label: string; href: string }[];

  return (
    <section ref={ref} className="ng-sec-pad" style={{ background: "var(--ng-charcoal)", padding: "100px 40px", position: "relative", overflow: "hidden" }}>
      <IbmGrid opacity={0.02} />
      <div className="ng-home-split" style={{ maxWidth: 1500, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, x: -28 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="ng-home-careers" style={{ backgroundImage: `url(${pickSrc(careersPhoto, 2)})` }}>
          <div className="ng-home-careers-in">
            <Eyebrow>КАРЬЕРА</Eyebrow>
            <h3 style={{ ...h2, fontSize: "clamp(26px, 2.8vw, 38px)", marginBottom: 14 }}>Растите вместе <span style={{ color: GOLD_LIGHT }}>с Nobel Group.</span></h3>
            <p style={{ color: "rgba(255,255,255,0.86)", fontSize: 16, lineHeight: 1.7, margin: "0 0 24px", maxWidth: 480 }}>
              Продажи, логистика, закупки и ВЭД, HoReCa, маркетинг и управление — присылайте резюме, мы свяжемся, когда появится подходящая возможность.
            </p>
            <Link to="/careers" className="ng-solid-link">Смотреть карьеру →</Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 28 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="ng-home-contact">
          <Eyebrow>КОНТАКТЫ</Eyebrow>
          <h3 style={{ ...h2, fontSize: "clamp(26px, 2.8vw, 38px)", marginBottom: 22 }}>Мы на связи <span style={{ color: GOLD }}>каждый день.</span></h3>
          <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
            {rows.map((r) => {
              const Icon = r.icon;
              return (
                <a key={r.label} href={r.href} className="ng-home-contact-row" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <span className="ng-home-card-icon" style={{ width: 44, height: 44 }}><Icon size={20} strokeWidth={1.6} /></span>
                  <span style={{ color: "#fff", fontSize: 17, fontWeight: 600, lineHeight: 1.35, minWidth: 0, wordBreak: "break-word" }}>{r.label}</span>
                </a>
              );
            })}
          </div>
          <Link to="/contacts" className="ng-ghost-link">Все контакты и карта →</Link>
        </motion.div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./contact-form";
import { copy, languageLinks, type Locale } from "./copy";
import { Icon, TechMark } from "./icons";
import { ProjectGallery } from "./project-gallery";

const technologies = ["Laravel", "Flutter", "Next.js", "Express.js", "REST API"] as const;

const services = [
  {
    icon: "screen",
    id: "web",
    stack: "Laravel · Next.js",
  },
  {
    icon: "phone",
    id: "mobile",
    stack: "Flutter · REST API",
  },
  {
    icon: "code",
    id: "api",
    stack: "Laravel · Express.js",
  },
] as const;

export function Portfolio({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const configuredEmail = process.env.PORTFOLIO_EMAIL?.trim();
  const email = configuredEmail && /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(configuredEmail)
    ? configuredEmail
    : undefined;

  return (
    <>
      <a className="skip-link" href="#konten">{text.skipLink}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#beranda" aria-label={text.homeLabel}>
            <span className="brand-icon"><Icon name="code" size={20} /></span>
            ferdian<span className="brand-dot">.</span>
          </a>
          <nav className="main-nav" aria-label={text.navigation}>
            <a href="#proyek">{text.projectsLink}</a>
            <a href="#layanan">{text.servicesLink}</a>
            <a href="#tentang">{text.aboutLink}</a>
            <Link href="/kilasify" hrefLang="id">Kilasify</Link>
          </nav>
          <div className="header-actions">
            <nav className="language-switch" aria-label={text.languageLabel}>
              {languageLinks.map(({ locale: language, href, label }) => (
                <Link key={language} href={href} hrefLang={language} lang={language}
                  aria-label={label} aria-current={language === locale ? "page" : undefined}>
                  {language.toUpperCase()}
                </Link>
              ))}
            </nav>
            <a className="button button-outline header-contact" href="#kontak">
              {text.contactLink} <Icon name="up-right" size={16} />
            </a>
          </div>
        </div>
      </header>

      <main id="konten" tabIndex={-1}>
        <section className="hero" aria-labelledby="judul">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <p className="availability"><span /> {text.availability}</p>
              <p className="hero-intro">{text.introduction}</p>
              <h1 id="judul">Full-Stack<br /><span>Developer</span></h1>
              <p className="hero-description">{text.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#kontak">
                  {text.discuss} <Icon name="up-right" size={19} />
                </a>
                <a className="button button-secondary" href="#proyek">
                  {text.browse} <Icon name="down" size={17} />
                </a>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <Image
                src="/full-stack-hero.webp"
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 680px) 100vw, (max-width: 1200px) 56vw, 744px"
                loading="eager"
                fetchPriority="high"
                unoptimized
              />
            </div>
          </div>
        </section>

        <section className="tech-strip" aria-labelledby="tech-title">
          <div className="shell tech-inner" data-scroll-reveal>
            <h2 id="tech-title" className="eyebrow tech-heading">{text.techStack}</h2>
            <ul className="tech-list">
              {technologies.map((technology) => (
                <li key={technology}><TechMark technology={technology} /><span>{technology}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <ProjectGallery text={text.projects} />

        <section id="layanan" className="services section-block" aria-labelledby="services-title">
          <div className="shell">
            <div className="section-heading" data-scroll-reveal>
              <h2 id="services-title">{text.servicesTitle}</h2>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.id} data-scroll-reveal>
                  <span className="service-icon"><Icon name={service.icon} size={24} /></span>
                  <h3>{text.services[service.id].title}</h3>
                  <p>{text.services[service.id].description}</p>
                  <span className="service-stack">{service.stack}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="tentang" className="shell section-block about" aria-labelledby="about-title">
          <div className="section-heading" data-scroll-reveal>
            <h2 id="about-title">{text.aboutTitle}</h2>
            <p>{text.about}</p>
          </div>
          <ol className="process-list" aria-label={text.processLabel} data-scroll-reveal>
            {text.workSteps.map(({ title, description }, index) => (
              <li key={title}>
                <span className="process-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className="contact section-block" aria-labelledby="contact-title">
          <div className="shell contact-inner">
            <div className="section-heading" data-scroll-reveal>
              <h2 id="contact-title">{text.contactTitle}<br /><em>{text.contactInvitation}</em></h2>
              <p>{text.contactDescription}</p>
              {email && (
                <a className="email-link" href={`mailto:${email}`}>
                  <Icon name="mail" size={19} /> {email}
                </a>
              )}
            </div>
            <ContactForm email={email} text={text.form} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#beranda" aria-label={text.homeLabel}>
            <span className="brand-icon"><Icon name="code" size={18} /></span>
            ferdian<span className="brand-dot">.</span>
          </a>
          <span>Ferdian · Freelance Full-Stack Developer</span>
          <a className="back-top" href="#beranda">{text.backTop} <Icon name="up" size={16} /></a>
        </div>
      </footer>
    </>
  );
}

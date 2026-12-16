import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../../icons";

const repository = "https://github.com/Ferdiannnn/Kilasify---widget-desktop";
const requirements = "Windows 10 versi 2004 ke atas atau Windows 11 · x64";
const description = "Widget desktop Windows untuk melihat jam, mengontrol Spotify, dan mengikuti lirik yang tersinkron dengan musik.";

export const metadata: Metadata = {
  title: "Kilasify — Widget desktop untuk Windows",
  description,
  openGraph: { title: "Kilasify", description, locale: "id_ID", type: "website" },
};

const features = [
  {
    title: "Kontrol Spotify",
    description: "Lihat judul lagu, artis, dan sampul album. Jeda musik atau pindah lagu langsung dari widget.",
  },
  {
    title: "Lirik tersinkron",
    description: "Ikuti lirik dari LRCLIB saat lagu diputar. Impor file .lrc sendiri dan sesuaikan waktunya per lagu.",
  },
  {
    title: "Jam di desktop",
    description: "Lihat jam dan tanggal di atas jendela lain. Geser widget ke posisi pilihan dan atur bagian yang ingin ditampilkan.",
  },
];

function WidgetPreview() {
  return (
    <figure className="kilasify-preview">
      <figcaption>Pratinjau widget</figcaption>
      <div className="kilasify-desktop">
        <details className="kilasify-widget" open>
          <summary aria-label="Buka atau tutup contoh lirik">
            <span className="kilasify-clock">21:14<small>Rab, 16 Des</small></span>
            <span className="kilasify-cover" aria-hidden="true">♪</span>
            <span className="kilasify-track">Lampu Kota<small>Contoh lagu</small></span>
            <span className="kilasify-chevron"><Icon name="down" size={16} /></span>
          </summary>
          <div className="kilasify-lyrics">
            <p><strong>Lampu kota</strong> mulai menyala</p>
            <p>Langkah kita pulang perlahan</p>
          </div>
        </details>
        <div className="kilasify-taskbar" aria-hidden="true">
          <span className="kilasify-windows"><i /><i /><i /><i /></span>
          <span>21:14</span>
        </div>
      </div>
    </figure>
  );
}

export default function KilasifyPage() {
  return (
    <div className="kilasify" id="kilasify" lang="id">
      <style>{styles}</style>
      <a className="skip-link" href="#kilasify-content">Lewati ke konten</a>
      <header className="kilasify-header">
        <nav className="kilasify-shell" aria-label="Navigasi Kilasify">
          <a className="kilasify-brand" href="#kilasify">
            <Icon name="screen" size={20} /> Kilasify
          </a>
          <div className="kilasify-links">
            <a href="#fitur">Fitur</a>
            <a href="#instalasi">Instalasi</a>
            <a href={repository}>GitHub <Icon name="up-right" size={15} /></a>
          </div>
        </nav>
      </header>

      <main className="kilasify-shell" id="kilasify-content" tabIndex={-1}>
        <section className="kilasify-hero" aria-labelledby="kilasify-title">
          <div>
            <h1 id="kilasify-title">Spotify dan lirik<br />di desktop <span>Windows.</span></h1>
            <p>Kilasify menampilkan jam, kontrol Spotify, dan lirik karaoke dalam satu widget yang tetap terlihat saat kamu beralih jendela.</p>
            <div className="kilasify-actions">
              <a className="kilasify-button kilasify-primary" href="#instalasi">Pasang Kilasify <Icon name="down" size={16} /></a>
              <a className="kilasify-button" href={repository}>Lihat di GitHub <Icon name="up-right" size={16} /></a>
            </div>
            <p className="kilasify-compatibility">{requirements}</p>
          </div>
          <WidgetPreview />
        </section>

        <section className="kilasify-section" id="fitur" aria-labelledby="kilasify-features">
          <h2 id="kilasify-features">Fitur Kilasify</h2>
          <ul className="kilasify-features">
            {features.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="kilasify-section kilasify-install" id="instalasi" aria-labelledby="kilasify-install-title">
          <div>
            <h2 id="kilasify-install-title">Instalasi di Windows</h2>
            <p>Unduh <code>Kilasify.exe</code> dari GitHub Releases dan jalankan. Untuk memasang pintasan di Start Menu dan menjalankan Kilasify saat masuk ke Windows, ikuti panduan instalasi PowerShell di README.</p>
          </div>
          <div className="kilasify-actions">
            <a className="kilasify-button kilasify-primary" href={`${repository}/releases`}>Unduh dari GitHub <Icon name="down" size={16} /></a>
            <a className="kilasify-button" href={`${repository}#install-on-windows-x64`}>Panduan instalasi <Icon name="up-right" size={16} /></a>
          </div>
        </section>
      </main>

      <footer className="kilasify-footer">
        <div className="kilasify-shell">
          <span>Kilasify · Ferdian</span>
          <Link href="/id">Kembali ke portofolio <Icon name="right" size={16} /></Link>
        </div>
      </footer>
    </div>
  );
}

const styles = `
  .kilasify {
    min-height: 100svh;
    background: var(--background);
    color: var(--text);
    line-height: 1.55;
  }

  .kilasify-shell { width: min(1120px, calc(100% - 64px)); margin-inline: auto; }
  .kilasify-header { border-bottom: 1px solid var(--line); }
  .kilasify-header nav, .kilasify-footer .kilasify-shell {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px 24px;
    min-height: 72px;
  }

  .kilasify-brand, .kilasify-links, .kilasify-links a, .kilasify-footer a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .kilasify-brand { font-size: 20px; font-weight: 750; letter-spacing: -.03em; }
  .kilasify-brand svg, .kilasify-hero h1 span, .kilasify-lyrics strong { color: var(--accent); }
  .kilasify-links { gap: 24px; flex-wrap: wrap; }
  .kilasify-links a, .kilasify-footer { font-size: 14px; color: var(--muted); }
  .kilasify-links a, .kilasify-footer a { min-height: 36px; }
  .kilasify-links a:hover, .kilasify-footer a:hover { color: var(--text); }

  .kilasify-hero {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    gap: 48px;
    padding-block: 80px;
  }

  .kilasify-hero h1 {
    font-size: clamp(36px, 5.2vw, 68px);
    line-height: 1.04;
    letter-spacing: -.06em;
  }

  .kilasify-hero > div > p { max-width: 46ch; margin-top: 24px; color: var(--muted); }
  .kilasify-hero > div > .kilasify-compatibility { margin-top: 12px; font-size: 13px; }
  .kilasify-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
  .kilasify-button {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 1px solid var(--line);
    border-radius: 8px;
    font-size: 14px;
    font-weight: 650;
    transition: background-color 150ms ease, border-color 150ms ease;
  }

  .kilasify-button:hover { border-color: var(--muted); background: var(--surface); }
  .kilasify-primary { border-color: var(--accent); background: var(--accent); color: var(--background); }
  .kilasify-primary:hover { border-color: var(--text); background: var(--text); }

  .kilasify-preview { margin: 0; border: 1px solid var(--line); border-radius: 8px; }
  .kilasify-preview figcaption {
    padding: 10px 16px;
    border-bottom: 1px solid var(--line);
    color: var(--muted);
    font-size: 13px;
  }

  .kilasify-desktop {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    min-height: 316px;
    padding-top: 32px;
    border-radius: 0 0 7px 7px;
    background: var(--surface);
  }

  .kilasify-widget {
    width: min(360px, calc(100% - 32px));
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--background);
  }

  .kilasify-widget summary {
    display: grid;
    grid-template-columns: auto auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 11px;
    cursor: pointer;
    list-style: none;
  }

  .kilasify-widget summary::-webkit-details-marker { display: none; }
  .kilasify-widget summary:hover { background: var(--surface); }
  .kilasify-clock { padding-right: 12px; border-right: 1px solid var(--line); font-size: 21px; line-height: 1.15; }
  .kilasify-clock small, .kilasify-track small { display: block; color: var(--muted); font-size: 11px; font-weight: 400; }
  .kilasify-track { font-size: 14px; font-weight: 650; }
  .kilasify-cover {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--line);
    border-radius: 6px;
    color: var(--accent);
    background: var(--surface);
  }

  .kilasify-chevron { display: flex; color: var(--muted); }
  .kilasify-widget[open] .kilasify-chevron { rotate: 180deg; }
  .kilasify-lyrics { margin-inline: 12px; padding-block: 12px; border-top: 1px solid var(--line); font-size: 14px; }
  .kilasify-lyrics p + p { margin-top: 4px; color: var(--muted); font-size: 12px; }
  .kilasify-taskbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    align-self: stretch;
    padding: 8px 12px;
    border-top: 1px solid var(--line);
    border-radius: 0 0 7px 7px;
    background: var(--background);
    color: var(--muted);
    font-size: 11px;
  }

  .kilasify-windows { display: grid; grid-template-columns: repeat(2, 5px); gap: 2px; }
  .kilasify-windows i { height: 5px; background: var(--muted); }

  .kilasify-section { padding-block: 48px; border-top: 1px solid var(--line); }
  .kilasify-section h2 { font-size: clamp(26px, 3vw, 36px); letter-spacing: -.04em; line-height: 1.15; }
  .kilasify-section h3 { font-size: 18px; }
  .kilasify-section p { margin-top: 8px; color: var(--muted); }
  .kilasify-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px 32px;
    margin-top: 24px;
    padding: 0;
    list-style: none;
  }

  .kilasify-install { display: flex; align-items: center; justify-content: space-between; gap: 16px 32px; flex-wrap: wrap; }
  .kilasify-install > div:first-child { flex: 1 1 480px; }
  .kilasify-install .kilasify-actions { margin-top: 0; }
  .kilasify-install code { color: var(--text); font-family: var(--mono); }
  .kilasify-footer { border-top: 1px solid var(--line); }

  @media (max-width: 900px) {
    .kilasify-hero { grid-template-columns: 1fr; gap: 32px; padding-block: 48px; }
    .kilasify-hero h1 { font-size: clamp(36px, 7vw, 60px); }
    .kilasify-desktop { min-height: 264px; }
  }

  @media (max-width: 580px) {
    .kilasify-shell { width: calc(100% - 32px); }
    .kilasify-header nav { padding-block: 8px; }
    .kilasify-links { gap: 12px; }
    .kilasify-features { grid-template-columns: 1fr; }
    .kilasify-section { padding-block: 32px; }
    .kilasify-widget summary { gap: 8px; }
    .kilasify-clock { padding-right: 8px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .kilasify-button { transition: none; }
  }
`;

import { FaInstagram, FaLinkedin } from "react-icons/fa";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>DevFest — Coming Soon</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="page-root">
        <div className="container">
          {/* Left Section */}
          <section className="left">
            {/* Title Only (no logo) */}
            <div className="title-row">
              <h1 className="title">
                <span className="brace">{"{"}</span>
                DevFest
                <span className="brace">{"}"}</span>
              </h1>
            </div>

            {/* Subtitle with styled // */}
            <h2 className="subtitle">
              <span className="slashes">//</span>Durgapur
            </h2>

            <div className="year-badge">2025</div>

            <p className="desc">
              Ignite your development journey with Google Developer Groups. Dive
              deep into the latest technologies, connect with developers, and be
              part of the global GDG community.
            </p>

            {/* Info Row */}
            <div className="info-row">
              <div className="info-item">
                📅 <strong>TBD</strong>
              </div>
              <div className="info-item">
                📍 <strong>Srijani Auditorium</strong>
              </div>
            </div>

            {/* CTA Button */}
            <button className="cta">Coming Soon 🚀</button>

            {/* Keep in touch text */}
            <p className="stay-tuned">Keep in touch for more announcements.</p>

            {/* Social Links with FA Icons */}
            <div className="socials">
              <a
                href="https://www.instagram.com/gdg.durgapur?igsh=am81MDZ4eDIzZXE2"
                target="_blank"
                rel="noopener noreferrer"
                className="social"
              >
                <FaInstagram size={22} />
              </a>
              <a
                href="https://www.linkedin.com/company/gdgdurgapur/"
                target="_blank"
                rel="noopener noreferrer"
                className="social"
              >
                <FaLinkedin size={22} />
              </a>
              
            </div>
          </section>

          {/* Right Section */}
          <aside className="right">
            <img src="/hero.png" alt="DevFest group" className="hero" />
          </aside>
        </div>
      </main>

      {/* CSS Styles */}
      <style jsx>{`
        :global(body) {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            "Helvetica Neue", Arial;
          background: linear-gradient(90deg, #fff6d6 6%, #fbeef6 100%);
          color: #111827;
        }

        .page-root {
          padding: 40px 20px;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          gap: 40px;
          align-items: center;
          justify-content: space-between;
        }

        /* Left column */
        .left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 8px;
        }

        .title {
          font-size: 44px;
          margin: 0;
          letter-spacing: -0.5px;
          font-weight: 800;
        }

        .brace {
          color: #f4c430; /* Yellow curly braces */
        }

        .subtitle {
          font-size: 24px;
          margin: 0 0 14px 0;
          font-weight: 700;
          color: #2b2b2b;
        }

        /* Blue slashes */
        .slashes {
          color: #1d4ed8; /* Tailwind's blue-700 */
          margin-right: 4px;
        }

        .year-badge {
          display: inline-block;
          background: #f4c430;
          color: #111;
          padding: 6px 12px;
          border-radius: 999px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .desc {
          color: #5b5b5b;
          line-height: 1.6;
          max-width: 520px;
          margin-bottom: 20px;
        }

        .info-row {
          display: flex;
          gap: 20px;
          align-items: center;
          margin-bottom: 22px;
          font-weight: 600;
        }

        .cta {
          background: #f4c430;
          border: none;
          padding: 12px 20px;
          border-radius: 12px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 6px 0 rgba(0, 0, 0, 0.06);
          transition: all 0.2s ease;
        }
        .cta:hover {
          background: #e5b821;
          transform: translateY(-2px);
        }

        /* Stay tuned text */
        .stay-tuned {
          margin-top: 18px;
          font-size: 16px;
          color: #374151; /* Gray-700 */
          font-style: italic;
        }

        /* Social icons */
        .socials {
          margin-top: 12px;
          display: flex;
          gap: 14px;
        }
        .social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #111;
          color: #f4c430;
          text-decoration: none;
          font-size: 20px;
          transition: all 0.25s ease;
        }
        .social:hover {
          background: #333;
          transform: scale(1.1);
        }

        /* Right column */
        .right {
          flex: 1;
          display: flex;
          justify-content: center;
        }
        .hero {
          width: 420px;
          max-width: 100%;
          border-radius: 16px;
          box-shadow: 0 16px 30px rgba(2, 6, 23, 0.08);
          border: 3px solid #f4c430;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .container {
            flex-direction: column;
            gap: 28px;
            text-align: center;
          }
          .left {
            align-items: center;
          }
          .title-row {
            justify-content: center;
          }
          .desc {
            text-align: center;
          }
          .info-row {
            justify-content: center;
          }
          .stay-tuned {
            text-align: center;
          }
          .socials {
            justify-content: center;
          }
          .hero {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}

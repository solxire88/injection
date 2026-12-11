import Image from "next/image";

export default function Home() {
    return (

        <>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>150 Open Source Portfolio Website Templates | AI BuildInfra</title>
            <meta
                name="description"
                content="150 free, dynamic JSON-hydrated portfolio website templates across 15 careers (10 structural archetypes each). Pure vanilla web stack, zero build tools, GitHub Pages ready."
            />
            <meta
                name="keywords"
                content="portfolio templates, open source portfolio, developer portfolio, photographer portfolio, doctor portfolio, ui ux portfolio, json portfolio, aibuildinfra"
            />
            <meta name="author" content="AI BuildInfra" />
            {/* Open Graph */}
            <meta
                property="og:title"
                content="150 Open Source Portfolio Website Templates | AI BuildInfra"
            />
            <meta
                property="og:description"
                content="15 Curated Careers x 10 Distinct Design Archetypes = 150 Dynamic Templates. Hydrated by data.json."
            />
            <meta property="og:type" content="website" />
            <meta
                property="og:url"
                content="https://aibuildinfra.com/services/web-development"
            />
            <meta
                property="og:image"
                content="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
            />
            {/* Google Fonts */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
            <link
                href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
                rel="stylesheet"
            />
            <link rel="stylesheet" href="portal.css" />
            {/* Structured Data JSON-LD with SEO Backlinks */}
            {/* Top Glassmorphic Navigation */}
            <header className="hub-header">
                <div className="container hub-nav">
                    <a
                        href="index.html"
                        className="hub-brand"
                        title="Portfolio Templates Hub"
                    >
                        <div className="hub-logo-mark">⚡</div>
                        <div className="brand-text">
                            <span className="brand-main">PORTFOLIO ARCHIVES</span>
                            <span className="brand-sub">BY AI BUILDINFRA</span>
                        </div>
                    </a>
                    <div className="hub-actions">
                        <a
                            href="https://github.com/AI-BuildInfra/portfolio-templates"
                            target="_blank"
                            rel="noopener"
                            className="btn btn-github"
                        >
                            <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            <span>Star on GitHub</span>
                        </a>
                        <a
                            href="https://aibuildinfra.com/services/web-development"
                            target="_blank"
                            rel="noopener"
                            className="btn btn-primary"
                        >
                            <span>Custom Web Architecture</span> ↗
                        </a>
                    </div>
                </div>
            </header>
            {/* Minimalist Hero Section */}
            <section className="minimal-hero">
                <div className="container hero-shell">
                    <span className="hero-kicker">
                        ✦ 15 PROFESSIONS • 10 DESIGN ARCHETYPES EACH • 150 TEMPLATES
                    </span>
                    <h1 className="hero-title">150 Curated Portfolio Templates</h1>
                    <p className="hero-desc">
                        15 disciplines engineered with 10 structurally distinct design
                        archetypes (Bento Grid, Terminal CLI, Neo-Brutalist, Split Screen, and
                        more). Non-coders simply edit <code>data.json</code> for instant
                        personalization.
                    </p>
                    {/* Fast-Finder Minimalist Command Bar */}
                    <div className="fast-finder-bar">
                        <div className="finder-field">
                            <label htmlFor="select-profession">Career Discipline</label>
                            <select
                                id="select-profession"
                            >
                                <option value="all">All 15 Disciplines</option>
                                <option value="01-photographer">
                                    01. Photographers &amp; Cinematographers
                                </option>
                                <option value="02-doctor">
                                    02. Doctors &amp; Medical Specialists
                                </option>
                                <option value="03-ui-ux-designer">
                                    03. UI/UX &amp; Product Designers
                                </option>
                                <option value="04-developer">
                                    04. Software Engineers &amp; Developers
                                </option>
                                <option value="05-gamer">05. Gamers &amp; Esports Streamers</option>
                                <option value="06-architect">
                                    06. Architects &amp; Spatial Designers
                                </option>
                                <option value="07-lawyer">
                                    07. Lawyers &amp; Legal Consultants
                                </option>
                                <option value="08-fitness-trainer">
                                    08. Fitness Coaches &amp; Personal Trainers
                                </option>
                                <option value="09-content-creator">
                                    09. Content Creators &amp; Filmmakers
                                </option>
                                <option value="10-chef">10. Chefs &amp; Culinary Artists</option>
                                <option value="11-musician">
                                    11. Musicians, DJs &amp; Producers
                                </option>
                                <option value="12-copywriter">12. Copywriters &amp; Authors</option>
                                <option value="13-fashion-model">
                                    13. Fashion Models &amp; Stylists
                                </option>
                                <option value="14-cybersecurity">
                                    14. Cybersecurity &amp; Ethical Hackers
                                </option>
                                <option value="15-financial-advisor">
                                    15. Financial Advisors &amp; Planners
                                </option>
                            </select>
                        </div>
                        <div className="finder-field">
                            <label htmlFor="select-archetype">Design Style</label>
                            <select
                                id="select-archetype"
                            >
                                <option value="all">All 10 Archetypes</option>
                                <option value="template-01">
                                    Obsidian Dark (Cinematic Minimalist)
                                </option>
                                <option value="template-02">
                                    Nordic Light (Clean Editorial Monograph)
                                </option>
                                <option value="template-03">
                                    Bento Grid (Asymmetric Modular Grid)
                                </option>
                                <option value="template-04">
                                    Glassmorphic Aura (Translucent Glass)
                                </option>
                                <option value="template-05">
                                    Neo-Brutalist (Marquee Ticker &amp; Bold)
                                </option>
                                <option value="template-06">
                                    Split-Screen (50/50 Dual-Pane Viewport)
                                </option>
                                <option value="template-07">
                                    Sidebar App (SaaS Dashboard &amp; Dock)
                                </option>
                                <option value="template-08">
                                    Magazine Serif (Publication Masthead)
                                </option>
                                <option value="template-09">
                                    Kinetic Pulse (Draggable Reel Carousel)
                                </option>
                                <option value="template-10">
                                    Domain Signature (Contact Sheet, CLI, Dossier, etc.)
                                </option>
                            </select>
                        </div>
                        <div className="finder-search">
                            <label htmlFor="search-input">Instant Search</label>
                            <div className="search-wrap">
                                <span className="s-icon">🔍</span>
                                <input
                                    type="text"
                                    id="search-input"
                                    placeholder="Type keyword (e.g. Bento, Doctor, CLI)..."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Status & Quick Stats Bar */}
            <div className="status-strip">
                <div className="container status-inner">
                    <span className="status-count" id="catalog-counter-text">
                        Displaying 15 Careers • 150 Production Templates
                    </span>
                    <div className="status-right">
                        <span className="pulse-indicator" />
                        <span>100% Free &amp; Open Source</span>
                    </div>
                </div>
            </div>
            {/* Main Canvas: 15 Spacious Career Cards */}
            <main className="main-canvas">
                <div className="container" id="professions-container">
                    {/* Injected dynamically by portal.js */}
                </div>
            </main>
            {/* Slide-Over Modal Drawer for Inspecting All 10 Designs of a Career */}
            <div
                id="drawer-overlay"
                className="drawer-overlay"
            />
            <aside
                id="profession-drawer"
                className="profession-drawer"
                aria-label="Career Template Showcase"
            >
                <div className="drawer-header" id="drawer-header">
                    {/* Injected by portal.js */}
                </div>
                <div className="drawer-body" id="drawer-body">
                    {/* Injected by portal.js */}
                </div>
            </aside>
            {/* Minimalist Clean Footer */}
            <footer className="minimal-footer">
                <div className="container footer-shell">
                    <div className="footer-left">
                        <div className="f-brand">
                            <span className="f-icon">⚡</span>
                            <strong>AI BuildInfra</strong>
                        </div>
                        <p>
                            Enterprise digital platforms, custom high-performance web engineering,
                            and autonomous agent infrastructure.
                        </p>
                        <div className="verified-pill">
                            <span>🛡️ Verified Web Architecture</span>
                        </div>
                    </div>
                    <div className="footer-right">
                        <div className="footer-col">
                            <h4>Repository</h4>
                            <a
                                href="https://github.com/AI-BuildInfra/portfolio-templates"
                                target="_blank"
                                rel="noopener"
                            >
                                GitHub Source
                            </a>
                            <a
                                href="https://github.com/AI-BuildInfra/portfolio-templates#readme"
                                target="_blank"
                                rel="noopener"
                            >
                                Quickstart Guide
                            </a>
                            <a
                                href="https://github.com/AI-BuildInfra/portfolio-templates/blob/main/LICENSE"
                                target="_blank"
                                rel="noopener"
                            >
                                MIT License
                            </a>
                        </div>
                        <div className="footer-col">
                            <h4>Custom Services</h4>
                            <a href="https://aibuildinfra.com" target="_blank" rel="noopener">
                                AI BuildInfra Platform
                            </a>
                            <a
                                href="https://aibuildinfra.com/services/web-development"
                                target="_blank"
                                rel="noopener"
                            >
                                Web Development Services
                            </a>
                            <a
                                href="https://aibuildinfra.com/services/web-development"
                                target="_blank"
                                rel="noopener"
                            >
                                Cloud Architecture
                            </a>
                        </div>
                    </div>
                </div>
                <div className="container footer-sub">
                    <p>© 2026 AI BuildInfra. Open-source under the MIT License.</p>
                    <p className="attribution">
                        Engineered with precision by{" "}
                        <a
                            href="https://aibuildinfra.com/services/web-development"
                            target="_blank"
                            rel="noopener"
                        >
                            AI BuildInfra Web Development Services
                        </a>
                        .
                    </p>
                </div>
            </footer>
            {/* Scripts */}
        </>
    );
}

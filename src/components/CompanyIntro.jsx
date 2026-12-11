import { Link } from 'react-router-dom';
import './CompanyIntro.css';

export default function CompanyIntro({ content }) {
    if (!content?.show) return null;

    return (
        <section id="empresa" className="company-intro section" aria-labelledby="home-company-title">
            <div className="container">
                <div className="company-intro__panel">
                    <div className="company-intro__identity">
                        <div className="company-intro__brand" aria-label="MAG Servicios Integrales">
                            <span className="company-intro__mark" aria-hidden="true">MAG</span>
                            <span className="company-intro__descriptor" aria-hidden="true">Servicios<br />Integrales</span>
                        </div>
                        <span className="company-intro__eyebrow">Detrás de cada obra</span>
                        <h2 id="home-company-title" className="company-intro__title">{content.title}</h2>
                    </div>

                    <div className="company-intro__story">
                        <p>{content.text}</p>
                        <Link to="/nosotros" className="company-intro__link">
                            <span>{content.cta}</span>
                            <span className="company-intro__arrow" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                    <path d="M5 19 19 5M5 5h14v14" />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

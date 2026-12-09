import SEO from '../components/SEO';
import VideoHero from '../components/VideoHero';
import ProjectGallery from '../components/ProjectGallery';
import BenefitsSection from '../components/BenefitsSection';
import ServicesSection from '../components/ServicesSection';
import TeamSection from '../components/TeamSection';

import WorkProcessSection from '../components/WorkProcessSection';
import { useSiteContent } from '../hooks/useSiteContent';
import { Link } from 'react-router-dom';

export default function Home() {
  const { hero, homeAbout, featuredProjects, loading } = useSiteContent();

  return (
    <div className="home-page" data-content-ready={!loading}>
      <SEO
        title="MAG Servicios Integrales | Constructora en Santiago de Chile"
        description="Constructora MAG desarrolla proyectos de construcción y remodelación en Santiago, con atención directa, planificación clara y soluciones adaptadas a cada espacio."
        canonical="/"
      />

      {/* Hero con video de fondo */}
      <div id="inicio">
        {hero && (
          <VideoHero
            title={hero.title}
            subtitle={hero.subtitle}
            cta={hero.cta || "Solicita tu presupuesto sin costo"}
            ctaSecondary={hero.ctaSecondary || "Ver proyectos destacados"}
            fallbackImage={hero.fallbackImage}
            fallbackImageUrl={hero.fallbackImageUrl}
            fallbackImageLqip={hero.fallbackImageLqip}
            videoUrl={hero.videoUrl}
            heroImages={hero.heroImages}
          />
        )}
      </div>

      {/* Galería de proyectos (Evidencia antes de vender) */}
      <ProjectGallery featuredProjects={featuredProjects} />

      {/* Proceso de Trabajo */}
      <WorkProcessSection />

      {/* Servicios */}
      <ServicesSection />

      {/* Por qué elegirnos (Confianza) */}
      <BenefitsSection />

      {/* Intro Familiar Teaser */}
      {homeAbout?.show && (
        <section className="container" style={{ paddingTop: 'calc(var(--section-space) / 2)', paddingBottom: 'var(--section-space)', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {homeAbout.title}
          </h2>
          <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)', marginBottom: '2.5rem', fontWeight: 400, color: 'var(--text-secondary)', lineHeight: '1.8', fontFamily: 'var(--font-body)' }}>
            {homeAbout.text}
          </p>
          <Link to="/nosotros" className="btn btn--outline">{homeAbout.cta}</Link>
        </section>
      )}

      <TeamSection />
    </div>
  );
}

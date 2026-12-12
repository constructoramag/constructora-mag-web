import SEO from '../components/SEO';
import VideoHero from '../components/VideoHero';
import ProjectGallery from '../components/ProjectGallery';
import BenefitsSection from '../components/BenefitsSection';
import ServicesSection from '../components/ServicesSection';
import TeamSection from '../components/TeamSection';
import CompanyIntro from '../components/CompanyIntro';

import WorkProcessSection from '../components/WorkProcessSection';
import { useSiteContent } from '../hooks/useSiteContent';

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
            contentReady={!loading}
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

      <CompanyIntro content={homeAbout} />

      <TeamSection />
    </div>
  );
}

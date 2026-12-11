import { Link } from 'react-router-dom';
import HomeProjectCard from './HomeProjectCard';
import { useProjects } from '../hooks/useProjects';
import './ProjectGallery.css';

function ProjectGallery({ featuredProjects = [] }) {
    const { data: projects, loading, error } = useProjects();
    const selectedProjects = featuredProjects.filter(project => project?.slug);
    const displayedProjects = (selectedProjects.length ? selectedProjects : projects.filter(project => project.slug)).slice(0, 3);
    const isLoading = loading && selectedProjects.length === 0;

    return (
        <section id="proyectos" className="project-gallery project-gallery--home section" aria-labelledby="home-projects-title">
            <div className="container">
                <div className="project-gallery__heading">
                    <div className="project-gallery__intro">
                        <span className="project-gallery__eyebrow">Proyectos realizados</span>
                        <h2 id="home-projects-title" className="project-gallery__title">
                            Obras reales.<br />
                            <span>Espacios transformados.</span>
                        </h2>
                    </div>
                    <div className="project-gallery__invitation">
                        <p>Cada espacio tiene una historia. Conoce el resultado de nuestras obras y descubre cómo comenzó cada una.</p>
                        <Link to="/proyectos" className="project-gallery__all-link">
                            Ver todos los proyectos
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                                <path d="M5 19 19 5M5 5h14v14" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {isLoading ? (
                    <div className="project-gallery__showcase" aria-busy="true" aria-label="Cargando proyectos">
                        {[0, 1, 2].map(index => (
                            <div key={index} className={`home-project home-project--loading ${index === 0 ? 'home-project--featured' : ''}`} aria-hidden="true">
                                <div className="home-project__media skeleton" />
                                <div className="home-project__loading-caption skeleton" />
                            </div>
                        ))}
                    </div>
                ) : displayedProjects.length > 0 ? (
                    <div className={`project-gallery__showcase project-gallery__showcase--${displayedProjects.length}`}>
                        {displayedProjects.map((project, index) => (
                            <HomeProjectCard key={project._id} project={project} featured={index === 0} />
                        ))}
                    </div>
                ) : (
                    <p className="project-gallery__empty" role={error ? 'status' : undefined}>
                        {error ? 'No pudimos cargar los proyectos. Intenta recargar la página.' : 'Pronto podrás conocer nuestras obras aquí.'}
                    </p>
                )}

                {displayedProjects.some(project => project.beforeAfter?.beforeImageUrl && project.beforeAfter?.afterImageUrl) && (
                    <p className="project-gallery__hint">
                        <span aria-hidden="true">↔</span>
                        Una obra, dos momentos. Pulsa «Antes / Después» y desliza para comparar.
                    </p>
                )}
            </div>
        </section>
    );
}

export default ProjectGallery;

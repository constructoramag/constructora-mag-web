import { Link } from 'react-router-dom';
import { useServices } from '../hooks/useServices';
import './ServicesSection.css';

function ServicesSection() {
    const { data: services, loading, error } = useServices();

    return (
        <section id="servicios" className="services section services--home" aria-labelledby="home-services-title">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">Lo que hacemos</span>
                    <h2 id="home-services-title" className="section-title">Nuestros Servicios</h2>
                    <p className="section-subtitle">
                        Soluciones para renovar, construir y cuidar tus espacios.
                        Encuentra el servicio que necesitas para tu próximo proyecto.
                    </p>
                </div>

                {loading ? (
                    <div className="services-grid--home" aria-busy="true" aria-label="Cargando servicios">
                        {Array.from({ length: 4 }, (_, index) => (
                            <div key={index} className="service-card--home service-card--loading" aria-hidden="true">
                                <div className="service-card__media skeleton" />
                                <div className="service-card__content">
                                    <div className="service-card__skeleton-title skeleton" />
                                    <div className="service-card__skeleton-text skeleton" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : services.length > 0 ? (
                    <div className="services-grid--home">
                        {services.map((service) => (
                            <Link
                                key={service._id}
                                to={`/servicios/${service.slug}`}
                                className="service-card--home"
                                aria-labelledby={`home-service-${service._id}`}
                            >
                                <div className="service-card__media">
                                    {service.imageUrl ? (
                                        <img src={service.imageUrl} alt="" loading="lazy" decoding="async" />
                                    ) : (
                                        <div className="service-card__image-placeholder" aria-hidden="true">
                                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                                                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
                                                <path d="M9 21v-8h6v8" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <div className="service-card__content">
                                    <h3 id={`home-service-${service._id}`} className="service-card__title">{service.title}</h3>
                                    <p className="service-card__desc">{service.shortDescription}</p>
                                    <span className="service-card__cta" aria-hidden="true">
                                        Explorar servicio
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                                            <path d="M4 12h16m-6-6 6 6-6 6" />
                                        </svg>
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="services__empty" role={error ? 'status' : undefined}>
                        {error ? 'No pudimos cargar los servicios. Intenta recargar la página.' : 'Pronto podrás conocer nuestros servicios aquí.'}
                    </p>
                )}
            </div>
        </section>
    );
}

export default ServicesSection;

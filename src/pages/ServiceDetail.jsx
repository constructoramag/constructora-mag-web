import { useParams, Link } from 'react-router-dom';
import { useServiceDetail } from '../hooks/useServices';
import SEO from '../components/SEO';
import ServiceDetailTemplate from '../components/serviceTemplate/ServiceDetailTemplate';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { service, loading, error } = useServiceDetail(slug);

  if (loading) {
    return (
      <div className="service-detail__loading">
        <div className="service-detail__loader">
          <div className="service-detail__spinner"></div>
          <p>Cargando servicio...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="service-detail__error">
        <SEO title="Servicio no encontrado | Constructora MAG" />
        <div>
          <h2>Servicio no encontrado</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            El servicio que buscas no existe o ha sido movido.
          </p>
          <Link to="/servicios" className="service-detail__back-link">
            ← Volver a Servicios
          </Link>
        </div>
      </div>
    );
  }

  return <ServiceDetailTemplate key={service._id} service={service} />;
}

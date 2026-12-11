import { Link } from 'react-router-dom';
import './WorkProcessSection.css';

const processSteps = [
    {
        number: '01',
        title: 'Conocemos tu idea',
        description: 'Conversamos sobre lo que necesitas y revisamos las condiciones del espacio para definir el alcance inicial.'
    },
    {
        number: '02',
        title: 'Planificamos contigo',
        description: 'Organizamos las etapas, los materiales y las especialidades necesarias antes de comenzar los trabajos.'
    },
    {
        number: '03',
        title: 'Coordinamos la obra',
        description: 'Ejecutamos las partidas acordadas y coordinamos a los equipos durante el desarrollo del proyecto.'
    },
    {
        number: '04',
        title: 'Revisamos y entregamos',
        description: 'Revisamos contigo lo ejecutado y los detalles finales considerados en el alcance acordado.'
    }
];

function WorkProcessSection() {
    return (
        <section id="proceso" className="work-process section" aria-labelledby="home-process-title">
            <div className="container">
                <div className="work-process__layout">
                    <div className="work-process__intro">
                        <span className="work-process__eyebrow">Así trabajamos</span>
                        <h2 id="home-process-title" className="work-process__title">
                            Tu proyecto,<br />
                            <span>paso a paso.</span>
                        </h2>
                        <p className="work-process__description">
                            Desde la primera conversación hasta la entrega, te contamos qué viene después y cómo avanzamos en cada etapa.
                        </p>
                        <Link to="/contacto" className="work-process__contact">
                            <span>
                                <strong>Todo empieza con una conversación</strong>
                                <span>Cuéntanos qué tienes en mente.</span>
                            </span>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                                <path d="M5 19 19 5M5 5h14v14" />
                            </svg>
                        </Link>
                    </div>

                    <ol className="work-process__timeline" role="list" aria-label="Etapas de nuestro trabajo">
                        {processSteps.map(step => (
                            <li key={step.number} className="work-process__step">
                                <span className="work-process__number" aria-hidden="true">{step.number}</span>
                                <div className="work-process__step-content">
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default WorkProcessSection;

import './BenefitsSection.css';

const benefits = [
    {
        icon: 'budget',
        title: 'Sabes qué estás contratando',
        description: 'Un presupuesto con alcance, partidas y condiciones explicadas antes de comenzar. Para que puedas evaluar la propuesta con claridad.'
    },
    {
        icon: 'contact',
        title: 'Tienes comunicación directa',
        description: 'Conversas con MAG para resolver dudas y coordinar decisiones durante las distintas etapas de tu proyecto.'
    },
    {
        icon: 'space',
        title: 'La solución se adapta a tu espacio',
        description: 'Evaluamos materiales y alternativas según tus necesidades, presupuesto y las condiciones existentes del lugar.'
    }
];

function BenefitIcon({ type }) {
    return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {type === 'budget' && <><path d="M19 4H8a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V11Z" /><path d="M18 4v8h8M11 17h10m-10 5h5m4 1 2 2 5-5" /></>}
            {type === 'contact' && <><path d="M25 18a9 9 0 0 0 2-6 8 8 0 0 0-8-8h-7a8 8 0 0 0-8 8v2a8 8 0 0 0 5 7v6l7-5h3" /><path d="M21 25h4l4 3v-6a5 5 0 0 0-5-5h-3a4 4 0 0 0 0 8ZM10 11h11m-11 4h6" /></>}
            {type === 'space' && <><path d="M5 4h22v24H5Z" /><path d="M5 13h10V4m0 9v6h12M5 23h5m5 5v-5M20 8h3m-3 3h3" /></>}
        </svg>
    );
}

function BenefitsSection() {
    return (
        <section id="beneficios" className="benefits section" aria-labelledby="home-benefits-title">
            <div className="container">
                <div className="benefits__heading">
                    <span className="section-eyebrow">Nuestro compromiso contigo</span>
                    <h2 id="home-benefits-title" className="section-title">Por qué elegir MAG</h2>
                    <p>
                        Saber qué se hará, con quién conversar y qué alternativas tiene tu espacio.
                        Así empieza una relación de confianza.
                    </p>
                </div>

                <div className="benefits__pillars">
                    {benefits.map(benefit => (
                        <article key={benefit.icon} className="benefits__pillar">
                            <div className="benefits__icon"><BenefitIcon type={benefit.icon} /></div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </article>
                    ))}
                </div>

                <div className="benefits__practice">
                    <p>En cada etapa del proyecto</p>
                    <ul role="list">
                        {['Planificación previa', 'Coordinación de especialidades', 'Revisión final contigo'].map(item => (
                            <li key={item}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" />
                                </svg>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default BenefitsSection;

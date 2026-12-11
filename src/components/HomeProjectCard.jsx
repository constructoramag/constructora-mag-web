import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function imageUrl(source, width) {
    if (!source || !source.startsWith('https://cdn.sanity.io/')) return source;
    const url = new URL(source);
    url.searchParams.set('w', width);
    url.searchParams.set('auto', 'format');
    url.searchParams.set('fit', 'max');
    return url.toString();
}

function HomeProjectCard({ project, featured = false }) {
    const [comparing, setComparing] = useState(false);
    const [position, setPosition] = useState(50);
    const [inviteReady, setInviteReady] = useState(false);
    const [hasCompared, setHasCompared] = useState(false);
    const mediaRef = useRef(null);
    const comparisonRef = useRef(null);
    const hasGuided = useRef(false);
    const stopGuidanceRef = useRef(null);
    const mediaId = useId();
    const titleId = useId();
    const beforeImage = project.beforeAfter?.beforeImageUrl;
    const afterImage = project.beforeAfter?.afterImageUrl || project.imageUrl;
    const hasComparison = Boolean(beforeImage && project.beforeAfter?.afterImageUrl);
    const projectPath = `/proyectos/${project.slug}`;
    const width = featured ? 1200 : 800;

    // La invitación empieza cuando la tarjeta entra en pantalla, no durante la portada.
    useEffect(() => {
        if (!hasComparison || !mediaRef.current || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                setInviteReady(true);
                observer.disconnect();
            }
        }, { threshold: 0.35 });
        observer.observe(mediaRef.current);
        return () => observer.disconnect();
    }, [hasComparison]);

    // Una sola demostración por tarjeta, cancelable incluso mientras cargan las fotos.
    useEffect(() => {
        if (!comparing || hasGuided.current) return;
        hasGuided.current = true;
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionPreference.matches) return;

        let cancelled = false;
        let frame = null;
        const stop = () => {
            cancelled = true;
            if (frame !== null) cancelAnimationFrame(frame);
        };
        stopGuidanceRef.current = stop;
        const onMotionChange = event => { if (event.matches) stop(); };
        motionPreference.addEventListener('change', onMotionChange);

        const photos = [...comparisonRef.current.querySelectorAll('img')];
        Promise.all(photos.map(photo => photo.decode())).then(() => {
            if (cancelled) return;
            const started = performance.now();
            const stops = [[0, 50], [250, 50], [900, 72], [1800, 28], [2500, 50]];
            const animate = now => {
                if (cancelled) return;
                const elapsed = now - started;
                if (elapsed >= 2500) {
                    setPosition(50);
                    stopGuidanceRef.current = null;
                    return;
                }
                const next = stops.findIndex(stop => stop[0] > elapsed);
                const [fromTime, fromValue] = stops[next - 1];
                const [toTime, toValue] = stops[next];
                const progress = (elapsed - fromTime) / (toTime - fromTime);
                const eased = progress * progress * (3 - 2 * progress);
                setPosition(fromValue + (toValue - fromValue) * eased);
                frame = requestAnimationFrame(animate);
            };
            frame = requestAnimationFrame(animate);
        }).catch(stop);

        return () => {
            stop();
            stopGuidanceRef.current = null;
            motionPreference.removeEventListener('change', onMotionChange);
        };
    }, [comparing]);

    const stopGuidance = () => stopGuidanceRef.current?.();

    return (
        <article className={`home-project ${featured ? 'home-project--featured' : ''}`} aria-labelledby={titleId}>
            <div ref={mediaRef} id={mediaId} className={`home-project__media ${comparing ? 'home-project__media--comparing' : ''}`}>
                {comparing ? (
                    <div ref={comparisonRef} className="home-project__comparison" style={{ '--comparison-position': `${position}%` }}>
                        <img src={imageUrl(afterImage, width)} alt={`${project.title}: después de la obra`} className="home-project__photo" draggable="false" />
                        <div className="home-project__before">
                            <img src={imageUrl(beforeImage, width)} alt={`${project.title}: antes de la obra`} className="home-project__photo" draggable="false" />
                        </div>
                        <span className="home-project__moment home-project__moment--before" aria-hidden="true">Antes</span>
                        <span className="home-project__moment home-project__moment--after" aria-hidden="true">Después</span>
                        <div className="home-project__divider" aria-hidden="true">
                            <span className="home-project__handle">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                                    <path d="m8 8-4 4 4 4m8-8 4 4-4 4M12 5v14" />
                                </svg>
                            </span>
                        </div>
                        <input
                            className="home-project__range"
                            type="range"
                            min="0"
                            max="100"
                            value={position}
                            onFocus={stopGuidance}
                            onPointerDown={stopGuidance}
                            onKeyDown={stopGuidance}
                            onChange={event => {
                                stopGuidance();
                                setPosition(Number(event.target.value));
                            }}
                            aria-label={`Comparar antes y después de ${project.title}`}
                            aria-valuetext={`${Math.round(position)}% antes, ${100 - Math.round(position)}% después`}
                        />
                    </div>
                ) : (
                    <Link to={projectPath} className="home-project__image-link" tabIndex={-1} aria-hidden="true">
                        {afterImage ? (
                            <img
                                src={imageUrl(afterImage, width)}
                                srcSet={`${imageUrl(afterImage, 480)} 480w, ${imageUrl(afterImage, 800)} 800w, ${imageUrl(afterImage, 1200)} 1200w`}
                                sizes={featured ? '(max-width: 1023px) calc(100vw - 48px), 720px' : '(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 45vw, 420px'}
                                alt=""
                                className="home-project__photo"
                                loading="lazy"
                                decoding="async"
                            />
                        ) : (
                            <span className="home-project__placeholder">MAG</span>
                        )}
                    </Link>
                )}

                {featured && !comparing && <span className="home-project__featured-label">En detalle</span>}
                {hasComparison && (
                    <button
                        type="button"
                        className={`home-project__compare-button ${inviteReady && !hasCompared ? 'home-project__compare-button--invite' : ''}`}
                        aria-pressed={comparing}
                        aria-controls={mediaId}
                        aria-label={`${comparing ? 'Cerrar comparación' : 'Comparar antes y después'}: ${project.title}`}
                        onClick={() => {
                            setHasCompared(true);
                            setComparing(value => !value);
                        }}
                    >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                            {comparing ? <path d="m6 6 12 12M6 18 18 6" /> : <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M12 3v18m-4-11-2 2 2 2m8-4 2 2-2 2" /></>}
                        </svg>
                        {comparing ? 'Ver resultado' : 'Antes / Después'}
                    </button>
                )}
            </div>

            <Link to={projectPath} className="home-project__caption" aria-labelledby={titleId}>
                <div className="home-project__details">
                    {project.category && <span className="home-project__category">{project.category}</span>}
                    <h3 id={titleId} className="home-project__title">{project.title}</h3>
                    {project.location && (
                        <p className="home-project__location">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                                <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" />
                            </svg>
                            {project.location}
                        </p>
                    )}
                </div>
                <span className="home-project__visit" aria-hidden="true">
                    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M5 19 19 5M5 5h14v14" />
                    </svg>
                </span>
            </Link>
        </article>
    );
}

export default HomeProjectCard;

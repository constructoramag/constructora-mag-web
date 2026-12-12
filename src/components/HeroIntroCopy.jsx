import { useEffect, useRef } from 'react';

const VISIT_KEY = 'mag.hero-intro.v1';

export default function HeroIntroCopy({ title, mainTitle, location, subtitle, ready }) {
    const root = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        if (!ready || started.current) return;
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const animations = [];
        const finish = () => animations.forEach(animation => animation.cancel());
        const onPreferenceChange = event => { if (event.matches) finish(); };
        preference.addEventListener('change', onPreferenceChange);
        const frame = requestAnimationFrame(() => {
            if (preference.matches || !root.current?.animate) return;
            try {
                if (sessionStorage.getItem(VISIT_KEY)) return;
                sessionStorage.setItem(VISIT_KEY, 'seen');
            } catch { /* La portada también funciona con el almacenamiento bloqueado. */ }
            started.current = true;

            root.current.querySelectorAll('.video-hero__title-part').forEach((part, index) => {
                animations.push(part.animate([
                    { opacity: 0, transform: 'translateY(22px)' },
                    { opacity: 1, transform: 'translateY(0)' }
                ], { duration: 850, delay: index * 180, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
            });

            const letters = root.current.querySelectorAll('.video-hero__letter');
            const interval = Math.min(24, 1700 / Math.max(letters.length, 1));
            letters.forEach((letter, index) => {
                animations.push(letter.animate([
                    { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
                    { opacity: 1, clipPath: 'inset(0 0 0 0)' }
                ], { duration: 120, delay: 650 + index * interval, easing: 'ease-out', fill: 'backwards' }));
            });
        });

        return () => {
            cancelAnimationFrame(frame);
            finish();
            preference.removeEventListener('change', onPreferenceChange);
        };
    }, [ready, title, subtitle]);

    return (
        <div ref={root} className="video-hero__copy">
            <span className="video-hero__eyebrow">MAG · Servicios Integrales</span>
            <h1 className="video-hero__title" aria-label={title}>
                <span className="video-hero__title-part" aria-hidden="true">{mainTitle}</span>
                {location && <span className="video-hero__title-part video-hero__location" aria-hidden="true">{location}</span>}
            </h1>
            <p className="video-hero__subtitle">
                <span className="video-hero__accessible-copy">{subtitle}</span>
                <span aria-hidden="true">
                    {(subtitle || '').split(/(\s+)/).map((word, index) => /\s/.test(word) ? word : (
                        <span className="video-hero__word" key={index}>
                            {Array.from(word).map((letter, character) => <span key={character} className="video-hero__letter">{letter}</span>)}
                        </span>
                    ))}
                </span>
            </p>
        </div>
    );
}

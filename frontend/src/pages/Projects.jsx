import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { FadeIn } from '../components/Reveal';

const SECTORS = [
    { v: 'all', l: 'All' },
    { v: 'oil-gas', l: 'Oil & Gas' },
    { v: 'infrastructure', l: 'Infrastructure' },
    { v: 'aerospace', l: 'Aerospace' },
    { v: 'automotive', l: 'Automotive' },
    { v: 'energy', l: 'Energy' },
    { v: 'marine', l: 'Marine' },
    { v: 'construction', l: 'Construction' },
];

export default function Projects() {
    const [sector, setSector] = useState('all');
    const url = sector === 'all' ? '/projects' : `/projects?sector=${sector}`;
    const { data: projectsData, loading } = useFetch(url);
    const projects = projectsData || [];

    return (
        <>
            <header className="page-header">
                <div className="eyebrow">Case Studies · {projects.length} programs</div>
                <h1>Built with <span className="accent">Helix.</span></h1>
                <p>Sea bridges, refineries, wind farms, defence prototypes — programs we've supplied across India's most ambitious infrastructure.</p>
            </header>

            <section style={{ padding: '40px 0 var(--section)' }}>
                <div className="container">
                    <div className="filter-tabs">
                        {SECTORS.map((s) => (
                            <button
                                key={s.v}
                                className={`filter-tab ${sector === s.v ? 'active' : ''}`}
                                onClick={() => setSector(s.v)}
                            >
                                {s.l}
                            </button>
                        ))}
                    </div>

                    {loading && <div className="empty-state"><span className="loader"></span> Loading...</div>}

                    <div className="project-grid">
                        {projects.map((p, i) => (
                            <FadeIn key={p._id} delay={Math.min(i * 0.06, 0.3)}>
                                <Link to={`/projects/${p.slug}`} className="project-card">
                                    <div className="project-img">
                                        <img
                                            src={p.coverImage}
                                            alt={p.name}
                                            onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${p.slug}/1200/750`; }}
                                        />
                                        <div className="project-img-overlay">
                                            <span className="project-sector">{p.sector.replace('-', ' & ')}</span>
                                        </div>
                                    </div>
                                    <div className="project-body">
                                        <div className="project-client">{p.client} · {p.year}</div>
                                        <h3>{p.name}</h3>
                                        <p>{p.summary}</p>
                                        <div className="project-stats">
                                            {p.stats?.slice(0, 3).map((s, j) => (
                                                <div key={j}>
                                                    <div className="stat-value">{s.value}</div>
                                                    <div className="stat-label">{s.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

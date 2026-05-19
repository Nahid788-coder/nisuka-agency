import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { FadeIn } from '../components/Reveal';

export default function ProjectDetail() {
    const { slug } = useParams();
    const { data: project, loading, error } = useFetch(`/projects/${slug}`);

    useEffect(() => { window.scrollTo(0, 0); }, [slug]);

    if (loading) return <div className="page-header"><span className="loader"></span> Loading...</div>;
    if (error || !project) return (
        <div className="page-header">
            <h1>Project not found</h1>
            <Link to="/projects" className="btn btn-outline" style={{ marginTop: 24 }}>← All projects</Link>
        </div>
    );

    return (
        <>
            <motion.section
                className="project-detail-hero"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <img
                    src={project.coverImage}
                    alt={project.name}
                    onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${project.slug}/1600/900`; }}
                />
                <div className="project-detail-overlay">
                    <div>
                        <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 16 }}>
                            {project.client} · {project.location} · {project.year}
                        </div>
                        <h1>{project.name}</h1>
                    </div>
                </div>
            </motion.section>

            <div className="project-detail-body">
                <FadeIn>
                    <p style={{ fontSize: 22, lineHeight: 1.5, color: 'var(--ink)', fontFamily: 'var(--serif)', fontWeight: 500, letterSpacing: '-0.01em' }}>
                        {project.summary}
                    </p>

                    {project.stats?.length > 0 && (
                        <div className="project-stat-grid">
                            {project.stats.map((s, i) => (
                                <div key={i}>
                                    <div className="v">{s.value}</div>
                                    <div className="l">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {project.challenge && (
                        <>
                            <h2>The challenge</h2>
                            <p>{project.challenge}</p>
                        </>
                    )}

                    {project.solution && (
                        <>
                            <h2>The solution</h2>
                            <p>{project.solution}</p>
                        </>
                    )}

                    {project.outcome && (
                        <>
                            <h2>The outcome</h2>
                            <p>{project.outcome}</p>
                        </>
                    )}

                    <div style={{ marginTop: 60, padding: 32, background: 'var(--ink)', color: 'var(--bg)', textAlign: 'center' }}>
                        <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 16 }}>Similar program?</div>
                        <h3 style={{ fontSize: 32, color: 'var(--bg)', marginBottom: 16, letterSpacing: '-0.02em' }}>Let's talk specs.</h3>
                        <Link to="/rfq" className="btn btn-orange">Start an RFQ <i className="fa-solid fa-arrow-right btn-arrow-icon"></i></Link>
                    </div>
                </FadeIn>
            </div>
        </>
    );
}

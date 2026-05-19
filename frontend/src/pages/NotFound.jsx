import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <section className="auth-page" style={{ flexDirection: 'column', textAlign: 'center' }}>
            <div className="eyebrow">404 · Off the rails</div>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(120px, 22vw, 320px)', lineHeight: 1, color: 'var(--orange)', margin: '24px 0', letterSpacing: '-0.04em', fontWeight: 700 }}>404</h1>
            <p style={{ color: 'var(--steel)', maxWidth: 480, marginBottom: 32 }}>The page you're looking for has been melted down for scrap. Try the catalog or get a quote.</p>
            <div style={{ display: 'flex', gap: 12 }}>
                <Link to="/" className="btn btn-orange">Home <i className="fa-solid fa-arrow-right btn-arrow-icon"></i></Link>
                <Link to="/products" className="btn btn-outline">Catalog</Link>
            </div>
        </section>
    );
}

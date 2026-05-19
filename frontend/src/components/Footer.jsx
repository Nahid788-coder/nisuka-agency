import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-grid">
                <div className="footer-brand">
                    <h3>Helix<span className="accent">.</span></h3>
                    <p>Engineered systems for modern infrastructure. Mill-direct steel, precision-machined components, and turnkey custom fabrication — ISO 9001 / AS9100D certified.</p>
                </div>
                <div>
                    <h4>Products</h4>
                    <ul>
                        <li><Link to="/products?category=structural-steel">Structural Steel</Link></li>
                        <li><Link to="/products?category=precision-machined">CNC Precision</Link></li>
                        <li><Link to="/products?category=fasteners">Fasteners</Link></li>
                        <li><Link to="/products?category=industrial-pipes">Industrial Pipes</Link></li>
                        <li><Link to="/products?category=sheet-metal">Sheet Metal</Link></li>
                    </ul>
                </div>
                <div>
                    <h4>Company</h4>
                    <ul>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/projects">Case Studies</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/rfq">Request Quote</Link></li>
                    </ul>
                </div>
                <div>
                    <h4>Connect</h4>
                    <ul>
                        <li><a href="mailto:hello@helixindustrial.com">hello@helixindustrial.com</a></li>
                        <li><a href="tel:+919876543210">+91 98765 43210</a></li>
                        <li><span style={{ color: 'rgba(250,250,247,0.5)' }}>Bhilai · Chennai · Pune</span></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <span>© 2026 Helix Industrial Pvt Ltd · CIN: U27100MH2018PTC123456</span>
                <span>ISO 9001 · AS9100D · IBR · ASME U-Stamp</span>
            </div>
        </footer>
    );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Homepage() {
    useEffect(() => {
        document.title = 'Home';
    }, []);

    return (
        <div className="homepage">
            <header className="homepage-header">
                <h1>Welcome to the Colourful Homepage!</h1>
                <p>Your introduction to React, routing and more.</p>
            </header>

            <section className="concepts">
                <h2>Key Concepts Explained</h2>
                <ul>
                    <li>
                        <strong>Conditional Rendering:</strong> React can show or hide parts of the UI depending on state
                        or props. This allows components to render different output based on conditions.
                    </li>
                    <li>
                        <strong>useEffect Hook:</strong> A hook used for running side effects such as data fetching, manual
                        DOM manipulation, or updating the document title; it runs after render and can depend on values.
                    </li>
                    <li>
                        <strong>Routing Components:</strong> Libraries like <code>react-router-dom</code> provide
                        components such as <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and
                        <code>Link</code> to enable client‑side navigation without full page reloads.
                    </li>
                </ul>
            </section>
            <div className="homepage-action">
                <Link to="/price-checker" className="btn primary">
                    Go to Price Checker
                </Link>
            </div>
        </div>
    );
}
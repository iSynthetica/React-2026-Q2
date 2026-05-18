import { Link } from 'react-router-dom';
import './AboutPage.css';

function AboutPage() {
  return (
    <main className="about-page">
      <h1>About</h1>
      <p>Placeholder — full content in Phase 6.</p>
      <Link to="/">Back to home</Link>
    </main>
  );
}

export default AboutPage;

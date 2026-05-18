import { Link } from 'react-router-dom';
import './AboutPage.css';

const AUTHOR_NAME = 'iSynthetica';

const RS_SCHOOL_REACT_URL =
  'https://github.com/rolling-scopes-school/tasks/tree/master/react';

function AboutPage() {
  return (
    <main className="about-page">
      <h1>About</h1>

      <section
        className="about-page__section"
        aria-labelledby="about-app-heading"
      >
        <h2 id="about-app-heading">Application</h2>
        <p>
          Star Trek Characters is a single-page app that searches the{' '}
          <a href="https://stapi.co" target="_blank" rel="noopener noreferrer">
            STAPI
          </a>{' '}
          database. Browse paginated results, open character details in a side
          panel, and keep your place with URL-synchronized navigation.
        </p>
      </section>

      <section
        className="about-page__section"
        aria-labelledby="about-author-heading"
      >
        <h2 id="about-author-heading">Author</h2>
        <p>
          Built by <strong>{AUTHOR_NAME}</strong> as part of the RS School React
          course.
        </p>
      </section>

      <section
        className="about-page__section"
        aria-labelledby="about-course-heading"
      >
        <h2 id="about-course-heading">Course</h2>
        <p>
          <a
            href={RS_SCHOOL_REACT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            RS School — React course
          </a>
        </p>
      </section>

      <p className="about-page__back">
        <Link to="/?page=1">Back to home</Link>
      </p>
    </main>
  );
}

export default AboutPage;

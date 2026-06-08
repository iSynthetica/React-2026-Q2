import { type FormSubmission } from '../../types/form';
import './SubmissionTile.css';

export interface SubmissionTileProps {
  submission: FormSubmission;
  isHighlighted?: boolean;
}

function getSourceLabel(source: FormSubmission['source']): string {
  return source === 'uncontrolled' ? 'Uncontrolled' : 'React Hook Form';
}

function SubmissionTile({
  submission,
  isHighlighted = false,
}: SubmissionTileProps) {
  const tileClassName = [
    'submission-tile',
    isHighlighted ? 'submission-tile--highlighted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={tileClassName} data-testid="submission-tile">
      <img
        className="submission-tile__image"
        src={submission.imageBase64}
        alt={`${submission.name} profile`}
      />

      <div className="submission-tile__content">
        <div className="submission-tile__header">
          <h3 className="submission-tile__name">{submission.name}</h3>
          <span className="submission-tile__badge">
            {getSourceLabel(submission.source)}
          </span>
        </div>

        <dl className="submission-tile__details">
          <div className="submission-tile__detail">
            <dt>Age</dt>
            <dd>{submission.age}</dd>
          </div>
          <div className="submission-tile__detail">
            <dt>Email</dt>
            <dd>{submission.email}</dd>
          </div>
          <div className="submission-tile__detail">
            <dt>Gender</dt>
            <dd>{submission.gender}</dd>
          </div>
          <div className="submission-tile__detail">
            <dt>Country</dt>
            <dd>{submission.country}</dd>
          </div>
          <div className="submission-tile__detail">
            <dt>Terms</dt>
            <dd>{submission.acceptedTerms ? 'Accepted' : 'Not accepted'}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export default SubmissionTile;

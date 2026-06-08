import { useState } from 'react';
import Modal from '../../components/Modal/Modal';
import ReactHookFormView from '../../components/ReactHookFormView/ReactHookFormView';
import SubmissionTiles from '../../components/SubmissionTiles/SubmissionTiles';
import UncontrolledForm from '../../components/UncontrolledForm/UncontrolledForm';
import './MainPage.css';

type ActiveForm = 'uncontrolled' | 'rhf' | null;

const MODAL_TITLES: Record<Exclude<ActiveForm, null>, string> = {
  uncontrolled: 'Uncontrolled Form',
  rhf: 'React Hook Form',
};

function MainPage() {
  const [activeForm, setActiveForm] = useState<ActiveForm>(null);

  const handleClose = (): void => {
    setActiveForm(null);
  };

  const handleSuccess = (): void => {
    setActiveForm(null);
  };

  return (
    <main className="main-page">
      <header className="main-page__header">
        <h1 className="main-page__title">Form Submissions</h1>
        <p className="main-page__subtitle">
          Open a form, submit valid data, and see the result below.
        </p>
      </header>

      <section className="main-page__actions" aria-label="Open forms">
        <button
          type="button"
          className="form-field__button form-field__button--primary"
          onClick={() => setActiveForm('uncontrolled')}
        >
          Open Uncontrolled Form
        </button>
        <button
          type="button"
          className="form-field__button form-field__button--primary"
          onClick={() => setActiveForm('rhf')}
        >
          Open React Hook Form
        </button>
      </section>

      <section className="main-page__submissions" aria-label="Submissions">
        <h2 className="main-page__section-title">Submissions</h2>
        <SubmissionTiles />
      </section>

      <Modal
        isOpen={activeForm !== null}
        onClose={handleClose}
        title={activeForm ? MODAL_TITLES[activeForm] : ''}
      >
        {activeForm === 'uncontrolled' && (
          <UncontrolledForm onSuccess={handleSuccess} />
        )}
        {activeForm === 'rhf' && (
          <ReactHookFormView onSuccess={handleSuccess} />
        )}
      </Modal>
    </main>
  );
}

export default MainPage;

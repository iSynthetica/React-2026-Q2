import { Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import AppTopBar from './components/AppTopBar/AppTopBar';
import HomeLayout from './pages/HomeLayout/HomeLayout';
import CharacterDetails from './pages/CharacterDetails/CharacterDetails';
import AboutPage from './pages/AboutPage/AboutPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <div className="app-shell">
        <AppTopBar />
        <div className="app-shell__content">
          <Routes>
            <Route path="/" element={<HomeLayout />}>
              <Route index element={<CharacterDetails />} />
            </Route>
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
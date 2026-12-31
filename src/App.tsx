import { Suspense, lazy, FC } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import IntroPage from './components/IntroPage';
import ImageProtection from './components/ImageProtection';
import { pageLoaders } from './app/pageLoaders';
import { paths } from './config/navigation';
import './App.css';

const HomePage = lazy(pageLoaders[paths.main]);
const pages = Object.entries(pageLoaders)
  .filter(([path]) => path !== paths.intro && path !== paths.main)
  .map(([path, load]) => ({ path, Component: lazy<FC>(load) }));

const App: FC = () => <Router><AppContent /></Router>;

const AppContent: FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === paths.intro || pathname === paths.main;

  return (
    <>
      <ImageProtection />
      {isHome ? (
        <Suspense fallback={<IntroPage loading />}><HomePage /></Suspense>
      ) : (
        <SiteLayout>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              {pages.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
            </Routes>
          </Suspense>
        </SiteLayout>
      )}
    </>
  );
};

export default App;

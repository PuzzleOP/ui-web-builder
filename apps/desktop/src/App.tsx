import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import AnimationsPage from './pages/AnimationsPage';
import AiBuildPage from './pages/AiBuildPage';
import ContentPage from './pages/ContentPage';
import DesignPage from './pages/DesignPage';
import HomePage from './pages/HomePage';
import PreviewPage from './pages/PreviewPage';

function App(): JSX.Element {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="design" element={<DesignPage />} />
          <Route path="content" element={<ContentPage />} />
          <Route path="animations" element={<AnimationsPage />} />
          <Route path="ai-build" element={<AiBuildPage />} />
          <Route path="preview" element={<PreviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;

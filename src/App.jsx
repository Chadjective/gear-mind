import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SkipLink } from './components/common/SkipLink';
import { Header } from './components/layout/Header';
import { PageContainer } from './components/layout/PageContainer';
import { ToastContainer } from './components/common/Toast';
import { HomePage } from './pages/HomePage';
import { InventoryPage } from './pages/InventoryPage';
import { DevicePage } from './pages/DevicePage';
import { LessonPage } from './pages/LessonPage';
import { SettingsPage } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ConnectPage } from './pages/ConnectPage';
import { useSettingsStore } from './stores/settingsStore';
import { seedDemoIfNeeded } from './services/seedDemo';
import { useDeviceStore } from './stores/deviceStore';

export default function App() {
  const loadSettings = useSettingsStore(s => s.loadSettings);

  useEffect(() => {
    loadSettings();
    seedDemoIfNeeded().then((added) => {
      if (added) useDeviceStore.getState().fetchDevices();
    });

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      const { theme, applyTheme } = useSettingsStore.getState();
      if (theme === 'system') applyTheme('system');
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [loadSettings]);

  return (
    <BrowserRouter>
      <SkipLink />
      <div className="min-h-screen bg-gray-50 dark:bg-surface-dark text-gray-900 dark:text-gray-100">
        <Header />
        <PageContainer>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/device/:deviceId" element={<DevicePage />} />
            <Route path="/device/:deviceId/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/connect" element={<ConnectPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageContainer>
      </div>
      <ToastContainer />
    </BrowserRouter>
  );
}

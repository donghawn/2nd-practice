import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { FloatingTimelineControl } from './components/navigation/FloatingTimelineControl';
import { LandingPage } from './components/page/LandingPage';

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={ <LandingPage /> } />
        </Routes>
      </AppShell>
      <FloatingTimelineControl />
    </BrowserRouter>
  );
}

export default App;

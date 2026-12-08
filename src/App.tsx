import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar, AssistantBubble } from './components/Navbar';
import { Assistant } from './components/Assistant';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { DestinationDetail } from './pages/DestinationDetail';
import { Planner } from './pages/Planner';
import { RoutePage } from './pages/RoutePage';
import { Budget } from './pages/Budget';
import { MyTrips } from './pages/MyTrips';
import { Quiz } from './pages/Quiz';
import { useState } from 'react';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-cream">
        <Navbar />
        <main key={pathname} className="animate-page-in">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/destination/:id" element={<DestinationDetail />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/route" element={<RoutePage />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/trips" element={<MyTrips />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <AssistantBubble onClick={() => setAssistantOpen(true)} />
        <Assistant open={assistantOpen} onClose={() => setAssistantOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

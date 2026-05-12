import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from './store'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/Home'
import PlaygroundPage from './pages/Playground'
import EventLoopPage from './pages/EventLoop'
import CallStackPage from './pages/CallStack'
import AsyncJavaScriptPage from './pages/AsyncJavaScript'
import ClosuresPage from './pages/Closures'
import HoistingPage from './pages/Hoisting'
import ReactRenderPage from './pages/ReactRender'
import LearningHubPage from './pages/LearningHub'
import AboutPage from './pages/About'

function App() {
  const theme = useSelector((state: RootState) => state.theme.mode)

  useEffect(() => {
    // Apply theme on mount
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
          <Route path="/event-loop" element={<EventLoopPage />} />
          <Route path="/call-stack" element={<CallStackPage />} />
          <Route path="/async" element={<AsyncJavaScriptPage />} />
          <Route path="/closures" element={<ClosuresPage />} />
          <Route path="/hoisting" element={<HoistingPage />} />
          <Route path="/react-render" element={<ReactRenderPage />} />
          <Route path="/learning" element={<LearningHubPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </MainLayout>
    </div>
  )
}

export default App

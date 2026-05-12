import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../store'
import Sidebar from '../components/shared/Sidebar'
import Header from '../components/shared/Header'
import FloatingControlPanel from '../components/shared/FloatingControlPanel'

interface MainLayoutProps {
  children: React.ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window === 'undefined' ? true : window.innerWidth >= 768
  )
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.localStorage.getItem('js-executor:sidebar-collapsed') === '1'
  })
  const theme = useSelector((state: RootState) => state.theme.mode)
  const sidebarCollapsed = isDesktop ? desktopSidebarCollapsed : false
  const sidebarOpen = isDesktop ? true : mobileSidebarOpen

  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 768)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('js-executor:sidebar-collapsed', desktopSidebarCollapsed ? '1' : '0')
  }, [desktopSidebarCollapsed])

  useEffect(() => {
    if (isDesktop) {
      setMobileSidebarOpen(false)
    }
  }, [isDesktop])

  const toggleDesktopSidebarCollapse = () => {
    setDesktopSidebarCollapsed((previous) => !previous)
  }

  return (
    <div className={`flex h-screen bg-background text-foreground ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        collapsed={sidebarCollapsed}
        onToggle={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header
          onToggleSidebar={() => setMobileSidebarOpen((previous) => !previous)}
          onToggleCollapse={toggleDesktopSidebarCollapse}
          sidebarCollapsed={sidebarCollapsed}
          isDesktop={isDesktop}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="min-h-full">{children}</div>
        </main>
      </div>

      {/* Floating Control Panel */}
      <FloatingControlPanel />
    </div>
  )
}

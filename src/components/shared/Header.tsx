import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import type { RootState } from '../../store'
import { Menu, Moon, Sun, Play, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { toggleTheme } from '../../store/slices/themeSlice'
import { NAVIGATION_ITEMS } from '../../constants'

interface HeaderProps {
  onToggleSidebar: () => void
  onToggleCollapse: () => void
  sidebarCollapsed: boolean
  isDesktop: boolean
}

export default function Header({
  onToggleSidebar,
  onToggleCollapse,
  sidebarCollapsed,
  isDesktop,
}: HeaderProps) {
  const dispatch = useDispatch()
  const location = useLocation()
  const theme = useSelector((state: RootState) => state.theme.mode)
  const activePage =
    NAVIGATION_ITEMS.find((item) => item.path === location.pathname)?.label ?? 'Dashboard'

  return (
    <header className="glass !border-0 flex h-16 items-center justify-between px-4 md:px-6">
      {/* Left */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-2 transition-colors hover:bg-muted/70 md:hidden"
          title="Toggle sidebar"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <button
          onClick={onToggleCollapse}
          className="hidden rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground md:inline-flex"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-xs uppercase tracking-[0.14em] text-muted-foreground">
            JavaScript Executor
          </p>
          <h1 className="truncate text-base font-semibold text-foreground">{activePage}</h1>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <Link
          to="/playground"
          className="hidden items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:inline-flex"
        >
          <Play size={14} />
          {isDesktop && sidebarCollapsed ? 'Open Playground' : 'Run Code'}
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="rounded-lg p-2 transition-colors hover:bg-muted/70"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  )
}

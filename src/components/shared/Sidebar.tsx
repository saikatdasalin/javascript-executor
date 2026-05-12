import { Link, useLocation } from 'react-router-dom'
import {
  ArrowUp,
  BookOpen,
  Boxes,
  Circle,
  Code,
  GitBranch,
  Home,
  Info,
  Layers,
  PanelLeftClose,
  Zap,
} from 'lucide-react'
import { NAVIGATION_ITEMS } from '../../constants'
import logo from '../../assets/logo.png'

interface SidebarProps {
  open: boolean
  collapsed: boolean
  onToggle?: () => void
}

const iconMap = {
  Home,
  Code,
  GitBranch,
  Layers,
  Zap,
  Circle,
  ArrowUp,
  Boxes,
  BookOpen,
  Info,
}

export default function Sidebar({ open, collapsed, onToggle }: SidebarProps) {
  const location = useLocation()

  return (
    <>
      <aside
        className={`glass !border-0 fixed left-0 top-0 z-50 flex h-full w-72 flex-col shadow-sm transition-all duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0 ${collapsed ? 'md:w-20' : 'md:w-72'}`}
      >
        <div className={`flex h-16 items-center justify-between px-4 ${collapsed ? 'md:px-2' : ''}`}>
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
            <img src={logo} alt="JS Executor Logo" className="h-9 w-9 rounded-md object-cover" />
            {!collapsed && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Workspace</p>
                <h1 className="text-lg font-bold text-foreground">JS Executor</h1>
              </div>
            )}
          </div>
          <button
            onClick={onToggle}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground md:hidden"
            aria-label="Close sidebar"
          >
            <PanelLeftClose size={18} />
          </button>
        </div>

        <nav className={`flex-1 overflow-y-auto py-4 ${collapsed ? 'px-2' : 'px-3'}`}>
          {!collapsed && (
            <p className="px-3 pb-2 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              Visualizers
            </p>
          )}
          <div className="space-y-2">
            {NAVIGATION_ITEMS.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Code
              const active = location.pathname === item.path

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    if (window.innerWidth < 768) {
                      onToggle?.()
                    }
                  }}
                  className={`flex rounded-lg py-2.5 text-sm transition-all duration-200 ${
                    active
                      ? 'border border-primary/45 bg-primary/15 text-primary'
                      : 'text-muted-foreground hover:bg-muted/75 hover:text-foreground'
                  } ${collapsed ? 'justify-center px-2' : 'items-center gap-3 px-4'}`}
                  title={collapsed ? item.label : undefined}
                  aria-label={collapsed ? item.label : undefined}
                >
                  <Icon size={16} />
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </Link>
              )
            })}
          </div>
        </nav>

        <div
          className={`text-xs text-muted-foreground ${
            collapsed ? 'p-3 text-center' : 'p-4'
          }`}
        >
          {collapsed ? (
            <p className="font-semibold text-foreground">v1.1</p>
          ) : (
            <>
              <p>© 2026 JS Executor</p>
              <p>Interactive Learning Suite v1.1</p>
            </>
          )}
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px] md:hidden" onClick={onToggle} />}
    </>
  )
}


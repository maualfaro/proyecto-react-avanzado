import { createContext, useContext, useState, ReactNode } from 'react'

type TabsContextType = {
  activeTab: string
  setActiveTab: (id: string) => void
}

const TabsContext = createContext<TabsContextType | null>(null)

function useTabs() {
  const context = useContext(TabsContext)

  if (!context) {
    throw new Error('Tabs components must be used inside Tabs')
  }

  return context
}

type TabsProps = {
  children: ReactNode
  defaultTab?: string
}

export function Tabs({ children, defaultTab = 'tasks' }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </TabsContext.Provider>
  )
}

/* ---------------- HEADER ---------------- */

Tabs.Header = function Header({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
      {children}
    </div>
  )
}

/* ---------------- TAB ---------------- */

Tabs.Tab = function Tab({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  const { activeTab, setActiveTab } = useTabs()

  const isActive = activeTab === id

  return (
    <button
      onClick={() => setActiveTab(id)}
      style={{
        padding: '6px 12px',
        cursor: 'pointer',
        border: 'none',
        background: 'transparent',
        borderBottom: isActive ? '2px solid blue' : '2px solid transparent',
        fontWeight: isActive ? 'bold' : 'normal',
      }}
    >
      {children}
    </button>
  )
}


Tabs.Content = function Content({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  const { activeTab } = useTabs()

  if (activeTab !== id) return null

  return <div>{children}</div>
}
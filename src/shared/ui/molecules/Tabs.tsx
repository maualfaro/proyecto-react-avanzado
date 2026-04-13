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

export function Tabs({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState('tasks')

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </TabsContext.Provider>
  )
}


Tabs.Header = function Header({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>{children}</div>
}

Tabs.Tab = function Tab({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  const { activeTab, setActiveTab } = useTabs()

  return (
    <button
      onClick={() => setActiveTab(id)}
      style={{
        fontWeight: activeTab === id ? 'bold' : 'normal',
        borderBottom: activeTab === id ? '2px solid blue' : 'none',
        padding: '5px 10px',
        cursor: 'pointer',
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

  if (id !== activeTab) return null

  return <div>{children}</div>
}
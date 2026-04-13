import { TaskListContainer } from '@/features/tasksManagement'
import { ProjectListContainer } from '@/features/projects'
import { Tabs } from '@/shared/ui/molecules'

function App() {
  
  return (
    <div>
      <h1>Proyecto React</h1>
      <Tabs>
      <Tabs.Header>
        <Tabs.Tab id="tasks">Tareas</Tabs.Tab>
        <Tabs.Tab id="projects">Proyectos</Tabs.Tab>
      </Tabs.Header>

      <Tabs.Content id="tasks">
        <TaskListContainer />
      </Tabs.Content>

      <Tabs.Content id="projects">
        <ProjectListContainer />
      </Tabs.Content>
    </Tabs>
    </div>
  )
}

export default App
import type { Task } from '../types'
import { Card } from '@/shared/ui/molecules'
import { Button, Input, Badge } from '@/shared/ui/atoms'

type Props = {
  tasks: Task[]
  newTask: string
  onChangeNewTask: (value: string) => void
  onAddTask: () => void
  onToggleTask: (id: string) => void
}

export function TaskListPresentation({
  tasks,
  newTask,
  onChangeNewTask,
  onAddTask,
  onToggleTask,
}: Props) {
  return (
    <div>
      <Input
        value={newTask}
        onChange={onChangeNewTask}
        placeholder="Nueva tarea"
      />

      <Button label="Agregar" onClick={onAddTask} />

      {tasks.map(task => (
        <Card key={task.id} title={task.title}>
          <Badge
          text={task.completed ? 'Completada' : 'Pendiente'}
          variant={task.completed ? 'success' : 'warning'}
        />

         <Button
          label={task.completed ? 'Sin terminar' : 'Completar'}
          variant={task.completed ? 'danger' : 'primary'}
          onClick={() => onToggleTask(task.id)}
        />
        </Card>
      ))}
    </div>
  )
}
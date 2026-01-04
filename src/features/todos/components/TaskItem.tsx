import { IconButton } from '@mui/material'
import { X } from 'lucide-react'
import type { Task } from '../types'
import { useDeleteTask } from '../hooks/useDeleteTask'

const TaskItem = ({ id, description }: Task) => {
  const mutation = useDeleteTask();

  const handleDelete = () => {
    mutation.mutate(id);
  };

  return (
    <li>
      <span>{description}</span>
      <IconButton
        onClick={handleDelete}
        color="error"
        size="small"
        aria-label="Concluir tarefa"
      >
        <X size={18} />
      </IconButton>
    </li>
  )
}

export default TaskItem
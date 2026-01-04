import { Button, TextField } from '@mui/material';
import { useState } from 'react';
import { useCreateTask } from '../hooks/useCreateTask';

const CreateTask = () => {

  const [description, setDescription] = useState('');
  const mutation = useCreateTask();

  const handleClick = () => {
    mutation.mutate(description);
    setDescription('');
  }

  return (
    <div>
      <TextField value={description} onChange={(e) => setDescription(e.target.value)} />
      <Button variant='outlined' onClick={handleClick}>Create Task</Button>
    </div>
  )
}

export default CreateTask
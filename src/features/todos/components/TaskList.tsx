import Loading from "@/components/ui/Loading";
import { useTasks } from "../hooks/useTasks";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { data, isLoading } = useTasks();

  const generateTaskList = () => {
    if (data?.length === 0) {
      return <h1>Nenhuma tarefa encontrada</h1>
    }

    return data?.map(task => (
      <TaskItem key={task.id} {...task} />
    ));
  }

  return isLoading ? (
    <Loading containerHeight={200} />
  ) : (
    <ul>
      {generateTaskList()}
    </ul>
  );
};

export default TaskList;
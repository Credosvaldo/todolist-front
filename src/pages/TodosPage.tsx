import CreateTask from "@/features/todos/components/CreateTask";
import TaskList from "@/features/todos/components/TaskList";
import Center from "@/styles/Centralyze";

const TodosPage = () => {

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
      <h1>Todo page</h1>
      <CreateTask />
      <TaskList />
    </div>
  );
};

export default TodosPage;

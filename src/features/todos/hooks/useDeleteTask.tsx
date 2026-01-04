import { useMutation, useQueryClient } from "@tanstack/react-query";
import taskService from "../services/taskService";
import type { Task } from "../types";
import { TASKS_KEY } from "./queryKeys";


export const useDeleteTask = () => {

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (taskId: number) => taskService.deleteTask(taskId),
    onMutate: async (taskId: number) => {
      await queryClient.cancelQueries({ queryKey: [TASKS_KEY] });
      const previousTasks = queryClient.getQueryData<Task[]>([TASKS_KEY]);

      queryClient.setQueryData<Task[]>([TASKS_KEY], oldTasks =>
        oldTasks ? oldTasks.filter(task => task.id !== taskId) : []
      );

      return { previousTasks };
    },
    onError: (_, __, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData<Task[]>([TASKS_KEY], context.previousTasks);
      }
    },
  });
};
import { useMutation, useQueryClient } from "@tanstack/react-query";
import taskService from "../services/taskService";
import { TASKS_KEY } from "./queryKeys";
import type { Task } from "../types";


export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (description: string) => taskService.createTask({ description }),
    onSuccess(data, variables, onMutateResult, context) {
      console.log("Task created successfully:", data);
      console.log({ data, variables, onMutateResult, context })
      queryClient.setQueryData<Task[]>([TASKS_KEY], (oldTasks) => {
        return [...(oldTasks ?? []), data];
      });
    },
  })
}
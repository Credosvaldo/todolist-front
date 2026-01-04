import type { Task } from "../types";
import api from "./api";

const TAKS_SERVICE_PATH = "/tasks";

const taskService = {
  async getAllTasks(): Promise<Task[]> {
    const response = await api.get(TAKS_SERVICE_PATH);
    return response.data;
  },
  async createTask(data: { description?: string }): Promise<Task> {
    const response = await api.post(TAKS_SERVICE_PATH, data);
    return response.data;
  },
  async deleteTask(taskId: number): Promise<void> {
    await api.delete(`${TAKS_SERVICE_PATH}/${taskId}`);
  },
};

export default taskService;

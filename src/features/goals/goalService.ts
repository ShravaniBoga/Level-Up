import { STORAGE_KEYS } from "../../storage/storageKeys";
import { storageService } from "../../storage/storageService";
import { Goal } from "./types";

const getGoals = (): Goal[] => {
  return storageService.get<Goal[]>(STORAGE_KEYS.GOALS) || [];
};

const saveGoals = (goals: Goal[]) => {
  storageService.set(STORAGE_KEYS.GOALS, goals);
};

const addGoal = (goal: Goal) => {
  const goals = getGoals();
  goals.unshift(goal);
  saveGoals(goals);
};

const updateGoal = (updatedGoal: Goal) => {
  const goals = getGoals().map((goal) =>
    goal.id === updatedGoal.id ? updatedGoal : goal,
  );

  saveGoals(goals);
};

const deleteGoal = (id: string) => {
  const goals = getGoals().filter((goal) => goal.id !== id);
  saveGoals(goals);
};

export const goalService = {
  getGoals,
  saveGoals,
  addGoal,
  updateGoal,
  deleteGoal,
};

export type GoalPriority = "Low" | "Medium" | "High";

export type GoalStatus = "Not Started" | "In Progress" | "Completed";

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: GoalPriority;
  status: GoalStatus;
  progress: number;
  deadline: string;
  createdAt: string;
  updatedAt: string;
}

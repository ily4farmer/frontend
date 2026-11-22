export const TodoStatus = {
  active: 'active',
  done: 'done',
} as const;

export type TodoStatuskeys = keyof typeof TodoStatus;

export type Todo = {
  id: number;
  title: string;
  status: TodoStatuskeys;
  createdAt: string;
  updatedAt: string;
};

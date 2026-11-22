import type { GetProp, SelectProps } from 'antd';
import { TodoStatus } from './todo.model';

export const todoOptions: GetProp<SelectProps, 'options'> = [
  { label: 'Активна', value: TodoStatus.active },
  { label: 'Завершено', value: TodoStatus.done },
];

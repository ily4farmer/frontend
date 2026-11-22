import type { Todo, TodoStatuskeys } from './todo.model';

export type TodoGetListItemsRequest = {
  page: number;
  limit: number;
};

export type TodoGetLisItemsResponse = {
  items: Todo[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type TodoGetListPostResponse = Todo[];

export type TodoGetItemByTitleRequest = {
  title: string;
};

export type TodoGetItemByTitleResponse = Todo;

export type TodoCreateItemRequest = {
  title: string;
  status: TodoStatuskeys;
};

export type TodoDeleteItemByIdResponse = {
  id: number;
};

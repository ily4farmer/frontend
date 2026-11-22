import { useQuery } from '@tanstack/react-query';
import { baseQuery } from '../../../shared/api';
import { StandService } from '../../../shared/lib/services/StandService';
import type {
  TodoGetItemByTitleRequest,
  TodoGetItemByTitleResponse,
  TodoGetLisItemsResponse,
  TodoGetListItemsRequest,
} from '../model/todo.types';

export const useTodoGetItemByTitle = ({ title }: TodoGetItemByTitleRequest) => {
  return useQuery({
    queryKey: ['todoItemByTitle'],
    queryFn: () =>
      baseQuery<TodoGetItemByTitleResponse>(`${StandService.getApiPrefix()}/todo/${title}`, {
        method: 'GET',
      }),
    refetchOnMount: false,
  });
};

export const useTodoGetListTodo = (data: TodoGetListItemsRequest) => {
  return useQuery({
    queryKey: ['todoListItems', data],
    queryFn: () =>
      baseQuery<TodoGetLisItemsResponse>(`${StandService.getApiPrefix()}/todo/all-todos`, {
        method: 'POST',
        body: data,
      }),
  });
};

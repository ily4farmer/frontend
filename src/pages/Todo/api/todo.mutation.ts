import { useMutation, useQueryClient } from '@tanstack/react-query';
import { baseQuery } from '../../../shared/api';
import { StandService } from '../../../shared/lib/services/StandService';
import type { TodoCreateItemRequest, TodoDeleteItemByIdResponse } from '../model/todo.types';

export const useTodoCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TodoCreateItemRequest) =>
      baseQuery(`${StandService.getApiPrefix()}/todo/create`, {
        method: 'POST',
        body: data,
      }),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['todoListItems'],
      });
    },
  });
};

export const useTodoDeleteItemById = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TodoDeleteItemByIdResponse) =>
      baseQuery(`${StandService.getApiPrefix()}/todo/${data.id}`, {
        method: 'DELETE',
      }),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['todoListItems'],
      });
    },
  });
};

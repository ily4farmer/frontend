import { Flex } from 'antd';
import { useTodoGetListTodo } from '../api/todo.query';
import { CreateTodoForm } from './CreateTodoForm';
import { SearchTodoInput } from './SearchTodoInput';
import { TodoTableList } from './TodoTableList/TodoTableList';

export const TodoPage = () => {
  const { data } = useTodoGetListTodo({
    limit: 10,
    page: 1,
  });

  console.log(data);

  return (
    <Flex vertical justify="center" gap="medium" align="center">
      <CreateTodoForm />
      <SearchTodoInput />
      <TodoTableList data={data?.items || []} />
    </Flex>
  );
};

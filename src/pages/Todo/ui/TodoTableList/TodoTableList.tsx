import { notification, Table } from 'antd';
import { useTodoDeleteItemById } from '../../api/todo.mutation';
import type { TodoGetLisItemsResponse } from '../../model/todo.types';
import { columns, type DataType } from './todoTablelist.columns';

type TodoTableListProps = {
  data: TodoGetLisItemsResponse['items'];
};

export const TodoTableList = ({ data }: TodoTableListProps) => {
  const [api, contextHolder] = notification.useNotification();

  const { mutate } = useTodoDeleteItemById();

  const handleDelete = async (key: string) => {
    mutate(
      { id: Number(key) },
      {
        onSuccess: () => {
          api.success({
            title: 'Задача успешно удалена',
            placement: 'topRight',
          });
        },

        onError: () => {
          api.error({
            title: 'Не удалось удалить задачу',
            placement: 'topRight',
          });
        },
      },
    );
  };

  const dataTable = data.map(({ id, title, status }) => ({ key: String(id), status, title }));

  const tableColumns = columns({ onDelete: handleDelete });

  return (
    <>
      {contextHolder}
      <Table<DataType> columns={tableColumns} dataSource={dataTable || []} />
    </>
  );
};

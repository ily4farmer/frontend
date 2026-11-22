import { DeleteFilled, SyncOutlined } from '@ant-design/icons';
import { Button, Flex, type TableProps, Tag, Typography } from 'antd';
import type { Todo, TodoStatuskeys } from '../../model/todo.model';

export type DataType = {
  key: string;
  title: string;
  status: TodoStatuskeys;
};

type ColumnsProps = {
  onDelete: (key: string) => void;
};

export const columns = ({ onDelete }: ColumnsProps): TableProps<DataType>['columns'] => {
  return [
    {
      title: 'Нзавание',
      dataIndex: 'title',
      key: 'title',
      render: text => <Typography.Text>{text}</Typography.Text>,
    },
    {
      title: 'Статус',
      key: 'status',
      dataIndex: 'status',
      render: () => (
        <Flex gap="small" align="center" wrap>
          <Tag color={'processing'} icon={<SyncOutlined spin />} variant={'filled'}>
            В Процессе
          </Tag>
        </Flex>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (__, record) => (
        <Button
          type="text"
          danger
          icon={<DeleteFilled />}
          aria-label={`Удалить задачу ${record.title}`}
          onClick={() => onDelete(String(record.key))}
        />
      ),
    },
  ];
};

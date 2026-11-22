import { Button, Form, type FormProps, Input, notification, Select } from 'antd';
import { useTodoCreateItem } from '../api/todo.mutation';
import { todoOptions } from '../model/todo.constants';
import { TodoStatus, type TodoStatuskeys } from '../model/todo.model';

type FieldType = {
  title: string;
  status: TodoStatuskeys;
};

export const CreateTodoForm = () => {
  const [form] = Form.useForm<FieldType>();
  const [api, contextHolder] = notification.useNotification();

  const { mutate } = useTodoCreateItem();

  const onFinish: FormProps<FieldType>['onFinish'] = values => {
    console.log('Success:', values);

    mutate(values, {
      onSuccess: () => {
        form.resetFields();

        api.success({
          title: 'Задача успешно создана',
          placement: 'topRight',
        });
      },

      onError: () => {
        api.error({
          title: 'Не удалось создать задачу',
          placement: 'topRight',
        });
      },
    });

    form.resetFields();
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = errorInfo => {
    console.log('Failed:', errorInfo);
    api.error({
      title: 'Ошибка заполнения формы',
      placement: 'topRight',
      duration: 5,
    });
  };

  return (
    <>
      {contextHolder}
      <Form
        form={form}
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        initialValues={{ status: TodoStatus.active }}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="Название задачи"
          name="title"
          rules={[
            { required: true, message: 'Введите название' },
            { min: 1, message: 'Минимум 1 символ' },
            { max: 128, message: 'Максимум 128 символов' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item<FieldType> name="status" label="Статус задачи" rules={[{ required: true }]}>
          <Select placeholder="Select a option and change input text above" options={todoOptions} />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

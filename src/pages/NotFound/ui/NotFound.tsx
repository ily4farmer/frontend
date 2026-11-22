import { Result } from 'antd';
import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <Result
      status="404"
      title="404"
      subTitle="Страница не найдена"
      extra={<Link to="/">Вернуться на главную</Link>}
    />
  );
}

import React from 'react';
import { Form, Button, Input } from 'antd';
import PubForm from '..';

export default () => {
  const [form] = Form.useForm();
  const options = [
    { label: '用户名', field: 'username', component: <Input placeholder="请输入用户名" /> },
    { label: '密码', field: 'password', component: <Input.Password placeholder="请输入密码" /> },
  ];

  return (
    <PubForm
      form={form}
      name="basic"
      onFinish={(v) => console.log(v)}
      options={options}
    >
      <Button htmlType="submit" type="primary">
        提交
      </Button>
    </PubForm>
  );
};

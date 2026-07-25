import React from 'react';
import PubTable from '..';

const data = [
  { key: '1', name: '张三', age: 32, address: '北京市海淀区' },
  { key: '2', name: '李四', age: 42, address: '上海市浦东新区' },
];

const columns = [
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '年龄', dataIndex: 'age', key: 'age' },
  { title: '住址', dataIndex: 'address', key: 'address' },
];

export default () => (
  <PubTable
    data={data}
    columns={columns}
    pageOption={{ isAuto: true }}
    header={{
      tableTitle: '用户列表',
      HeaderRender: [
        { text: '添加', type: 'primary', onClick: () => console.log('添加') },
      ],
    }}
  />
);

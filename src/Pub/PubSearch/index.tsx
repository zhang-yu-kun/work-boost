import PubForm from "../PubForm";
import { Button } from "antd";
import type { PublicSearchIF } from "../../common/types";
import { useState, useEffect } from "react";

/**
 * PubSearch - 搜索栏组件
 *
 * 基于 PubForm 封装，固定 4 列布局，内置查询/重置按钮，
 * 支持折叠功能（超过 7 项时可展开/收起）。
 *
 * @example
 * ```tsx
 * const [form] = Form.useForm();
 *
 * const options = [
 *   { label: '姓名', field: 'name', component: <Input /> },
 *   { label: '状态', field: 'status', component: <Select /> },
 * ];
 *
 * <PubSearch
 *   form={form}
 *   options={options}
 *   onFinish={(values) => fetchData(values)}
 *   collapse
 * />
 * ```
 */
const PubSearch: React.FC<PublicSearchIF> = ({
  form,
  options,
  onFinish,
  collapse = false,
}) => {
  const [collapsed, setCollapsed] = useState(true);
  const [list, setList] = useState(options);
  useEffect(() => {
    if (collapse && collapsed) {
      setList(options.slice(0, 7));
    } else {
      setList(options);
    }
  }, [collapse, collapsed, options]);
  return (
    <div style={{ padding: "12px 22px", background: "#fff", borderRadius: 8 }}>
      <PubForm
        form={form}
        name="search"
        options={list}
        onFinish={onFinish}
        column={4}
        formlayout={{ labelCol: { span: 4 }, wrapperCol: { span: 20 } }}
      >
        <div
          data-testid="buttons"
          style={{
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
          }}
        >
          <Button type="primary" htmlType="submit">
            查询
          </Button>
          <Button onClick={() => form.resetFields()} style={{ marginLeft: 8 }}>
            重置
          </Button>
          {collapse && options.length > 7 && (
            <Button
              type="link"
              onClick={() => setCollapsed(!collapsed)}
              data-testid="collapsed"
            >
              {collapsed ? "展开" : "收起"}
            </Button>
          )}
        </div>
      </PubForm>
    </div>
  );
};
export default PubSearch;

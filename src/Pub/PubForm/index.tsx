import { Form, Row, Col } from "antd";
import { form_column_map, form_offset_config_map } from "../../common/constant";
import type { PublicFormIF, OptionItemIF } from "../../common/types";

/**
 * PubForm - 通用业务表单组件
 *
 * 基于 antd Form 封装，支持 1-4 列布局，通过 options 配置表单项，
 * 适用于中后台查询表单、数据录入等场景。
 *
 * @example
 * ```tsx
 * const [form] = Form.useForm();
 *
 * const options = [
 *   { label: '姓名', field: 'name', component: <Input /> },
 *   { label: '年龄', field: 'age', component: <InputNumber /> },
 * ];
 *
 * <PubForm
 *   form={form}
 *   name="myForm"
 *   options={options}
 *   onFinish={(values) => console.log(values)}
 *   column={2}
 * />
 * ```
 */
const PubForm: React.FC<PublicFormIF> = ({
  form,
  name,
  options,
  onFinish,
  column = 2,
  formlayout = { labelCol: { span: 8 }, wrapperCol: { span: 16 } },
  children,
}) => {
  const offset = (): number => {
    const { map, length } = form_offset_config_map[column];
    const index = options.length % length;
    return map[index];
  };

  return (
    <Form
      name={name}
      form={form}
      onFinish={onFinish}
      {...formlayout}
      style={{ width: "100%" }}
      clearOnDestroy
    >
      <Row gutter={16}>
        {options?.map((item: OptionItemIF, index) => {
          if (item.isFlex) {
            return (
              <Col
                style={{ marginTop: 12, marginBottom: 12 }}
                span={form_column_map[column]}
                key={index}
              >
                {item.component}
              </Col>
            );
          }
          return (
            <Col
              style={{ marginTop: 12, marginBottom: 12 }}
              span={form_column_map[column]}
              key={item.field}
            >
              <Form.Item
                label={item.label}
                name={item.field}
                rules={item.rules}
                labelCol={item.labelCol}
                wrapperCol={item.wrapperCol}
              >
                {item.component}
              </Form.Item>
            </Col>
          );
        })}
        {children && (
          <Col
            style={{ marginTop: 12, marginBottom: 12 }}
            span={form_column_map[column]}
            offset={offset()}
          >
            {children}
          </Col>
        )}
      </Row>
    </Form>
  );
};

export default PubForm;

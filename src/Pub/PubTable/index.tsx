import { Button, Table } from "antd";
import type { TablePaginationConfig } from "antd";
import type {
  PublicTableIF,
  PageIF,
  RowIF,
  HeaderIF,
} from "../../common/types";
import PubTitle from "../PubTitle";

/**
 * PubTable - 业务表格组件
 *
 * 基于 antd Table 封装，内置分页、行选择、表头操作按钮等功能，
 * 适用于中后台数据列表展示场景。
 *
 * @example
 * ```tsx
 * const columns = [
 *   { title: '姓名', dataIndex: 'name' },
 *   { title: '年龄', dataIndex: 'age' },
 * ];
 * const data = [{ key: '1', name: '张三', age: 25 }];
 *
 * <PubTable
 *   data={data}
 *   columns={columns}
 *   pageOption={{ isAuto: true }}
 *   header={{ tableTitle: '用户列表' }}
 * />
 * ```
 */
const PubTable: React.FC<PublicTableIF> = ({
  data,
  columns,
  pageOption,
  rowOption,
  tableChange,
  header,
  loading = false,
}) => {
  const {
    isShow = true,
    tableTitle = "查询列表",
    HeaderRender,
  } = header || ({} as HeaderIF);
  const { isAuto = true, current, pageSize, total } = pageOption as PageIF;
  const { rowSelects, setRowSelects, setRowSelectsInfo } =
    rowOption || ({} as RowIF);

  const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: any) => {
    setRowSelects?.(selectedRowKeys);
    setRowSelectsInfo?.(selectedRows);
  };

  const setPagination = (): false | TablePaginationConfig => {
    if (pageOption === false) {
      return false;
    }
    return {
      current: !isAuto ? current : undefined,
      pageSize: !isAuto ? pageSize : undefined,
      total: !isAuto ? total : undefined,
      size: "small",
      pageSizeOptions: ["10", "20", "30"],
      showSizeChanger: true,
    };
  };

  const onChange = (
    pagination: TablePaginationConfig,
    filters: any,
    sorter: any,
    extra: any
  ) => {
    if (
      pageOption !== false &&
      isAuto !== false &&
      typeof tableChange === "function"
    ) {
      tableChange(pagination, filters, sorter, extra);
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        marginTop: 24,
        padding: "12px 22px 32px",
      }}
    >
      {isShow && (
        <div
          style={{
            height: 52,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <PubTitle text={tableTitle} />
          <div
            style={{
              width: "50%",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            {HeaderRender?.map((item, index: number) => (
              <Button
                key={index}
                type={item.type || "default"}
                htmlType={item.htmlType || "button"}
                style={{ marginLeft: 8 }}
                onClick={item.onClick}
              >
                {item.text}
              </Button>
            ))}
          </div>
        </div>
      )}
      <Table
        dataSource={data}
        columns={columns}
        rowSelection={
          rowOption !== undefined
            ? {
                selectedRowKeys: rowSelects,
                onChange: onSelectChange,
                preserveSelectedRowKeys: true,
              }
            : undefined
        }
        pagination={setPagination()}
        onChange={onChange}
        loading={loading}
      />
    </div>
  );
};

export default PubTable;

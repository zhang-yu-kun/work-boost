type itmeForMap = {
  small: { box: any; span: any };
  middle: { box: any; span: any };
  large: { box: any; span: any };
};

type PublicTitleProps = {
  /** 标题文本，为空时组件不渲染 */
  text?: string;
  /** 标题尺寸，默认 "small" */
  size?: "small" | "middle" | "large";
};

/**
 * PubTitle - 区域标题组件
 *
 * 带左侧色块标记的标题组件，支持 small/middle/large 三种尺寸，
 * 用于页面分区标题、表格标题等场景。
 *
 * @example
 * ```tsx
 * <PubTitle text="查询列表" size="small" />
 * <PubTitle text="详情" size="middle" />
 * ```
 */
const PubTitle: React.FC<PublicTitleProps> = ({ text, size }) => {
  const map: itmeForMap = {
    small: {
      box: {
        display: "flex",
        alignItems: "center",
        marginBottom: 10,
        fontSize: 18,
        fontWeight: 700,
      },
      span: {
        width: 5,
        height: 18,
        marginRight: 10,
        background: "#0052d9",
      },
    },
    middle: {
      box: {
        display: "flex",
        alignItems: "center",
        marginBottom: 15,
        fontSize: 22,
        fontWeight: 700,
      },
      span: {
        width: 8,
        height: 22,
        marginRight: 15,
        background: "#0052d9",
      },
    },
    large: {
      box: {
        display: "flex",
        alignItems: "center",
        marginBottom: 32,
        fontSize: 32,
        fontWeight: 700,
      },
      span: {
        width: 8,
        height: 32,
        marginRight: 22,
        background: "#0052d9",
      },
    },
  };
  if (!text) return null;
  return (
    <div style={map[size || "small"].box} data-testid="pub-title">
      <span
        style={map[size || "small"].span}
        data-testid="pub-title-marker"
      ></span>
      {text}
    </div>
  );
};

export default PubTitle;

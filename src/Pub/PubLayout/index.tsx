import { Layout, Menu } from "antd";
import type { PublicLayoutIF } from "../../common/types";

const { Header, Content, Sider } = Layout;

/**
 * PubLayout - 后台管理布局组件
 *
 * 基于 antd Layout 封装的经典后台布局，包含侧边栏菜单、顶部 Header、
 * 标签页和主内容区，适用于中后台管理系统。
 *
 * @example
 * ```tsx
 * const menus = [
 *   { key: '/home', label: '首页', icon: <HomeOutlined /> },
 *   { key: '/user', label: '用户管理', icon: <UserOutlined /> },
 * ];
 *
 * <PubLayout
 *   menus={menus}
 *   navigate={(path) => history.push(path)}
 *   LogoContent={<Logo />}
 *   HeaderContent={<UserInfo />}
 * >
 *   <Outlet />
 * </PubLayout>
 * ```
 */
export default function PubLayout({
  menus = [],
  TabsContent,
  HeaderContent,
  LogoContent,
  children,
  navigate,
}: PublicLayoutIF) {
  return (
    <Layout
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        margin: "0",
      }}
    >
      <Layout>
        {menus?.length > 0 && (
          <Sider
            theme="light"
            width={200}
            style={{
              height: "100%",
              background: "linear-gradient(to bottom,#fff, #F0F0F0,#E7EDF6)",
            }}
          >
            <div style={{ height: 64 }}>{LogoContent}</div>
            <Menu
              mode="inline"
              style={{
                height: "100%",
                background: "linear-gradient(to bottom,#fff, #F0F0F0,#E7EDF6)",
              }}
              items={menus}
              onSelect={({ key }) => navigate(key)}
            />
          </Sider>
        )}

        <Layout style={{ padding: "0 12px 12px" }}>
          <Header
            style={{
              background:
                "radial-gradient(circle at center, #E7EDF629,#FDFDFD,#fff )",
            }}
          >
            {HeaderContent}
          </Header>
          {TabsContent && (
            <div
              style={{
                borderBottom: "1px solid #e8e8e8",
                margin: "8px 0",
                padding: "0 12px",
              }}
            >
              {TabsContent}
            </div>
          )}
          <Content>{children}</Content>
        </Layout>
      </Layout>
    </Layout>
  );
}

"use client";

import { Layout, Menu } from "antd";
import "antd/dist/reset.css";
import { useRouter } from "next/navigation";

const { Header, Sider, Content } = Layout;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Layout style={{ minHeight: "100vh" }}>

          {/* Sidebar */}
          <Sider>
            <div style={{ color: "#fff", padding: 16, fontSize: 18 }}>
              My Dashboard
            </div>

            <Menu
              theme="dark"
              mode="inline"
              onClick={(item) => {
                if (item.key === "1") router.push("/");
                if (item.key === "2") router.push("/users");
              }}
              items={[
                { key: "1", label: "Dashboard" },
                { key: "2", label: "Users" },
              ]}
            />
          </Sider>

          {/* Main Area */}
          <Layout>
            <Header style={{ background: "#fff", paddingLeft: 16 }}>
              Dashboard
            </Header>

            <Content style={{ margin: 16, padding: 24 }}>
              {children}
            </Content>
          </Layout>

        </Layout>
      </body>
    </html>
  );
}
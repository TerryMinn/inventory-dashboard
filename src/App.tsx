import React, { useState } from 'react';
import { Layout, Menu, ConfigProvider, App as AntdApp, Badge } from 'antd';
import {
  RadarChartOutlined,
  AppstoreOutlined,
  ApartmentOutlined,
  HistoryOutlined,
} from '@ant-design/icons';
import DashboardOverview from './components/DashboardOverview';
import ProductTable from './components/ProductTable';
import WarehouseView from './components/WarehouseView';
import ActivityLogPage from './components/ActivityLog';
import './index.css';

const { Header, Content, Sider } = Layout;

const menuItems = [
  { key: 'overview', icon: <RadarChartOutlined />, label: 'Overview' },
  { key: 'products', icon: <AppstoreOutlined />, label: 'Products' },
  { key: 'warehouses', icon: <ApartmentOutlined />, label: 'Warehouses' },
  { key: 'activity', icon: <HistoryOutlined />, label: 'Activity' },
];

const App: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState('overview');

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#00e5c7',
          colorBgBase: '#0b0f17',
          colorBgContainer: '#101520',
          colorBgElevated: '#161d2b',
          fontFamily: "'Space Grotesk', sans-serif",
          borderRadius: 2,
        },
      }}
    >
      <AntdApp>
        <div className="bg-grid bg-noise">
          <Layout style={{ minHeight: '100vh', background: 'transparent' }}>
            <Sider
              breakpoint="lg"
              width={220}
              theme="dark"
              style={{
                borderRight: '1px solid rgba(255,255,255,0.06)',
                overflow: 'auto',
                height: '100vh',
              }}
            >
              <div style={{
                padding: '20px 16px 12px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#00e5c7',
                  letterSpacing: 2,
                  marginBottom: 2,
                }}>
                  INV<span style={{ color: '#ff8c00' }}>.</span>CTL
                </div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  color: '#4e5667',
                  letterSpacing: 2,
                  fontWeight: 300,
                }}>
                  CONTROL SYSTEM v2.0
                </div>
              </div>

              <Menu
                theme="dark"
                mode="inline"
                selectedKeys={[selectedKey]}
                items={menuItems}
                onClick={({ key }) => setSelectedKey(key)}
                style={{ borderRight: 'none', padding: '8px 0' }}
              />

              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '12px 16px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                color: '#2d3445',
              }}>
                <div>STATUS: <span style={{ color: '#00e5c7' }}>&#9679;</span> ONLINE</div>
                <div style={{ marginTop: 2 }}>{new Date().toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</div>
              </div>
            </Sider>

            <Layout>
              <Header style={{
                background: 'rgba(0,0,0,0.2)',
                backdropFilter: 'blur(8px)',
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: 48,
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                position: 'sticky',
                top: 0,
                zIndex: 1,
              }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  color: '#8a92a6',
                }}>
                  &gt; {menuItems.find((item) => item.key === selectedKey)?.label}
                </span>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: '#4e5667',
                }}>
                  <Badge count={9} size="small" offset={[-2, 2]} style={{ backgroundColor: '#ff8c00' }}>
                    <span style={{ display: 'inline-block' }}>ALERTS</span>
                  </Badge>
                  <span style={{ color: '#00e5c7' }}>●</span> LIVE
                </div>
              </Header>

              <Content style={{
                margin: 16,
                minHeight: 'calc(100vh - 64px)',
                position: 'relative',
                zIndex: 1,
              }}>
                {selectedKey === 'overview' && <DashboardOverview />}
                {selectedKey === 'products' && <ProductTable />}
                {selectedKey === 'warehouses' && <WarehouseView />}
                {selectedKey === 'activity' && <ActivityLogPage />}
              </Content>
            </Layout>
          </Layout>
        </div>
      </AntdApp>
    </ConfigProvider>
  );
};

export default App;

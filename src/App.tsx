import React, { useState } from 'react';
import { Layout, Menu, ConfigProvider, App as AntdApp } from 'antd';
import {
  DashboardOutlined,
  AppstoreOutlined,
  ApartmentOutlined,
  HistoryOutlined,
} from '@ant-design/icons';
import DashboardOverview from './components/DashboardOverview';
import ProductTable from './components/ProductTable';
import WarehouseView from './components/WarehouseView';
import ActivityLogPage from './components/ActivityLog';
import './App.css';

const { Header, Content, Sider } = Layout;

const menuItems = [
  { key: 'overview', icon: <DashboardOutlined />, label: 'Overview' },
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
          colorPrimary: '#1677ff',
          borderRadius: 8,
        },
      }}
    >
      <AntdApp>
        <Layout style={{ minHeight: '100vh' }}>
          <Sider
            breakpoint="lg"
            collapsedWidth={80}
            width={240}
            theme="dark"
            style={{ overflow: 'auto', height: '100vh', position: 'fixed', left: 0 }}
          >
            <div style={{
              height: 48,
              margin: 16,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: 1,
            }}>
              📦 Inventory
            </div>
            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[selectedKey]}
              items={menuItems}
              onClick={({ key }) => setSelectedKey(key)}
            />
          </Sider>

          <Layout style={{ marginLeft: 240 }}>
            <Header style={{
              background: '#fff',
              padding: '0 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              position: 'sticky',
              top: 0,
              zIndex: 1,
            }}>
              <span style={{ fontSize: 18, fontWeight: 600 }}>
                {menuItems.find((item) => item.key === selectedKey)?.label}
              </span>
              <span style={{ color: '#999', fontSize: 13 }}>Inventory Dashboard</span>
            </Header>

            <Content style={{ margin: 24, minHeight: 'calc(100vh - 120px)' }}>
              {selectedKey === 'overview' && <DashboardOverview />}
              {selectedKey === 'products' && <ProductTable />}
              {selectedKey === 'warehouses' && <WarehouseView />}
              {selectedKey === 'activity' && <ActivityLogPage />}
            </Content>
          </Layout>
        </Layout>
      </AntdApp>
    </ConfigProvider>
  );
};

export default App;

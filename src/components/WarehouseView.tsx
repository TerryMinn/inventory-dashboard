import React from 'react';
import { Card, Row, Col, Table, Tag, Progress, Statistic, Typography, Space } from 'antd';
import { TeamOutlined, InboxOutlined, ApartmentOutlined, DatabaseOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { warehouses, products } from '../data/dummyData';

const { Title } = Typography;

const WarehouseView: React.FC = () => {
  const totalCapacity = warehouses.reduce((s, w) => s + w.capacity, 0);
  const totalCurrent = warehouses.reduce((s, w) => s + w.currentItems, 0);

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80, render: (id: string) => <Tag color="blue" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{id}</Tag> },
    { title: 'NAME', dataIndex: 'name', key: 'name', render: (n: string) => <span style={{ fontWeight: 600, letterSpacing: 0.5 }}>{n}</span> },
    { title: 'LOCATION', dataIndex: 'location', key: 'location', render: (l: string) => <Space><EnvironmentOutlined style={{ color: '#4e5667' }} /><span style={{ color: '#8a92a6', fontSize: 13 }}>{l}</span></Space> },
    { title: 'MANAGER', dataIndex: 'manager', key: 'manager', render: (m: string) => <Space><TeamOutlined style={{ color: '#00e5c7' }} /><span>{m}</span></Space> },
    {
      title: 'CAPACITY USAGE',
      key: 'capacity',
      render: (_: any, record: any) => {
        const pct = Math.round((record.currentItems / record.capacity) * 100);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Progress percent={pct} size="small" strokeColor={pct > 80 ? '#ff3d5a' : pct > 60 ? '#e5a500' : '#00e5c7'} trailColor="rgba(255,255,255,0.04)" strokeWidth={4} style={{ margin: 0, flex: 1 }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#8a92a6', minWidth: 65, textAlign: 'right' }}>{record.currentItems.toLocaleString()} / {record.capacity.toLocaleString()}</span>
          </div>
        );
      },
    },
  ];

  const statusColors: Record<string, string> = {
    'in-stock': '#00e5c7',
    'low-stock': '#e5a500',
    'out-of-stock': '#ff3d5a',
  };

  return (
    <div>
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <Title level={4} style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: '#00e5c7', margin: 0 }}>WAREHOUSE MATRIX</Title>
        <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, rgba(0,229,199,0.3), transparent)' }}></div>
      </div>

      <Row gutter={[12, 12]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="TOTAL WAREHOUSES" value={warehouses.length} prefix={<ApartmentOutlined />} valueStyle={{ color: '#00e5c7', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="TOTAL CAPACITY" value={totalCapacity.toLocaleString()} prefix={<DatabaseOutlined />} valueStyle={{ color: '#fff', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="ITEMS STORED" value={totalCurrent.toLocaleString()} prefix={<InboxOutlined />} valueStyle={{ color: '#ff8c00', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="OVERALL UTILIZATION" value={Math.round((totalCurrent / totalCapacity) * 100)} suffix="%" valueStyle={{ color: '#00e5c7', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ marginBottom: 16 }} title={<span style={{ letterSpacing: 1.5 }}>WAREHOUSE LIST</span>}>
        <Table dataSource={warehouses} columns={columns} rowKey="id" pagination={false} size="small" />
      </Card>

      <Row gutter={[12, 12]}>
        {warehouses.map(wh => {
          const whProducts = products.filter(p => p.warehouse === wh.name);
          const whValue = whProducts.reduce((s, p) => s + p.totalValue, 0);
          const whUnits = whProducts.reduce((s, p) => s + p.quantity, 0);
          const utilPct = Math.round((wh.currentItems / wh.capacity) * 100);

          return (
            <Col xs={24} md={8} key={wh.id}>
              <Card bordered={false} style={{
                borderTop: `2px solid ${utilPct > 80 ? '#ff3d5a' : '#00e5c7'}`,
                background: 'var(--bg-surface)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ApartmentOutlined style={{ color: '#00e5c7' }} />
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 1.5 }}>{wh.name}</span>
                  </div>
                  <Tag color="blue" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>{wh.id}</Tag>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#4e5667', marginBottom: 16 }}>
                  <EnvironmentOutlined style={{ marginRight: 4 }} />{wh.location}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                  <div style={{ padding: 8, background: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                    <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667', letterSpacing: 1.5 }}>MANAGER</div>
                    <div style={{ fontSize: 13, marginTop: 4 }}>{wh.manager}</div>
                  </div>
                  <div style={{ padding: 8, background: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                    <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667', letterSpacing: 1.5 }}>PRODUCTS</div>
                    <div style={{ fontSize: 13, marginTop: 4, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#00e5c7' }}>{whProducts.length}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>UNITS</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 16 }}>{whUnits.toLocaleString()}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>VALUE</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 16, color: '#ff8c00' }}>${(whValue / 1000).toFixed(1)}K</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>USAGE</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 16, color: utilPct > 80 ? '#ff3d5a' : '#00e5c7' }}>{utilPct}%</div>
                  </div>
                </div>

                <div style={{ padding: '10px 8px', background: 'rgba(0,0,0,0.2)', borderRadius: 2, fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667', letterSpacing: 1 }}>
                  INVENTORY:
                  {whProducts.map((p, i) => (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, paddingBottom: i < whProducts.length - 1 ? 6 : 0 }}>
                      <span style={{ color: '#8a92a6' }}>{p.sku}</span>
                      <span style={{ color: statusColors[p.status] || '#8a92a6', fontWeight: 600 }}>{p.quantity}u</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default WarehouseView;

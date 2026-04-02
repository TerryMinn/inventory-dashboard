import React from 'react';
import { Card, Row, Col, Table, Tag, Statistic, Typography, Progress } from 'antd';
import {
  AppstoreOutlined,
  AlertOutlined,
  DollarCircleOutlined,
  InboxOutlined,
} from '@ant-design/icons';
import { products } from '../data/dummyData';

const { Title } = Typography;

const DashboardOverview: React.FC = () => {
  const totalProducts = products.length;
  const totalUnits = products.reduce((s, p) => s + p.quantity, 0);
  const totalValue = products.reduce((s, p) => s + p.totalValue, 0);
  const lowStockCount = products.filter(p => p.status === 'low-stock').length;
  const outOfStockCount = products.filter(p => p.status === 'out-of-stock').length;
  const inStockCount = products.filter(p => p.status === 'in-stock').length;

  const categoryStats = Array.from(new Map(
    products.map(p => {
      const cat = products.filter(x => x.category === p.category);
      return [
        p.category,
        { cat: p.category, count: cat.length, value: cat.reduce((s, x) => s + x.totalValue, 0), units: cat.reduce((s, x) => s + x.quantity, 0) }
      ];
    })).values()
  );

  const alertProducts = products.filter(p => p.status === 'low-stock' || p.status === 'out-of-stock');

  const alertColumns = [
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      render: (sku: string) => <Tag color="blue" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{sku}</Tag>,
    },
    { title: 'Product', dataIndex: 'name', key: 'name' },
    {
      title: 'Qty',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (q: number) => <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, color: q === 0 ? '#ff3d5a' : '#e5a500' }}>{q}</span>,
    },
    {
      title: 'Min',
      dataIndex: 'minQuantity',
      key: 'minQuantity',
      render: (m: number) => <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>{m}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => <Tag color={s === 'out-of-stock' ? '#ff3d5a' : '#e5a500'} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>{s === 'out-of-stock' ? 'OUT OF STOCK' : 'LOW'}</Tag>,
    },
    { title: 'Warehouse', dataIndex: 'warehouse', key: 'warehouse', render: (w: string) => w.split(' ')[1] },
  ];

  return (
    <div>
      {/* Section Header */}
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <Title level={4} style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: '#00e5c7', margin: 0 }}>SYSTEM DASHBOARD</Title>
        <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, rgba(0,229,199,0.3), transparent)' }}></div>
      </div>

      {/* KPI Row */}
      <Row gutter={[12, 12]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic
              title="TOTAL PRODUCTS"
              value={totalProducts}
              prefix={<AppstoreOutlined />}
              valueStyle={{ color: '#00e5c7', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic
              title="UNITS IN STOCK"
              value={totalUnits}
              prefix={<InboxOutlined />}
              valueStyle={{ color: '#fff', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic
              title="INVENTORY VALUE"
              value={totalValue}
              precision={2}
              prefix={<DollarCircleOutlined />}
              valueStyle={{ color: '#ff8c00', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false} style={{ borderLeft: '2px solid #ff3d5a' }}>
            <Statistic
              title="ALERTS"
              value={lowStockCount + outOfStockCount}
              prefix={<AlertOutlined />}
              valueStyle={{ color: '#ff3d5a', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}
            />
            <div style={{ marginTop: 6, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>
              {inStockCount} OK · {lowStockCount} ⚠ · {outOfStockCount} ✖
            </div>
          </Card>
        </Col>
      </Row>

      {/* Category Breakdown + Status */}
      <Row gutter={[12, 12]} style={{ marginBottom: 20 }}>
        <Col xs={24} lg={14}>
          <Card bordered={false} title={<span style={{ letterSpacing: 1.5 }}>CATEGORY BREAKDOWN</span>}>
            {categoryStats.map((c: any) => {
              const pct = Math.round((c.units / totalUnits) * 100);
              return (
                <div key={c.cat} style={{ marginBottom: 16, padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: 2, borderLeft: '3px solid #00e5c7' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, fontSize: 14 }}>{c.cat}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8a92a6' }}>
                      {c.units} units · <span style={{ color: '#ff8c00' }}>${c.value.toLocaleString()}</span>
                    </span>
                  </div>
                  <Progress percent={pct} showInfo={false} strokeColor="#00e5c7" strokeWidth={4} trailColor="rgba(255,255,255,0.04)" />
                  <div style={{ marginTop: 2, fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>{c.count} SKUs</div>
                </div>
              );
            })}
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card bordered={false} title={<span style={{ letterSpacing: 1.5 }}>STOCK DISTRIBUTION</span>} style={{ marginBottom: 12 }}>
            <Row gutter={[12, 12]} style={{ textAlign: 'center' }}>
              <Col span={8}>
                <div style={{ padding: '16px 0' }}>
                  <div style={{ fontSize: 32, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#00e5c7' }}>{inStockCount}</div>
                  <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667', marginTop: 4, letterSpacing: 1.5 }}>IN STOCK</div>
                  <Progress percent={Math.round((inStockCount / totalProducts) * 100)} type="circle" size={60} strokeColor="#00e5c7" trailColor="rgba(255,255,255,0.04)" strokeWidth={3} format={() => null} style={{ marginTop: 8 }} />
                </div>
              </Col>
              <Col span={8}>
                <div style={{ padding: '16px 0' }}>
                  <div style={{ fontSize: 32, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#e5a500' }}>{lowStockCount}</div>
                  <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667', marginTop: 4, letterSpacing: 1.5 }}>LOW</div>
                  <Progress percent={Math.round((lowStockCount / totalProducts) * 100)} type="circle" size={60} strokeColor="#e5a500" trailColor="rgba(255,255,255,0.04)" strokeWidth={3} format={() => null} style={{ marginTop: 8 }} />
                </div>
              </Col>
              <Col span={8}>
                <div style={{ padding: '16px 0' }}>
                  <div style={{ fontSize: 32, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#ff3d5a' }}>{outOfStockCount}</div>
                  <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: '#4e5667', marginTop: 4, letterSpacing: 1.5 }}>OUT</div>
                  <Progress percent={Math.round((outOfStockCount / totalProducts) * 100)} type="circle" size={60} strokeColor="#ff3d5a" trailColor="rgba(255,255,255,0.04)" strokeWidth={3} format={() => null} style={{ marginTop: 8 }} />
                </div>
              </Col>
            </Row>
          </Card>

          {/* Top Value Items */}
          <Card bordered={false} title={<span style={{ letterSpacing: 1.5 }}>TOP VALUE ITEMS</span>}>
            {products
              .sort((a, b) => b.totalValue - a.totalValue)
              .slice(0, 5)
              .map((p, i) => (
                <div key={p.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 8px',
                  borderBottom: i === 4 ? 'none' : '1px solid rgba(255,255,255,0.04)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      color: '#2d3445',
                      width: 16,
                      fontWeight: 600,
                    }}># {i + 1}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#ff8c00', fontSize: 13, fontWeight: 600 }}>${p.totalValue.toLocaleString()}</span>
                </div>
              ))}
          </Card>
        </Col>
      </Row>

      {/* Stock Alerts */}
      <Card bordered={false} title={<span style={{ letterSpacing: 1.5, color: '#ff8c00' }}>⚠ STOCK ALERTS</span>}>
        <Table
          dataSource={alertProducts}
          columns={alertColumns}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>
    </div>
  );
};

export default DashboardOverview;

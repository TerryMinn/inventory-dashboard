import React from 'react';
import { Card, Row, Col, Table, Tag, Statistic, Typography, Progress } from 'antd';
import { AppstoreOutlined, AlertOutlined, DollarOutlined } from '@ant-design/icons';
import { products } from '../data/dummyData';

const { Title } = Typography;

const DashboardOverview: React.FC = () => {
  const totalProducts = products.length;
  const totalUnits = products.reduce((s, p) => s + p.quantity, 0);
  const totalValue = products.reduce((s, p) => s + p.totalValue, 0);
  const lowStockCount = products.filter((p) => p.status === 'low-stock').length;
  const outOfStockCount = products.filter((p) => p.status === 'out-of-stock').length;

  const categoryStats = Array.from(
    new Map(
      products.map((p) => {
        const cat = products.filter((x) => x.category === p.category);
        return [
          p.category,
          {
            cat: p.category,
            count: cat.length,
            value: cat.reduce((s, x) => s + x.totalValue, 0),
            units: cat.reduce((s, x) => s + x.quantity, 0),
          },
        ];
      })
    ).values()
  );

  const alertProducts = products.filter(
    (p) => p.status === 'low-stock' || p.status === 'out-of-stock'
  );

  const alertColumns = [
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      render: (sku: string) => <Tag color="blue">{sku}</Tag>,
    },
    { title: 'Product', dataIndex: 'name', key: 'name', ellipsis: true },
    {
      title: 'Qty / Min',
      key: 'qtyMin',
      render: (_: any, record: any) => (
        <span>
          {record.quantity} / {record.minQuantity}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => {
        const map: Record<string, { color: string; text: string }> = {
          'low-stock': { color: 'warning', text: 'Low Stock' },
          'out-of-stock': { color: 'error', text: 'Out of Stock' },
        };
        return <Tag color={map[s]?.color}>{map[s]?.text}</Tag>;
      },
    },
    { title: 'Warehouse', dataIndex: 'warehouse', key: 'warehouse' },
  ];

  return (
    <div>
      <Title level={4} style={{ marginBottom: 16 }}>Overview</Title>

      {/* KPI Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Products"
              value={totalProducts}
              prefix={<AppstoreOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Total Units"
              value={totalUnits}
              valueStyle={{ color: '#52c41a' }}
              suffix={
                <span style={{ fontSize: 14, color: '#999', marginLeft: 4 }}>
                  units
                </span>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Inventory Value"
              value={totalValue}
              precision={2}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Alerts"
              value={lowStockCount + outOfStockCount}
              prefix={<AlertOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              {lowStockCount} low · {outOfStockCount} out of stock
            </div>
          </Card>
        </Col>
      </Row>

      {/* Category Breakdown + Stock Status */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="Category Breakdown">
            {categoryStats.map((c: any) => {
              const pct = Math.round((c.units / totalUnits) * 100);
              return (
                <div key={c.cat} style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>{c.cat}</span>
                    <span style={{ color: '#999' }}>
                      {c.units} units · ${c.value.toLocaleString()}
                    </span>
                  </div>
                  <Progress percent={pct} showInfo={false} strokeColor="#1677ff" />
                  <div style={{ fontSize: 12, color: '#bbb' }}>
                    {c.count} products
                  </div>
                </div>
              );
            })}
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Stock Status" style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: 24,
              }}
            >
              <Progress
                type="circle"
                percent={Math.round(
                  (products.filter((p) => p.status === 'in-stock').length /
                    totalProducts) *
                    100
                )}
                strokeColor="#52c41a"
                size={120}
                format={(val) => `${val}%`}
              />
            </div>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
              <Tag color="success">
                In Stock ({products.filter((p) => p.status === 'in-stock').length})
              </Tag>
              <Tag color="warning">
                Low ({lowStockCount})
              </Tag>
              <Tag color="error">
                Out ({outOfStockCount})
              </Tag>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Stock Alerts Table */}
      <Card title="Stock Alerts" style={{ marginBottom: 24 }}>
        <Table
          dataSource={alertProducts}
          columns={alertColumns}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default DashboardOverview;

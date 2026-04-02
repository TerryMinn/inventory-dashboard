import React from 'react';
import { Card, Select, Space, Statistic, Row, Col, Typography, Table } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, SwapOutlined, EditOutlined } from '@ant-design/icons';
import { activityLogs as initialLogs } from '../data/dummyData';
import type { ActivityLog } from '../data/dummyData';

const { Title } = Typography;
const { Option } = Select;

const ActivityLogPage: React.FC = () => {
  const [data] = React.useState<ActivityLog[]>(initialLogs);
  const [typeFilter, setTypeFilter] = React.useState<string>('');

  const restockCount = data.filter((l) => l.type === 'restock').length;
  const saleCount = data.filter((l) => l.type === 'sale').length;
  const transferCount = data.filter((l) => l.type === 'transfer').length;
  const adjustmentCount = data.filter((l) => l.type === 'adjustment').length;

  const typeConfig: Record<string, { color: string; bg: string; icon: React.ReactNode; label: string }> = {
    restock: { color: '#00e676', bg: 'rgba(0,230,118,0.08)', icon: <ArrowUpOutlined />, label: '▲ RESTOCK' },
    sale: { color: '#00b0ff', bg: 'rgba(0,176,255,0.08)', icon: <ArrowDownOutlined />, label: '▼ SALE' },
    transfer: { color: '#ff8c00', bg: 'rgba(255,140,0,0.08)', icon: <SwapOutlined />, label: '⇆ TRANSFER' },
    adjustment: { color: '#7c4dff', bg: 'rgba(124,77,255,0.08)', icon: <EditOutlined />, label: '⚒ ADJUST' },
  };

  const columns = [
    {
      title: 'TYPE',
      dataIndex: 'type',
      key: 'type',
      width: 140,
      render: (t: string) => {
        const cfg = typeConfig[t];
        return (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
            letterSpacing: 0.8, color: cfg.color,
            background: cfg.bg, padding: '3px 8px', borderRadius: 2,
          }}>
            {cfg.icon} {cfg.label}
          </span>
        );
      },
    },
    {
      title: 'PRODUCT',
      dataIndex: 'productName',
      key: 'productName',
      ellipsis: true,
    },
    {
      title: 'QTY',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (q: number) => (
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 14,
          color: q > 0 ? '#00e5c7' : '#ff3d5a',
        }}>
          {q > 0 ? '+' : ''}{q}
        </span>
      ),
    },
    {
      title: 'WAREHOUSE',
      dataIndex: 'warehouse',
      key: 'warehouse',
      width: 130,
      render: (w: string) => <span style={{ color: '#8a92a6', fontSize: 13 }}>{w}</span>,
    },
    {
      title: 'USER',
      dataIndex: 'user',
      key: 'user',
      width: 140,
    },
    {
      title: 'TIMESTAMP',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 170,
      render: (ts: string) => <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#4e5667' }}>{ts}</span>,
    },
  ];

  const filteredData = data.filter((l) => !typeFilter || l.type === typeFilter);

  return (
    <div>
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <Title level={4} style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: '#00e5c7', margin: 0 }}>ACTIVITY FEED</Title>
        <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, rgba(0,229,199,0.3), transparent)' }}></div>
      </div>

      <Row gutter={[12, 12]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="RESTOCKS" value={restockCount} prefix={
              <span style={{ background: 'rgba(0,230,118,0.1)', borderRadius: 4, padding: '4px 8px' }}>
                <ArrowUpOutlined style={{ color: '#00e676' }} />
              </span>
            } valueStyle={{ color: '#00e676', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="SALES" value={saleCount} prefix={
              <span style={{ background: 'rgba(0,176,255,0.1)', borderRadius: 4, padding: '4px 8px' }}>
                <ArrowDownOutlined style={{ color: '#00b0ff' }} />
              </span>
            } valueStyle={{ color: '#00b0ff', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="TRANSFERS" value={transferCount} prefix={
              <span style={{ background: 'rgba(255,140,0,0.1)', borderRadius: 4, padding: '4px 8px' }}>
                <SwapOutlined style={{ color: '#ff8c00' }} />
              </span>
            } valueStyle={{ color: '#ff8c00', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" bordered={false}>
            <Statistic title="ADJUSTMENTS" value={adjustmentCount} prefix={
              <span style={{ background: 'rgba(124,77,255,0.1)', borderRadius: 4, padding: '4px 8px' }}>
                <EditOutlined style={{ color: '#7c4dff' }} />
              </span>
            } valueStyle={{ color: '#7c4dff', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }} />
          </Card>
        </Col>
      </Row>

      <Card bordered={false}>
        <Space style={{ marginBottom: 16 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#4e5667', letterSpacing: 1.5, marginRight: 4 }}>FILTER:</span>
          <Select
            placeholder="All Types"
            style={{ width: 180 }}
            value={typeFilter}
            onChange={setTypeFilter}
            allowClear
          >
            <Option value="restock">▲ Restock</Option>
            <Option value="sale">▼ Sale</Option>
            <Option value="transfer">⇆ Transfer</Option>
            <Option value="adjustment">⚒ Adjustment</Option>
          </Select>
        </Space>
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showTotal: (total) => `${total} records`, size: 'small' }}
          size="small"
        />
      </Card>
    </div>
  );
};

export default ActivityLogPage;

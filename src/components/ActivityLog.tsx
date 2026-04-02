import React from 'react';
import { Card, Table, Tag, Select, Space, Statistic, Row, Col, Typography } from 'antd';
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

  const typeIcon: Record<string, React.ReactNode> = {
    restock: <ArrowUpOutlined style={{ color: '#52c41a' }} />,
    sale: <ArrowDownOutlined style={{ color: '#1677ff' }} />,
    transfer: <SwapOutlined style={{ color: '#fa8c16' }} />,
    adjustment: <EditOutlined style={{ color: '#722ed1' }} />,
  };

  const columns = [
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 130,
      render: (t: string) => (
        <Space>
          {typeIcon[t]}
          <Tag color={t === 'restock' ? 'green' : t === 'sale' ? 'blue' : t === 'transfer' ? 'orange' : 'purple'}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </Tag>
        </Space>
      ),
    },
    { title: 'Product', dataIndex: 'productName', key: 'productName', ellipsis: true },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 120,
      render: (q: number) => (
        <span style={{ fontWeight: 600, color: q > 0 ? '#52c41a' : '#ff4d4f' }}>
          {q > 0 ? '+' : ''}{q}
        </span>
      ),
    },
    {
      title: 'Warehouse',
      dataIndex: 'warehouse',
      key: 'warehouse',
      width: 140,
    },
    { title: 'User', dataIndex: 'user', key: 'user', width: 140 },
    { title: 'Timestamp', dataIndex: 'timestamp', key: 'timestamp', width: 160 },
  ];

  const filteredData = data.filter((l) => !typeFilter || l.type === typeFilter);

  return (
    <div>
      <Title level={4} style={{ marginBottom: 16 }}>Activity Log</Title>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Restocks"
              value={restockCount}
              prefix={<ArrowUpOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Sales"
              value={saleCount}
              prefix={<ArrowDownOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Transfers"
              value={transferCount}
              prefix={<SwapOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="Adjustments"
              value={adjustmentCount}
              prefix={<EditOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filter */}
      <Card style={{ marginBottom: 16 }}>
        <Space style={{ marginBottom: 16 }}>
          <Select
            placeholder="Filter by type"
            style={{ width: 180 }}
            value={typeFilter}
            onChange={setTypeFilter}
            allowClear
          >
            <Option value="restock">Restock</Option>
            <Option value="sale">Sale</Option>
            <Option value="transfer">Transfer</Option>
            <Option value="adjustment">Adjustment</Option>
          </Select>
        </Space>
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showTotal: (total: number) => `${total} records` }}
        />
      </Card>
    </div>
  );
};

export default ActivityLogPage;

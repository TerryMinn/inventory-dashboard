import React from 'react';
import { Card, Row, Col, Table, Tag, Progress, Statistic, Descriptions, Typography, Space } from 'antd';
import { TeamOutlined, InboxOutlined, ApartmentOutlined, DatabaseOutlined } from '@ant-design/icons';
import { warehouses, products } from '../data/dummyData';

const { Title } = Typography;

const WarehouseView: React.FC = () => {
  const totalCapacity = warehouses.reduce((s, w) => s + w.capacity, 0);
  const totalCurrent = warehouses.reduce((s, w) => s + w.currentItems, 0);

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80, render: (id: string) => <Tag color="blue">{id}</Tag> },
    { title: 'Name', dataIndex: 'name', key: 'name', render: (n: string) => <span style={{ fontWeight: 600 }}>{n}</span> },
    { title: 'Location', dataIndex: 'location', key: 'location' },
    { title: 'Manager', dataIndex: 'manager', key: 'manager', render: (m: string) => <Space><TeamOutlined />{m}</Space> },
    {
      title: 'Capacity',
      key: 'capacity',
      render: (_: any, record: any) => (
        <div>
          <Progress
            percent={Math.round((record.currentItems / record.capacity) * 100)}
            strokeColor={record.currentItems / record.capacity > 0.8 ? '#ff4d4f' : '#1677ff'}
            size="small"
            showInfo={false}
          />
          <span style={{ fontSize: 12, color: '#999' }}>{record.currentItems.toLocaleString()} / {record.capacity.toLocaleString()}</span>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Title level={4} style={{ marginBottom: 16 }}>Warehouses</Title>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic title="Total Warehouses" value={warehouses.length} prefix={<ApartmentOutlined />} valueStyle={{ color: '#1677ff' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic title="Total Capacity" value={totalCapacity} prefix={<DatabaseOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic title="Items Stored" value={totalCurrent} prefix={<InboxOutlined />} valueStyle={{ color: '#fa8c16' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic title="Overall Utilization" value={Math.round((totalCurrent / totalCapacity) * 100)} suffix="%" valueStyle={{ color: '#13c2c2' }} />
          </Card>
        </Col>
      </Row>

      {/* Warehouse List */}
      <Card title="Warehouse List" style={{ marginBottom: 24 }}>
        <Table dataSource={warehouses} columns={columns} rowKey="id" pagination={false} />
      </Card>

      {/* Warehouse Detail Cards */}
      <Row gutter={[16, 16]}>
        {warehouses.map((wh) => {
          const whProducts = products.filter((p) => p.warehouse === wh.name);
          const whValue = whProducts.reduce((s, p) => s + p.totalValue, 0);
          const whUnits = whProducts.reduce((s, p) => s + p.quantity, 0);
          const utilPct = Math.round((wh.currentItems / wh.capacity) * 100);

          return (
            <Col xs={24} md={8} key={wh.id}>
              <Card
                title={
                  <Space>
                    <ApartmentOutlined />
                    {wh.name}
                  </Space>
                }
                extra={<Tag color="blue">{wh.location}</Tag>}
                style={{ marginBottom: 16 }}
              >
                <Descriptions column={1} size="small" style={{ marginBottom: 16 }}>
                  <Descriptions.Item label="Manager">{wh.manager}</Descriptions.Item>
                  <Descriptions.Item label="Products">{whProducts.length}</Descriptions.Item>
                  <Descriptions.Item label="Units">{whUnits.toLocaleString()}</Descriptions.Item>
                  <Descriptions.Item label="Value" contentStyle={{ fontWeight: 600, color: '#fa8c16' }}>
                    ${whValue.toLocaleString()}
                  </Descriptions.Item>
                </Descriptions>

                <div style={{ marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                    <span>Capacity Used</span>
                    <span>{utilPct}%</span>
                  </div>
                  <Progress percent={utilPct} size="small" strokeColor={utilPct > 80 ? '#ff4d4f' : '#1677ff'} />
                </div>

                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 13, color: '#999', marginBottom: 8 }}>Products in this warehouse:</div>
                  <Space wrap>
                    {whProducts.map((p) => (
                      <Tag key={p.id} color={p.status === 'out-of-stock' ? 'error' : p.status === 'low-stock' ? 'warning' : 'default'}>
                        {p.name} ({p.quantity})
                      </Tag>
                    ))}
                  </Space>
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

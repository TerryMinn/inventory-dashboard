import React, { useState } from 'react';
import { Card, Table, Input, Select, Tag, Space, Modal, Form, Button, message, Popconfirm, InputNumber, Typography } from 'antd';
import { SearchOutlined, EditOutlined, DeleteOutlined, PlusOutlined, EyeOutlined, ExclamationCircleOutlined, BarcodeOutlined } from '@ant-design/icons';
import { products as initialProducts } from '../data/dummyData';
import type { Product } from '../data/dummyData';

const { Title } = Typography;
const { Option } = Select;

const ProductTable: React.FC = () => {
  const [data, setData] = useState<Product[]>(initialProducts);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [warehouseFilter, setWarehouseFilter] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();

  const categories = Array.from(new Set(data.map(p => p.category)));
  const warehouses = Array.from(new Set(data.map(p => p.warehouse)));

  const columns = [
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      width: 100,
      render: (sku: string) => <Tag color="blue" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 0.5 }}>{sku}</Tag>,
    },
    { title: 'Product', dataIndex: 'name', key: 'name', ellipsis: true },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (c: string) => <Tag style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#8a92a6' }}>{c}</Tag>,
    },
    { title: 'Supplier', dataIndex: 'supplier', key: 'supplier', ellipsis: true, width: 140 },
    {
      title: 'QTY',
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: (a: Product, b: Product) => a.quantity - b.quantity,
      width: 80,
      render: (q: number) => <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: q === 0 ? '#ff3d5a' : q < 50 ? '#e5a500' : '#00e5c7' }}>{q}</span>,
    },
    {
      title: 'MIN',
      dataIndex: 'minQuantity',
      key: 'minQuantity',
      width: 70,
      render: (m: number) => <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>{m}</span>,
    },
    {
      title: 'PRICE',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      width: 100,
      render: (p: number) => <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#8a92a6' }}>${p.toFixed(2)}</span>,
    },
    {
      title: 'VALUE',
      dataIndex: 'totalValue',
      key: 'totalValue',
      width: 120,
      sorter: (a: Product, b: Product) => a.totalValue - b.totalValue,
      render: (v: number) => <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, color: '#ff8c00' }}>${v.toLocaleString()}</span>,
    },
    {
      title: 'LOC',
      dataIndex: 'location',
      key: 'location',
      width: 90,
      render: (l: string) => <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#4e5667' }}>{l}</span>,
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      width: 110,
      render: (s: string) => {
        const map: Record<string, { bg: string, text: string, label: string }> = {
          'in-stock': { bg: 'rgba(0,229,199,0.1)', text: '#00e5c7', label: '● IN STOCK' },
          'low-stock': { bg: 'rgba(229,165,0,0.1)', text: '#e5a500', label: '⚠ LOW' },
          'out-of-stock': { bg: 'rgba(255,61,90,0.1)', text: '#ff3d5a', label: '✖ OUT' },
        };
        const m = map[s];
        return <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 1, color: m.text, background: m.bg, padding: '2px 8px', borderRadius: 2 }}>{m.label}</span>;
      },
    },
    {
      title: 'UPDATED',
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
      width: 100,
      render: (d: string) => <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#4e5667' }}>{d}</span>,
    },
    {
      title: 'ACTIONS',
      key: 'actions',
      width: 100,
      render: (_: any, record: Product) => (
        <Space size={2}>
          <Button type="text" icon={<EyeOutlined />} size="small" onClick={() => { setViewingProduct(record); setDetailOpen(true); }} style={{ color: '#8a92a6' }} />
          <Button type="text" icon={<EditOutlined />} size="small" onClick={() => { setEditingProduct(record); form.setFieldsValue(record); setModalOpen(true); }} style={{ color: '#00e5c7' }} />
          <Popconfirm
            title="Delete Product"
            description="Remove this product from inventory?"
            icon={<ExclamationCircleOutlined style={{ color: '#ff3d5a' }} />}
            onConfirm={() => { setData(data.filter(p => p.id !== record.id)); message.success('Deleted'); }}
          >
            <Button type="text" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const filteredData = data.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchText.toLowerCase()) || p.sku.toLowerCase().includes(searchText.toLowerCase());
    const matchCat = !categoryFilter || p.category === categoryFilter;
    const matchStatus = !statusFilter || p.status === statusFilter;
    const matchWh = !warehouseFilter || p.warehouse === warehouseFilter;
    return matchSearch && matchCat && matchStatus && matchWh;
  });

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingProduct) {
        setData(data.map(p => p.id === editingProduct.id ? { ...p, ...values, totalValue: (values.quantity || 0) * (values.unitPrice || 0) } : p));
        message.success('Updated');
      } else {
        setData([...data, { ...values, id: Date.now(), totalValue: (values.quantity || 0) * (values.unitPrice || 0), status: values.quantity > values.minQuantity ? 'in-stock' : values.quantity > 0 ? 'low-stock' : 'out-of-stock' } as Product]);
        message.success('Added');
      }
      setModalOpen(false);
      setEditingProduct(null);
      form.resetFields();
    } catch { }
  };

  return (
    <div>
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <Title level={4} style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: '#00e5c7', margin: 0 }}>PRODUCT REGISTRY</Title>
        <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, rgba(0,229,199,0.3), transparent)' }}></div>
      </div>

      <Card bordered={false} style={{ marginBottom: 16 }}>
        <Space wrap style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search name / SKU..."
            prefix={<SearchOutlined />}
            style={{ width: 240 }}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            allowClear
          />
          <Select placeholder="All Categories" style={{ width: 160 }} value={categoryFilter} onChange={setCategoryFilter} allowClear>
            {categories.map(c => <Option key={c} value={c}>{c}</Option>)}
          </Select>
          <Select placeholder="All Statuses" style={{ width: 150 }} value={statusFilter} onChange={setStatusFilter} allowClear>
            <Option value="in-stock">● In Stock</Option>
            <Option value="low-stock">⚠ Low</Option>
            <Option value="out-of-stock">✖ Out of Stock</Option>
          </Select>
          <Select placeholder="All Warehouses" style={{ width: 170 }} value={warehouseFilter} onChange={setWarehouseFilter} allowClear>
            {warehouses.map(w => <Option key={w} value={w}>{w}</Option>)}
          </Select>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingProduct(null); form.resetFields(); setModalOpen(true); }}>
            ADD
          </Button>
        </Space>
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true, showTotal: total => `${total} records`, size: 'small' }}
          size="small"
          scroll={{ x: 1300 }}
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingProduct ? 'EDIT PRODUCT' : 'ADD PRODUCT'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => { setModalOpen(false); setEditingProduct(null); form.resetFields(); }}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="sku" label="SKU" rules={[{ required: true }]}>
            <Input prefix={<BarcodeOutlined />} placeholder="SKU-001" />
          </Form.Item>
          <Form.Item name="name" label="Product Name" rules={[{ required: true }]}>
            <Input placeholder="Product name" />
          </Form.Item>
          <Space style={{ width: '100%' }} size={8}>
            <Form.Item name="category" label="Category" rules={[{ required: true }]} style={{ flex: 1 }}>
              <Select placeholder="Category">{categories.map(c => <Option key={c} value={c}>{c}</Option>)}</Select>
            </Form.Item>
            <Form.Item name="supplier" label="Supplier" rules={[{ required: true }]} style={{ flex: 1 }}>
              <Input placeholder="Supplier" />
            </Form.Item>
          </Space>
          <Space style={{ width: '100%' }} size={8}>
            <Form.Item name="quantity" label="Quantity" rules={[{ required: true }]} style={{ flex: 1 }}>
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
            <Form.Item name="minQuantity" label="Min Qty" rules={[{ required: true }]} style={{ flex: 1 }}>
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
            <Form.Item name="unitPrice" label="Unit Price" rules={[{ required: true }]} style={{ flex: 1 }}>
              <InputNumber style={{ width: '100%' }} min={0} precision={2} />
            </Form.Item>
          </Space>
          <Space style={{ width: '100%' }} size={8}>
            <Form.Item name="warehouse" label="Warehouse" rules={[{ required: true }]} style={{ flex: 1 }}>
              <Select placeholder="Warehouse">{warehouses.map(w => <Option key={w} value={w}>{w}</Option>)}</Select>
            </Form.Item>
            <Form.Item name="location" label="Location" style={{ flex: 1 }}>
              <Input placeholder="e.g. A-12-3" />
            </Form.Item>
          </Space>
        </Form>
      </Modal>

      {/* Detail Modal */}
      <Modal title="PRODUCT DETAILS" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={500}>
        {viewingProduct && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px', fontFamily: "'Space Grotesk', sans-serif" }}>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>SKU</div>
            <div>{viewingProduct.sku}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Product</div>
            <div>{viewingProduct.name}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Category</div>
            <div>{viewingProduct.category}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Supplier</div>
            <div>{viewingProduct.supplier}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Quantity</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: viewingProduct.quantity === 0 ? '#ff3d5a' : '#00e5c7' }}>{viewingProduct.quantity}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Unit Price</div>
            <div>${viewingProduct.unitPrice.toFixed(2)}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Total Value</div>
            <div style={{ color: '#ff8c00', fontWeight: 600 }}>${viewingProduct.totalValue.toLocaleString()}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Warehouse</div>
            <div>{viewingProduct.warehouse}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Location</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", color: '#4e5667' }}>{viewingProduct.location}</div>
            <div style={{ color: '#4e5667', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>Status</div>
            <div><Tag color={viewingProduct.status === 'in-stock' ? '#00e5c7' : viewingProduct.status === 'low-stock' ? '#e5a500' : '#ff3d5a'}>{viewingProduct.status}</Tag></div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProductTable;

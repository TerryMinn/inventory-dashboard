import React, { useState } from 'react';
import { Card, Table, Input, Select, Tag, Space, Modal, Form, Button, message, Popconfirm, InputNumber } from 'antd';
import { SearchOutlined, EditOutlined, DeleteOutlined, PlusOutlined, EyeOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { products as initialProducts } from '../data/dummyData';
import type { Product } from '../data/dummyData';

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

  const categories = Array.from(new Set(data.map((p) => p.category)));
  const warehouses = Array.from(new Set(data.map((p) => p.warehouse)));

  const columns: ColumnsType<Product> = [
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      width: 100,
      render: (sku: string) => <Tag color="blue">{sku}</Tag>,
    },
    {
      title: 'Product',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (c: string) => <Tag>{c}</Tag>,
    },
    { title: 'Supplier', dataIndex: 'supplier', key: 'supplier', ellipsis: true },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: (a, b) => a.quantity - b.quantity,
      width: 100,
      render: (qty: number) => <span style={{ fontWeight: 600 }}>{qty}</span>,
    },
    {
      title: 'Min Qty',
      dataIndex: 'minQuantity',
      key: 'minQuantity',
      width: 90,
    },
    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      width: 110,
      render: (p: number) => `$${p.toFixed(2)}`,
    },
    {
      title: 'Total Value',
      dataIndex: 'totalValue',
      key: 'totalValue',
      width: 130,
      sorter: (a, b) => a.totalValue - b.totalValue,
      render: (v: number) => `$${v.toLocaleString()}`,
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      width: 100,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (s: string) => {
        const map: Record<string, { color: string; text: string }> = {
          'in-stock': { color: 'success', text: 'In Stock' },
          'low-stock': { color: 'warning', text: 'Low Stock' },
          'out-of-stock': { color: 'error', text: 'Out of Stock' },
        };
        return <Tag color={map[s]?.color}>{map[s]?.text}</Tag>;
      },
    },
    {
      title: 'Last Updated',
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
      width: 110,
      sorter: (a, b) => a.lastUpdated.localeCompare(b.lastUpdated),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record: Product) => (
        <Space>
          <Button type="link" icon={<EyeOutlined />} size="small" onClick={() => { setViewingProduct(record); setDetailOpen(true); }} />
          <Button type="link" icon={<EditOutlined />} size="small" onClick={() => { setEditingProduct(record); form.setFieldsValue(record); setModalOpen(true); }} />
          <Popconfirm
            title="Delete Product"
            description="Are you sure you want to delete this product?"
            icon={<ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />}
            onConfirm={() => { setData(data.filter((p) => p.id !== record.id)); message.success('Deleted'); }}
          >
            <Button type="link" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const filteredData = data.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(searchText.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchText.toLowerCase());
    const matchCat = !categoryFilter || p.category === categoryFilter;
    const matchStatus = !statusFilter || p.status === statusFilter;
    const matchWh = !warehouseFilter || p.warehouse === warehouseFilter;
    return matchSearch && matchCat && matchStatus && matchWh;
  });

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingProduct) {
        setData(data.map((p) => (p.id === editingProduct.id ? { ...p, ...values, totalValue: (values.quantity || 0) * (values.unitPrice || 0) } : p)));
        message.success('Updated successfully');
      } else {
        setData([...data, { ...values, id: Date.now(), totalValue: (values.quantity || 0) * (values.unitPrice || 0), status: values.quantity > values.minQuantity ? 'in-stock' : values.quantity > 0 ? 'low-stock' : 'out-of-stock' } as Product]);
        message.success('Added successfully');
      }
      setModalOpen(false);
      setEditingProduct(null);
      form.resetFields();
    } catch (e) {
      // validation failed
    }
  };

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Space wrap style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search by name or SKU"
            prefix={<SearchOutlined />}
            style={{ width: 280 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />
          <Select placeholder="Category" style={{ width: 150 }} value={categoryFilter} onChange={setCategoryFilter} allowClear>
            {categories.map((c) => <Option key={c} value={c}>{c}</Option>)}
          </Select>
          <Select placeholder="Status" style={{ width: 150 }} value={statusFilter} onChange={setStatusFilter} allowClear>
            <Option value="in-stock">In Stock</Option>
            <Option value="low-stock">Low Stock</Option>
            <Option value="out-of-stock">Out of Stock</Option>
          </Select>
          <Select placeholder="Warehouse" style={{ width: 160 }} value={warehouseFilter} onChange={setWarehouseFilter} allowClear>
            {warehouses.map((w) => <Option key={w} value={w}>{w}</Option>)}
          </Select>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingProduct(null); form.resetFields(); setModalOpen(true); }}>
            Add Product
          </Button>
        </Space>
        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `${total} items` }}
          scroll={{ x: 1400 }}
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => { setModalOpen(false); setEditingProduct(null); form.resetFields(); }}
        width={680}
      >
        <Form form={form} layout="vertical">
          <Card type="inner" title="Basic Info" style={{ marginBottom: 16 }}>
            <Input.Group compact>
              <Form.Item name="sku" label="SKU" rules={[{ required: true }]} style={{ width: '30%' }}>
                <Input placeholder="SKU-001" />
              </Form.Item>
              <Form.Item name="name" label="Product Name" rules={[{ required: true }]} style={{ width: '70%', paddingLeft: 8 }}>
                <Input placeholder="Product name" />
              </Form.Item>
            </Input.Group>
            <Input.Group compact>
              <Form.Item name="category" label="Category" rules={[{ required: true }]} style={{ width: '30%' }}>
                <Select placeholder="Category">
                  {categories.map((c) => <Option key={c} value={c}>{c}</Option>)}
                </Select>
              </Form.Item>
              <Form.Item name="supplier" label="Supplier" rules={[{ required: true }]} style={{ width: '70%', paddingLeft: 8 }}>
                <Input placeholder="Supplier name" />
              </Form.Item>
            </Input.Group>
          </Card>
          <Card type="inner" title="Stock & Pricing">
            <Input.Group compact>
              <Form.Item name="quantity" label="Quantity" rules={[{ required: true }]} style={{ width: '25%' }}>
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
              <Form.Item name="minQuantity" label="Min Qty" rules={[{ required: true }]} style={{ width: '25%', paddingLeft: 8 }}>
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
              <Form.Item name="unitPrice" label="Unit Price" rules={[{ required: true }]} style={{ width: '25%', paddingLeft: 8 }}>
                <InputNumber style={{ width: '100%' }} min={0} precision={2} />
              </Form.Item>
              <Form.Item name="warehouse" label="Warehouse" rules={[{ required: true }]} style={{ width: '25%', paddingLeft: 8 }}>
                <Select placeholder="Warehouse">
                  {warehouses.map((w) => <Option key={w} value={w}>{w}</Option>)}
                </Select>
              </Form.Item>
            </Input.Group>
            <Form.Item name="location" label="Location">
              <Input placeholder="e.g. A-12-3" />
            </Form.Item>
          </Card>
        </Form>
      </Modal>

      {/* Detail Modal */}
      <Modal
        title="Product Details"
        open={detailOpen}
        onCancel={() => setDetailOpen(false)}
        footer={null}
        width={520}
      >
        {viewingProduct && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px' }}>
            <div><strong>SKU:</strong> {viewingProduct.sku}</div>
            <div><strong>Product:</strong> {viewingProduct.name}</div>
            <div><strong>Category:</strong> {viewingProduct.category}</div>
            <div><strong>Supplier:</strong> {viewingProduct.supplier}</div>
            <div><strong>Quantity:</strong> {viewingProduct.quantity}</div>
            <div><strong>Min Qty:</strong> {viewingProduct.minQuantity}</div>
            <div><strong>Unit Price:</strong> ${viewingProduct.unitPrice.toFixed(2)}</div>
            <div><strong>Total Value:</strong> ${viewingProduct.totalValue.toLocaleString()}</div>
            <div><strong>Warehouse:</strong> {viewingProduct.warehouse}</div>
            <div><strong>Location:</strong> {viewingProduct.location}</div>
            <div><strong>Last Updated:</strong> {viewingProduct.lastUpdated}</div>
            <div><strong>Status:</strong> <Tag color={viewingProduct.status === 'in-stock' ? 'success' : viewingProduct.status === 'low-stock' ? 'warning' : 'error'}>{viewingProduct.status}</Tag></div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProductTable;

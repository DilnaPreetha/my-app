// "use client";

// import { Table, Input, Button } from "antd";
// import { useState } from "react";

// const initialData = [
//   { key: "1", name: "John Doe", age: 28, email: "john@example.com" },
//   { key: "2", name: "Jane Smith", age: 32, email: "jane@example.com" },
//   { key: "3", name: "Alex Brown", age: 25, email: "alex@example.com" },
// ];

// export default function Users() {
//   const [searchText, setSearchText] = useState("");

//   const filteredData = initialData.filter((item) =>
//     item.name.toLowerCase().includes(searchText.toLowerCase())
//   );

//   const columns = [
//     { title: "Name", dataIndex: "name", key: "name" },
//     { title: "Age", dataIndex: "age", key: "age" },
//     { title: "Email", dataIndex: "email", key: "email" },
//   ];

//   return (
//     <div>
//       <h1>Users</h1>

//       {/* Top Controls */}
//       <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        
//         <Input
//           placeholder="Search user..."
//           value={searchText}
//           onChange={(e) => setSearchText(e.target.value)}
//           style={{ width: 250 }}
//         />

//         <Button type="primary">
//           Add User
//         </Button>

//       </div>

//       {/* Table */}
//       <Table dataSource={filteredData} columns={columns} />
//     </div>
//   );
// }


"use client";

import { Table, Input, Button, Modal, Form } from "antd";
import { useState } from "react";

const initialData = [
  { key: "1", name: "John Doe", age: 28, email: "john@example.com" },
  { key: "2", name: "Jane Smith", age: 32, email: "jane@example.com" },
  { key: "3", name: "Alex Brown", age: 25, email: "alex@example.com" },
];

export default function Users() {
  const [data, setData] = useState(initialData);
  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
   
  const [form] = Form.useForm();

  const handleDelete = (key: string) => {
  const newData = data.filter((item) => item.key !== key);
  setData(newData);
};

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleAddUser = () => {
    form.validateFields().then((values) => {
      const newUser = {
        key: `${data.length + 1}`,
        ...values,
      };

      setData([...data, newUser]);
      form.resetFields();
      closeModal();
    });
  };

  const columns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Age", dataIndex: "age", key: "age" },
  { title: "Email", dataIndex: "email", key: "email" },

  {
    title: "Action",
    key: "action",
    render: (_: any, record: any) => (
      <Button danger onClick={() => handleDelete(record.key)}>
        Delete
      </Button>
    ),
  },
];


  return (
  <div style={{ padding: 20 }}>

      <h1 style={{ marginBottom: 16 }}>Users</h1>

      {/* Controls */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <Input
          placeholder="Search user..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 250 }}
        />

        <Button type="primary" onClick={openModal}>
          Add User
        </Button>
      </div>

      {/* Table */}
    <Table
  dataSource={filteredData}
  columns={columns}
  scroll={{ x: "max-content" }}
  locale={{ emptyText: "No users found" }}
/>

      {/* Modal Form */}
      <Modal
        title="Add User"
        open={isModalOpen}
        onCancel={closeModal}
        onOk={handleAddUser}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Enter name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="age"
            label="Age"
            rules={[{ required: true, message: "Enter age" }]}
          >
            <Input type="number" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: "Enter email" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
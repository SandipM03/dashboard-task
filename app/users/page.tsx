"use client";

import { useState, useMemo, useCallback } from "react";
import Badge from "@/app/components/Badge";
import Modal from "@/app/components/Modal";
import { users as initialUsers } from "@/data/data";
import type { User } from "@/data/data";

export default function UsersPage() {
  const [userList, setUserList] = useState<User[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  // Modal state
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Add user form state
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Client" as User["role"],
  });

  // Edit user form state
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Client" as User["role"],
    status: "Active" as User["status"],
  });

  // Filtered users
  const filteredUsers = useMemo(() => {
    return userList.filter((user) => {
      const matchSearch =
        search === "" ||
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchRole =
        roleFilter === "All Roles" || user.role === roleFilter;

      const matchStatus =
        statusFilter === "All Status" || user.status === statusFilter;

      return matchSearch && matchRole && matchStatus;
    });
  }, [userList, search, roleFilter, statusFilter]);

  // Handlers
  const handleAddUser = useCallback(() => {
    const newUser: User = {
      userId: `USR-${String(userList.length + 1001).padStart(4, "0")}`,
      name: addForm.name,
      email: addForm.email,
      phone: addForm.phone,
      role: addForm.role,
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
    };
    setUserList((prev) => [...prev, newUser]);
    setAddForm({ name: "", email: "", phone: "", role: "Client" });
    setAddModalOpen(false);
  }, [addForm, userList.length]);

  const handleEditClick = useCallback((user: User) => {
    setSelectedUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
    });
    setEditModalOpen(true);
  }, []);

  const handleEditSave = useCallback(() => {
    if (!selectedUser) return;
    setUserList((prev) =>
      prev.map((u) =>
        u.userId === selectedUser.userId
          ? { ...u, ...editForm }
          : u
      )
    );
    setEditModalOpen(false);
    setSelectedUser(null);
  }, [selectedUser, editForm]);

  const handleDeleteClick = useCallback((user: User) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (!selectedUser) return;
    setUserList((prev) => prev.filter((u) => u.userId !== selectedUser.userId));
    setDeleteModalOpen(false);
    setSelectedUser(null);
  }, [selectedUser]);

  return (
    <div id="users-page">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Users Management</h1>
        <p className="page-subtitle">Manage all platform users, roles, and access.</p>
      </div>

      {/* Add User Button */}
      <div style={{ marginBottom: "20px" }}>
        <button
          className="btn btn-primary"
          onClick={() => setAddModalOpen(true)}
          id="add-user-btn"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          Add User
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: "20px", padding: "16px 20px" }}>
        <div className="filter-bar">
          <div className="filter-search">
            <svg className="filter-search-icon" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clipRule="evenodd"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="users-search-input"
            />
          </div>
          <select
            className="filter-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            id="role-filter"
          >
            <option>All Roles</option>
            <option>Client</option>
            <option>Artist</option>
            <option>Admin</option>
          </select>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            id="status-filter"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #E5E7EB" }}>
          <span style={{ fontSize: "14px", fontWeight: 600, color: "#111827" }}>
            All Users ({filteredUsers.length})
          </span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.userId}>
                  <td style={{ fontWeight: 500, color: "#6B7280", fontSize: "13px" }}>
                    {user.userId}
                  </td>
                  <td style={{ fontWeight: 500 }}>{user.name}</td>
                  <td style={{ color: "#6B7280" }}>{user.email}</td>
                  <td style={{ color: "#6B7280" }}>{user.phone}</td>
                  <td>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color:
                          user.role === "Admin"
                            ? "#7C3AED"
                            : user.role === "Artist"
                            ? "#3B82F6"
                            : "#6B7280",
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <Badge status={user.status} />
                  </td>
                  <td style={{ color: "#6B7280", fontSize: "13px" }}>
                    {user.joinDate}
                  </td>
                  <td>
                    <button
                      className="action-btn"
                      onClick={() => handleEditClick(user)}
                      aria-label={`Edit ${user.name}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => handleDeleteClick(user)}
                      aria-label={`Delete ${user.name}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Add User Modal ─── */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add New User"
      >
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            className="form-input"
            type="text"
            placeholder="Full Name"
            value={addForm.name}
            onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            placeholder="Email"
            value={addForm.email}
            onChange={(e) => setAddForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input
            className="form-input"
            type="tel"
            placeholder="Phone"
            value={addForm.phone}
            onChange={(e) => setAddForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Role</label>
          <select
            className="form-select"
            value={addForm.role}
            onChange={(e) =>
              setAddForm((f) => ({ ...f, role: e.target.value as User["role"] }))
            }
          >
            <option value="Client">Client</option>
            <option value="Artist">Artist</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <button
          className="btn btn-primary"
          style={{ width: "100%", marginTop: "8px" }}
          onClick={handleAddUser}
          id="create-user-btn"
        >
          Create User
        </button>
      </Modal>

      {/* ─── Edit User Modal ─── */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedUser(null);
        }}
        title="Edit User"
      >
        <p style={{ fontSize: "13px", color: "#6B7280", marginBottom: "16px", marginTop: "-8px" }}>
          Update the user details for this user.
        </p>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            className="form-input"
            type="text"
            value={editForm.name}
            onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            value={editForm.email}
            onChange={(e) => setEditForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Phone</label>
          <input
            className="form-input"
            type="tel"
            value={editForm.phone}
            onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Role</label>
          <select
            className="form-select"
            value={editForm.role}
            onChange={(e) =>
              setEditForm((f) => ({ ...f, role: e.target.value as User["role"] }))
            }
          >
            <option value="Client">Client</option>
            <option value="Artist">Artist</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={editForm.status}
            onChange={(e) =>
              setEditForm((f) => ({ ...f, status: e.target.value as User["status"] }))
            }
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "12px" }}>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setEditModalOpen(false);
              setSelectedUser(null);
            }}
          >
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleEditSave} id="save-changes-btn">
            Save Changes
          </button>
        </div>
      </Modal>

      {/* ─── Delete User Modal ─── */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedUser(null);
        }}
        title="Are you absolutely sure?"
      >
        <p style={{ fontSize: "14px", color: "#6B7280", marginBottom: "24px", lineHeight: 1.6 }}>
          This action cannot be undone. This will permanently delete the user{" "}
          <strong style={{ color: "#111827" }}>{selectedUser?.name}</strong> and
          remove all of their data from our servers.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setDeleteModalOpen(false);
              setSelectedUser(null);
            }}
          >
            Cancel
          </button>
          <button className="btn btn-primary
" onClick={handleDeleteConfirm} id="confirm-delete-btn">
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}

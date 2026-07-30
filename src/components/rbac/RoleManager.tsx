import React, { useState } from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  ShieldCheck, 
  Users, 
  Plus, 
  Check, 
  X, 
  Trash2, 
  Edit3, 
  UserPlus, 
  Key, 
  Lock
} from 'lucide-react';
import { Role, PermissionResource, PermissionAction, User } from '../../types';

export const RoleManager: React.FC = () => {
  const { roles, users, store, hasPermission } = useCMS();
  const [activeTab, setActiveTab] = useState<'roles' | 'users'>('roles');

  // Custom Role Form State
  const [isCreatingRole, setIsCreatingRole] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleCode, setNewRoleCode] = useState('');
  const [newRoleDesc, setNewRoleDesc] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<Record<string, PermissionAction[]>>({});

  // User Form State
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userRoleCode, setUserRoleCode] = useState('EDITOR');

  const resources: { key: PermissionResource; label: string }[] = [
    { key: 'users', label: 'Users Management' },
    { key: 'roles', label: 'Roles & RBAC' },
    { key: 'orders', label: 'Orders & Invoices' },
    { key: 'products', label: 'Products & Inventory' },
    { key: 'pages', label: 'Dynamic Pages' },
    { key: 'settings', label: 'System Settings' },
    { key: 'media', label: 'Media Library' },
    { key: 'blog', label: 'Blog Posts' },
    { key: 'analytics', label: 'Analytics' },
  ];

  const actions: PermissionAction[] = ['create', 'read', 'update', 'delete', 'manage'];

  const canManageRoles = hasPermission('roles', 'manage');

  const handleTogglePermission = (resource: string, action: PermissionAction) => {
    setSelectedPermissions((prev) => {
      const existing = prev[resource] || [];
      const updated = existing.includes(action)
        ? existing.filter((a) => a !== action)
        : [...existing, action];
      return { ...prev, [resource]: updated };
    });
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName || !newRoleCode) return;

    const formattedPermissions = Object.entries(selectedPermissions).map(([res, acts], idx) => ({
      id: `p-${idx}-${Date.now()}`,
      resource: res as PermissionResource,
      actions: acts as PermissionAction[],
    }));

    store.addRole({
      name: newRoleName,
      code: newRoleCode.toUpperCase().replace(/\s+/g, '_'),
      description: newRoleDesc || 'Custom user role',
      isCustom: true,
      permissions: formattedPermissions,
    });

    setIsCreatingRole(false);
    setNewRoleName('');
    setNewRoleCode('');
    setNewRoleDesc('');
    setSelectedPermissions({});
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail) return;

    const matchedRole = roles.find((r) => r.code === userRoleCode) || roles[0];

    store.addUser({
      name: userName,
      email: userEmail,
      roleId: matchedRole.id,
      roleCode: matchedRole.code,
      emailVerified: true,
      status: 'ACTIVE',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150`,
    });

    setIsAddingUser(false);
    setUserName('');
    setUserEmail('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-indigo-600" />
            <span>Roles & Access Control (RBAC)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Configure granular CRUD permission matrices and manage system administrators and customer roles.
          </p>
        </div>

        {/* Tab Switcher & Buttons */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-200 dark:bg-slate-800 p-1 rounded-xl flex items-center text-xs font-semibold">
            <button
              onClick={() => setActiveTab('roles')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'roles'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Roles Matrix
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeTab === 'users'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              System Users ({users.length})
            </button>
          </div>

          {activeTab === 'roles' && canManageRoles && (
            <button
              onClick={() => setIsCreatingRole(true)}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Create Custom Role</span>
            </button>
          )}

          {activeTab === 'users' && canManageRoles && (
            <button
              onClick={() => setIsAddingUser(true)}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add User</span>
            </button>
          )}
        </div>
      </div>

      {/* Roles Matrix View */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          {/* Custom Role Creator Modal / Card */}
          {isCreatingRole && (
            <form onSubmit={handleCreateRole} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-indigo-500 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-indigo-600" />
                  Define New Granular Role
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCreatingRole(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Role Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Content Strategist"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Role Identifier Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., STRATEGIST"
                    value={newRoleCode}
                    onChange={(e) => setNewRoleCode(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500 uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                  <input
                    type="text"
                    placeholder="Brief scope summary..."
                    value={newRoleDesc}
                    onChange={(e) => setNewRoleDesc(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Permission Checkboxes Grid */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Select Granular Resource Permissions</label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {resources.map((res) => (
                    <div key={res.key} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">{res.label}</div>
                      <div className="flex flex-wrap gap-2">
                        {actions.map((act) => {
                          const isChecked = (selectedPermissions[res.key] || []).includes(act);
                          return (
                            <button
                              type="button"
                              key={act}
                              onClick={() => handleTogglePermission(res.key, act)}
                              className={`text-[10px] font-bold px-2 py-1 rounded-md transition ${
                                isChecked
                                  ? 'bg-indigo-600 text-white shadow-sm'
                                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {act}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingRole(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md"
                >
                  Save Role
                </button>
              </div>
            </form>
          )}

          {/* Roles Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-mono">
                      {role.code}
                    </span>
                    {role.isCustom && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400">
                        Custom Role
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-2">{role.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{role.description}</p>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Granted Resource Scopes ({role.permissions.length}):
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {role.code === 'SUPER_ADMIN' ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                          ALL PERMISSIONS (*.*)
                        </span>
                      ) : (
                        role.permissions.map((p) => (
                          <span
                            key={p.id}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {p.resource} ({p.actions.join(', ')})
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Users assigned: {users.filter((u) => u.roleCode === role.code).length}</span>
                  {role.isCustom && canManageRoles && (
                    <button
                      onClick={() => store.deleteRole(role.id)}
                      className="text-red-500 hover:text-red-600 p-1 rounded"
                      title="Delete Custom Role"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Users View */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          {/* Add User Modal */}
          {isAddingUser && (
            <form onSubmit={handleAddUser} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-indigo-500 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Add System Account</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Sarah Jenkins"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Assign Role</label>
                  <select
                    value={userRoleCode}
                    onChange={(e) => setUserRoleCode(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.code}>
                        {r.name} ({r.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingUser(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white"
                >
                  Add Account
                </button>
              </div>
            </form>
          )}

          {/* Users Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                  <th className="p-4">User Details</th>
                  <th className="p-4">Assigned Role</th>
                  <th className="p-4">Email Status</th>
                  <th className="p-4">Account Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={u.avatar} alt={u.name} className="w-9 h-9 rounded-full object-cover" />
                        <div>
                          <div className="font-bold text-slate-800 dark:text-slate-200">{u.name}</div>
                          <div className="text-[11px] text-slate-500">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                      {u.roleCode}
                    </td>
                    <td className="p-4">
                      {u.emailVerified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                          <Check className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-amber-600">Unverified</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          u.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => store.deleteUser(u.id)}
                        className="p-1 text-slate-400 hover:text-red-600 transition"
                        title="Remove User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

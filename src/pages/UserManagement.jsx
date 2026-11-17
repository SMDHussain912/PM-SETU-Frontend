import { useApi } from '../hooks/useApi'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import Pagination from '../components/common/Pagination'
import { listAdminUsers, listAdminRoles } from '../lib/endpoints'
import { useState } from 'react'
import './AdminDashboard.css'

/**
 * User Management — admin page for viewing and creating authorised accounts.
 * Connects to GET /admin/users and GET /admin/roles.
 */
const UserManagement = () => {
  const { data, meta, loading, error, refetch } = useApi(
    (signal) => listAdminUsers({ page: 1, pageSize: 50 }, { signal }),
  )
  const { data: rolesData } = useApi((signal) => listAdminRoles({ signal }))
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ username: '', full_name: '', email: '', password: '', role_id: '' })

  const users = Array.isArray(data) ? data : []
  const roles = Array.isArray(rolesData) ? rolesData : []

  return (
    <>
      <PageHeader
        title="User Management"
        lead="Create and review authorised PM SETU accounts."
        breadcrumb={[{ label: 'Administration' }, { label: 'User Management' }]}
      />

      <div className="container page-section">
        <div class="admin-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>Accounts</h2>
          <button className="btn btn--primary" type="button" onClick={() => setShowCreate(!showCreate)}>
            {showCreate ? 'Cancel' : 'Create account'}
          </button>
        </div>

        <DataBoundary
          loading={loading}
          error={error}
          isEmpty={users.length === 0}
          onRetry={refetch}
          emptyTitle="No accounts"
          emptyMessage="No authorised PM SETU accounts have been provisioned."
          skeletonRows={4}
        >
          {() => (
            <>
              <table className="admin-table" role="grid" aria-label="User accounts">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Roles</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.full_name || '—'}</td>
                      <td>{user.username}</td>
                      <td>{user.email || '—'}</td>
                      <td>{(user.roles?.map((r) => r.name) || []).join(', ') || '—'}</td>
                      <td>{user.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Pagination meta={meta} onPageChange={() => refetch()} />
            </>
          )}
        </DataBoundary>

        {showCreate && (
          <div style={{ marginTop: '1.5rem' }}>
            <h3>Create a new account</h3>
            <form style={{ display: 'grid', gap: '0.75rem', maxWidth: '400px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span>Full name</span>
                <input
                  className="field__input"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  required
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span>Username</span>
                <input
                  className="field__input"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span>Email</span>
                <input
                  className="field__input"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span>Temporary password</span>
                <input
                  className="field__input"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span>Role</span>
                <select
                  className="field__input"
                  value={form.role_id}
                  onChange={(e) => setForm({ ...form, role_id: e.target.value })}
                >
                  <option value="">Select a role</option>
                  {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </label>
              <button className="btn btn--primary" type="button">Create</button>
            </form>
          </div>
        )}
      </div>
    </>
  )
}

export default UserManagement

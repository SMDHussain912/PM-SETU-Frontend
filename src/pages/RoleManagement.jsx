import { useApi } from '../hooks/useApi'
import { listAdminRoles } from '../lib/endpoints'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import './AdminDashboard.css'

/**
 * Role Management — admin page for viewing roles and their permissions.
 * Connects to GET /admin/roles and GET /admin/permissions.
 */
const RoleManagement = () => {
  const { data, loading, error, refetch } = useApi(
    (signal) => listAdminRoles({ signal }),
  )

  return (
    <>
      <PageHeader
        title="Role Management"
        lead="View roles and the permissions granted to each role."
        breadcrumb={[{ label: 'Administration' }, { label: 'Role Management' }]}
      />

      <div className="container page-section">
        <DataBoundary
          loading={loading}
          error={error}
          isEmpty={!data || data.length === 0}
          onRetry={refetch}
          emptyTitle="No roles"
          emptyMessage="No roles have been defined in the system."
          skeletonRows={4}
        >
          {() => {
            const roles = Array.isArray(data) ? data : []
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {roles.map((role) => (
                  <div key={role.id} style={{ border: '1px solid var(--c-border)', borderRadius: 'var(--radius)', padding: '1rem' }}>
                    <h3 style={{ margin: '0 0 0.5rem' }}>{role.name}</h3>
                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.875rem', color: 'var(--c-muted)' }}>{role.description || '—'}</p>
                    <div style={{ fontSize: '0.8rem' }}>
                      <span style={{ fontWeight: 600 }}>Code:</span> {role.code}
                      <span style={{ marginLeft: '1rem', fontWeight: 600 }}>System role:</span> {role.isSystem ? 'Yes' : 'No'}
                    </div>
                  </div>
                ))}
              </div>
            )
          }}
        </DataBoundary>
      </div>
    </>
  )
}

export default RoleManagement

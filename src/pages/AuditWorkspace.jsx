import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import './AdminDashboard.css'

/**
 * Audit Workspace — audit log review.
 * Connects to GET /admin/audit-logs.
 */
const AuditWorkspace = () => {
  const { data, loading, error, refetch } = useApi(
    (signal) => api.get('/admin/audit-logs', undefined, { signal }),
  )

  const logs = Array.isArray(data) ? data : []

  return (
    <>
      <PageHeader
        title="Audit Workspace"
        lead="Review audit log entries for accountability and compliance."
        breadcrumb={[{ label: 'Administration' }, { label: 'Audit' }]}
      />

      <div className="container page-section">
        <DataBoundary
          loading={loading}
          error={error}
          isEmpty={logs.length === 0}
          onRetry={refetch}
          emptyTitle="No audit records"
          emptyMessage="No audit log entries have been recorded."
          skeletonRows={4}
        >
          {() => (
            <table className="admin-table" role="grid" aria-label="Audit log entries">
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Entity</th>
                  <th>Entity ID</th>
                  <th>User</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l) => (
                  <tr key={l.id}>
                    <td>{l.action || '—'}</td>
                    <td>{l.entity || '—'}</td>
                    <td>{l.entity_id || '—'}</td>
                    <td>{l.userId || '—'}</td>
                    <td>{l.timestamp || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </DataBoundary>
      </div>
    </>
  )
}

export default AuditWorkspace

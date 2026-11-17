import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import './AdminDashboard.css'

/**
 * Approval Workspace — content approval workflow.
 * Connects to GET /admin/approvals.
 */
const ApprovalWorkspace = () => {
  const { data, loading, error, refetch } = useApi(
    (signal) => api.get('/admin/approvals', undefined, { signal }),
  )

  const approvals = Array.isArray(data) ? data : []

  return (
    <>
      <PageHeader
        title="Approval Workspace"
        lead="Review and action content approvals submitted through the portal."
        breadcrumb={[{ label: 'Administration' }, { label: 'Approvals' }]}
      />

      <div className="container page-section">
        <DataBoundary
          loading={loading}
          error={error}
          isEmpty={approvals.length === 0}
          onRetry={refetch}
          emptyTitle="No approvals"
          emptyMessage="No approval workflow items are pending or recorded."
          skeletonRows={4}
        >
          {() => (
            <table className="admin-table" role="grid" aria-label="Approval workflow items">
              <thead>
                <tr>
                  <th>Entity Type</th>
                  <th>Entity ID</th>
                  <th>Status</th>
                  <th>Submitted By</th>
                  <th>Submitted At</th>
                </tr>
              </thead>
              <tbody>
                {approvals.map((a) => (
                  <tr key={a.id}>
                    <td>{a.entity_type || '—'}</td>
                    <td>{a.entity_id || '—'}</td>
                    <td>{a.status || 'PENDING'}</td>
                    <td>{a.submitted_by || '—'}</td>
                    <td>{a.submitted_at || '—'}</td>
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

export default ApprovalWorkspace

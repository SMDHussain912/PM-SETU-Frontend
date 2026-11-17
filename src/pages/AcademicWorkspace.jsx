import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import './AdminDashboard.css'

/**
 * Academic Workspace — academic source intake and review.
 * Connects to GET /admin/academic-records.
 */
const AcademicWorkspace = () => {
  const { data, loading, error, refetch } = useApi(
    (signal) => api.get('/admin/academic-records', undefined, { signal }),
  )

  const records = Array.isArray(data) ? data : []

  return (
    <>
      <PageHeader
        title="Academic Workspace"
        lead="Review academic source intake records submitted through integration adapters."
        breadcrumb={[{ label: 'Administration' }, { label: 'Academic' }]}
      />

      <div className="container page-section">
        <DataBoundary
          loading={loading}
          error={error}
          isEmpty={records.length === 0}
          onRetry={refetch}
          emptyTitle="No academic records"
          emptyMessage="No academic source records have been ingested."
          skeletonRows={4}
        >
          {() => (
            <table className="admin-table" role="grid" aria-label="Academic source records">
              <thead>
                <tr>
                  <th>KPI Code</th>
                  <th>Source System</th>
                  <th>Cluster</th>
                  <th>Event Date</th>
                  <th>Review Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id}>
                    <td>{r.kpi_code || '—'}</td>
                    <td>{r.source_system || '—'}</td>
                    <td>{r.cluster_id || '—'}</td>
                    <td>{r.event_date || '—'}</td>
                    <td>{r.review_status || 'PENDING'}</td>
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

export default AcademicWorkspace

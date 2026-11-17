import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import './AdminDashboard.css'

/**
 * Integration Workspace — integration sources, sync runs and records.
 * Connects to GET /admin/integrations.
 */
const IntegrationWorkspace = () => {
  const { data, loading, error, refetch } = useApi(
    (signal) => api.get('/admin/integrations', undefined, { signal }),
  )

  const sources = Array.isArray(data) ? data : []

  return (
    <>
      <PageHeader
        title="Integration Workspace"
        lead="Manage registered external source systems, sync schedules and run history."
        breadcrumb={[{ label: 'Administration' }, { label: 'Integrations' }]}
      />

      <div className="container page-section">
        <DataBoundary
          loading={loading}
          error={error}
          isEmpty={sources.length === 0}
          onRetry={refetch}
          emptyTitle="No integration sources"
          emptyMessage="No external source systems are registered."
          skeletonRows={4}
        >
          {() => (
            <table className="admin-table" role="grid" aria-label="Integration sources">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>System</th>
                  <th>Transport</th>
                  <th>Enabled</th>
                </tr>
              </thead>
              <tbody>
                {sources.map((s) => (
                  <tr key={s.id}>
                    <td>{s.code || '—'}</td>
                    <td>{s.name || '—'}</td>
                    <td>{s.system || '—'}</td>
                    <td>{s.transport || '—'}</td>
                    <td>{s.enabled ? 'Yes' : 'No'}</td>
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

export default IntegrationWorkspace

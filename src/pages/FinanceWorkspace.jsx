import { useApi } from '../hooks/useApi'
import { api } from '../lib/api'
import PageHeader from '../components/common/PageHeader'
import DataBoundary from '../components/common/DataBoundary'
import './AdminDashboard.css'

/**
 * Finance Workspace — finance ledger and import batch tracking.
 * Connects to GET /dashboard/finance.
 */
const FinanceWorkspace = () => {
  const { data, loading, error, refetch } = useApi(
    (signal) => api.get('/dashboard/finance', undefined, { signal }),
  )

  return (
    <>
      <PageHeader
        title="Finance Workspace"
        lead="View approved outlays, fund releases, expenditure and import batch reconciliation."
        breadcrumb={[{ label: 'Administration' }, { label: 'Finance' }]}
      />

      <div className="container page-section">
        <DataBoundary
          loading={loading}
          error={error}
          onRetry={refetch}
          emptyTitle="No finance data"
          emptyMessage="Finance ledger records are not yet connected to an authorised source."
          skeletonRows={3}
        >
          {() => {
            const fd = data || {}
            return (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div style={{ border: '1px solid var(--c-border)', borderRadius: 'var(--radius)', padding: '1rem' }}>
                  <p style={{ margin: '0 0 0.25rem', fontSize: '0.8rem', color: 'var(--c-muted)' }}>Approved Outlay</p>
                  <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>{fd.total_investment != null ? fd.total_investment : '—'}</p>
                </div>
                <div style={{ border: '1px solid var(--c-border)', borderRadius: 'var(--radius)', padding: '1rem' }}>
                  <p style={{ margin: '0 0 0.25rem', fontSize: '0.8rem', color: 'var(--c-muted)' }}>Funds Released</p>
                  <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>{fd.total_sip_proposed != null ? fd.total_sip_proposed : '—'}</p>
                </div>
                <div style={{ border: '1px solid var(--c-border)', borderRadius: 'var(--radius)', padding: '1rem' }}>
                  <p style={{ margin: '0 0 0.25rem', fontSize: '0.8rem', color: 'var(--c-muted)' }}>Expenditure</p>
                  <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>{fd.total_sip_infrastructure != null ? fd.total_sip_infrastructure : '—'}</p>
                </div>
              </div>
            )
          }}
        </DataBoundary>
      </div>
    </>
  )
}

export default FinanceWorkspace

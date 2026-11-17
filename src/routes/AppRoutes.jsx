import { Navigate, Route, Routes } from 'react-router-dom'
import { lazy } from 'react'

import Layout from '../components/layout/Layout'
import ProtectedRoute from '../components/auth/ProtectedRoute'

const Lazy = (importFn) => lazy(() => importFn().then((mod) => ({ default: mod.default })))

const Login = Lazy(() => import('../pages/Login'))
const Home = Lazy(() => import('../pages/Home'))
const AboutSetu = Lazy(() => import('../pages/AboutSetu'))
const Governance = Lazy(() => import('../pages/Governance'))
const Clusters = Lazy(() => import('../pages/Clusters'))
const IndustryPartners = Lazy(() => import('../pages/IndustryPartners'))
const SPVs = Lazy(() => import('../pages/SPVs'))
const SIPs = Lazy(() => import('../pages/SIPs'))
const Documents = Lazy(() => import('../pages/Documents'))
const Dashboard = Lazy(() => import('../pages/Dashboard'))
const News = Lazy(() => import('../pages/News'))
const Gallery = Lazy(() => import('../pages/Gallery'))
const Contact = Lazy(() => import('../pages/Contact'))
const Search = Lazy(() => import('../pages/Search'))
const Sitemap = Lazy(() => import('../pages/Sitemap'))
const NotFound = Lazy(() => import('../pages/NotFound'))
const ClusterDetail = Lazy(() => import('../pages/clusters/ClusterDetail'))
const AipDetail = Lazy(() => import('../pages/industryPartners/AipDetail'))
const SpvDetail = Lazy(() => import('../pages/spvs/SpvDetail'))
const SipDetail = Lazy(() => import('../pages/sips/SipDetail'))
const NewsDetail = Lazy(() => import('../pages/news/NewsDetail'))
const PolicyPage = Lazy(() => import('../pages/policy/PolicyPage'))

const AdminDashboard = Lazy(() => import('../pages/AdminDashboard'))
const OfficialWorkspace = Lazy(() => import('../pages/OfficialWorkspace'))
const RoleWorkspace = Lazy(() => import('../pages/RoleWorkspace'))
const UserManagement = Lazy(() => import('../pages/UserManagement'))
const RoleManagement = Lazy(() => import('../pages/RoleManagement'))
const AcademicWorkspace = Lazy(() => import('../pages/AcademicWorkspace'))
const FinanceWorkspace = Lazy(() => import('../pages/FinanceWorkspace'))
const IntegrationWorkspace = Lazy(() => import('../pages/IntegrationWorkspace'))
const ApprovalWorkspace = Lazy(() => import('../pages/ApprovalWorkspace'))
const AuditWorkspace = Lazy(() => import('../pages/AuditWorkspace'))
const ItiOperationalWorkspace = Lazy(() => import('../pages/ItiOperationalWorkspace'))
const AipOperationalWorkspace = Lazy(() => import('../pages/AipOperationalWorkspace'))
const SpvOperationalWorkspace = Lazy(() => import('../pages/SpvOperationalWorkspace'))

const AppRoutes = () => (
  <Routes>
    <Route path="login" element={<Login />} />
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<AboutSetu />} />
      <Route path="governance" element={<Governance />} />
      <Route path="clusters" element={<Clusters />} />
      <Route path="clusters/:clusterId" element={<ClusterDetail />} />
      <Route path="aip" element={<Navigate to="/industry-partners" replace />} />
      <Route path="industry-partners" element={<IndustryPartners />} />
      <Route path="industry-partners/:aipId" element={<AipDetail />} />
      <Route path="spvs" element={<SPVs />} />
      <Route path="spvs/:spvId" element={<SpvDetail />} />
      <Route path="sips" element={<SIPs />} />
      <Route path="sips/:sipId" element={<SipDetail />} />
      <Route path="documents" element={<Documents />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="news" element={<News />} />
      <Route path="news/:newsId" element={<NewsDetail />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="contact" element={<Contact />} />
      <Route path="search" element={<Search />} />
      <Route path="sitemap" element={<Sitemap />} />
      <Route path="policy/accessibility" element={<PolicyPage slug="accessibility" />} />
      <Route path="policy/privacy" element={<PolicyPage slug="privacy" />} />
      <Route path="policy/terms" element={<PolicyPage slug="terms" />} />
      <Route path="policy/copyright" element={<PolicyPage slug="copyright" />} />
      <Route path="policy/hyperlink" element={<PolicyPage slug="hyperlink" />} />
      <Route path="policy/content" element={<PolicyPage slug="content" />} />

      <Route element={<ProtectedRoute />}>
        <Route path="official" element={<OfficialWorkspace />} />
        <Route path="workspace" element={<RoleWorkspace />} />
        <Route element={<ProtectedRoute roles={["hub_iti_user", "spoke_iti_user", "cluster_admin", "state_pmu_admin", "super_admin", "approving_authority"]} />}>
          <Route path="workspace/itis/:itiId" element={<ItiOperationalWorkspace />} />
        </Route>
        <Route element={<ProtectedRoute roles={["aip_user", "cluster_admin", "state_pmu_admin", "super_admin", "approving_authority"]} />}>
          <Route path="workspace/aips/:aipId" element={<AipOperationalWorkspace />} />
        </Route>
        <Route element={<ProtectedRoute roles={["spv_user", "cluster_admin", "state_pmu_admin", "super_admin", "approving_authority"]} />}>
          <Route path="workspace/spvs/:spvId" element={<SpvOperationalWorkspace />} />
        </Route>
        <Route element={<ProtectedRoute roles={['super_admin', 'state_pmu_admin', 'det_content_admin', 'approving_authority']} />}>
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/users" element={<UserManagement />} />
          <Route path="admin/roles" element={<RoleManagement />} />
          <Route path="admin/academic" element={<AcademicWorkspace />} />
          <Route path="admin/finance" element={<FinanceWorkspace />} />
          <Route path="admin/integrations" element={<IntegrationWorkspace />} />
          <Route path="admin/approvals" element={<ApprovalWorkspace />} />
          <Route path="admin/audit-logs" element={<AuditWorkspace />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)

export default AppRoutes

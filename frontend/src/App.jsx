import { Navigate, Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from './data/routes.js';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import MainLayout from './components/layout/MainLayout.jsx';
import AuthLayout from './components/layout/AuthLayout.jsx';
import HomePage from './components/home/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import MembersPage from './pages/MembersPage.jsx';
import ExecutivesPage from './pages/ExecutivesPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import PublicEventsPage from './pages/PublicEventsPage.jsx';
import PublicEventDetailPage from './pages/PublicEventDetailPage.jsx';
import ImpactPage from './pages/ImpactPage.jsx';
import BusinessesPage from './pages/BusinessesPage.jsx';
import DonatePage from './pages/DonatePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardLayout from './components/layout/DashboardLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MemberProfilePage from './pages/MemberProfilePage.jsx';
import AccountSettingsPage from './pages/AccountSettingsPage.jsx';
import { MemberProfileProvider } from './components/member/MemberProfileContext.jsx';
import ProfessionalModulesPage from './pages/ProfessionalModulesPage.jsx';
import { OpportunitiesPage, MentorshipPage, CommunitySupportPage } from './pages/CommunitySupportPage.jsx';
import MemberDirectoryPage, { DirectoryProfileUnavailablePage } from './pages/MemberDirectoryPage.jsx';
import MemberEventsPage from './pages/MemberEventsPage.jsx';
import MemberEventDetailPage from './pages/MemberEventDetailPage.jsx';
import MemberAnnouncementsPage from './pages/MemberAnnouncementsPage.jsx';
import MemberAnnouncementDetailPage from './pages/MemberAnnouncementDetailPage.jsx';
import MemberNotificationsPage from './pages/MemberNotificationsPage.jsx';
import NotificationPreferencesPage from './pages/NotificationPreferencesPage.jsx';
import RoleGuard from './components/auth/RoleGuard.jsx';
import AdminLayout from './components/layout/AdminLayout.jsx';
import AdminOverviewPage from './pages/admin/AdminOverviewPage.jsx';
import AdminMembersPage from './pages/admin/AdminMembersPage.jsx';
import AdminMemberDetailPage from './pages/admin/AdminMemberDetailPage.jsx';
import AdminEventsPage from './pages/admin/AdminEventsPage.jsx';
import AdminAnnouncementsPage from './pages/admin/AdminAnnouncementsPage.jsx';
import AdminCommunicationsPage from './pages/admin/AdminCommunicationsPage.jsx';
import AdminReportsPage from './pages/admin/AdminReportsPage.jsx';
import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx';
import SuperAdminManagementPage from './pages/admin/SuperAdminManagementPage.jsx';
import AdminExecutivesPage from './pages/admin/AdminExecutivesPage.jsx';
import { ADMIN_PORTAL_ALLOWED_ROLES, SUPER_ADMIN_ALLOWED_ROLES } from './data/roles.js';

const PUBLIC_PAGE_COMPONENTS = {
  '/about': AboutPage,
  '/members': MembersPage,
  '/executives': ExecutivesPage,
  '/gallery': GalleryPage,
  '/events': PublicEventsPage,
  '/impact': ImpactPage,
  '/businesses': BusinessesPage,
  '/donate': DonatePage,
  '/contact': ContactPage,
};

const AUTH_PAGE_COMPONENTS = {
  '/login': LoginPage,
  '/register': RegisterPage,
};

function App() {
  return (
    <MemberProfileProvider>
      <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={<HomePage />}
        />
        {APP_ROUTES.filter(
          (route) =>
            route.path !== '/' &&
            route.path !== '/login' &&
            route.path !== '/register' &&
            !route.path.startsWith('/dashboard') &&
            !route.path.startsWith('/admin')
        ).map((route) => {
          const Page = PUBLIC_PAGE_COMPONENTS[route.path];
          return (
            <Route
              key={route.path}
              path={route.path}
              element={
                Page ? (
                  <Page />
                ) : (
                  <PlaceholderPage title={route.title} path={route.path} />
                )
              }
            />
          );
        })}
        <Route path="/events/:eventId" element={<PublicEventDetailPage />} />
        <Route path="/news" element={<Navigate to="/events" replace />} />
      </Route>

      <Route element={<AuthLayout />}>
        {APP_ROUTES.filter((route) => AUTH_PAGE_COMPONENTS[route.path]).map((route) => {
          const Page = AUTH_PAGE_COMPONENTS[route.path];
          return <Route key={route.path} path={route.path} element={<Page />} />;
        })}
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/profile" element={<MemberProfilePage />} />
        <Route path="/dashboard/profile/:section" element={<MemberProfilePage />} />
        <Route path="/dashboard/settings" element={<AccountSettingsPage />} />
        <Route path="/dashboard/settings/notifications" element={<NotificationPreferencesPage />} />
        <Route path="/dashboard/notifications" element={<MemberNotificationsPage />} />
        <Route path="/dashboard/skills" element={<ProfessionalModulesPage kind="skills" />} />
        <Route path="/dashboard/services" element={<ProfessionalModulesPage kind="services" />} />
        <Route path="/dashboard/businesses" element={<ProfessionalModulesPage kind="businesses" />} />
        <Route path="/dashboard/opportunities" element={<OpportunitiesPage />} />
        <Route path="/dashboard/mentorship" element={<MentorshipPage />} />
        <Route path="/dashboard/community" element={<CommunitySupportPage />} />
        <Route path="/dashboard/directory" element={<MemberDirectoryPage />} />
        <Route path="/dashboard/directory/:memberId" element={<DirectoryProfileUnavailablePage />} />
        <Route path="/dashboard/events" element={<MemberEventsPage />} />
        <Route path="/dashboard/events/:eventId" element={<MemberEventDetailPage />} />
        <Route path="/dashboard/announcements" element={<MemberAnnouncementsPage />} />
        <Route path="/dashboard/announcements/:announcementId" element={<MemberAnnouncementDetailPage />} />
      </Route>

      <Route
        path="/admin"
        element={
          <RoleGuard
            allowedRoles={ADMIN_PORTAL_ALLOWED_ROLES}
            title="Administrator Portal Restricted"
            description="Only authorized GICOSA administrators (ADMIN or SUPER_ADMIN) can access the administrator portal."
            backTo="/dashboard"
            backLabel="Back to Member Dashboard"
          >
            <AdminLayout />
          </RoleGuard>
        }
      >
        <Route index element={<AdminOverviewPage />} />
        <Route path="members" element={<AdminMembersPage />} />
        <Route path="members/:memberId" element={<AdminMemberDetailPage />} />
        <Route path="events" element={<AdminEventsPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
        <Route path="communications" element={<AdminCommunicationsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route
          path="super-admin"
          element={
            <RoleGuard
              allowedRoles={SUPER_ADMIN_ALLOWED_ROLES}
              embedded
              title="Super Admin Access Required"
              description="Only the SUPER_ADMIN may access Super Admin Management or appoint and revoke ADMIN roles."
              backTo="/admin"
              backLabel="Back to Admin Overview"
            >
              <SuperAdminManagementPage />
            </RoleGuard>
          }
        />
        <Route
          path="executives"
          element={
            <RoleGuard
              allowedRoles={SUPER_ADMIN_ALLOWED_ROLES}
              embedded
              title="Super Admin Access Required"
              description="Only the SUPER_ADMIN may appoint, edit, publish or remove executive profiles."
              backTo="/admin"
              backLabel="Back to Admin Overview"
            >
              <AdminExecutivesPage />
            </RoleGuard>
          }
        />
      </Route>

      <Route
        path="*"
        element={
          <PlaceholderPage
            title="Page Not Found"
            path="*"
            description="The requested route is not registered in the application."
            isNotFound
          />
        }
      />
      </Routes>
    </MemberProfileProvider>
  );
}

export default App;

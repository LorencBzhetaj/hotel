import AdminNavigation from "./AdminNavigation";
import { Outlet, Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function AdminLayout() {
  return (
    <ProtectedRoute>
      <style>{`
        .adm-layout { min-height: 100vh; background: #f4f5f7; }
        .adm-layout-desktop { display: flex; min-height: 100vh; }
        .adm-layout-main { flex: 1; width: 0; overflow-x: hidden; }
        @media (max-width: 768px) {
          .adm-layout-desktop { display: block; }
          .adm-layout-main { width: 100%; }
        }
      `}</style>
      <div className="adm-layout">
        <div className="adm-layout-desktop">
          <AdminNavigation />
          <main className="adm-layout-main">
            <Outlet />
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

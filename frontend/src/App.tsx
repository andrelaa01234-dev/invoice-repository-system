import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages";
import Payments from "./pages/payments";
import { useAuth } from "./lib/context/AuthContext";
import Sidebar from "@components/Sidebar";
import Invoices from "@pages/invoices";
import CreateInvoice from "@pages/invoices/create";
import EditInvoice from "@pages/invoices/edit";
import CreatePaymentPage from "@pages/payments/create";
import EditPaymentPage from "@pages/payments/edit";
import Dashboard from "@pages/dashboard";



function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={{ flexGrow: 1, padding: "20px" }}>{children}</main>
    </div>
  );
}

function App() {
  const { user } = useAuth();
  const isAuthenticated = !!user;

  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
      />

      {/* Protected Routes with Sidebar Layout */}
      {isAuthenticated && (
        <>
          <Route
            path="/dashboard"
            element={
              <ProtectedLayout>
                <Dashboard />
              </ProtectedLayout>
            }
          />
          <Route
            path="/invoices"
            element={
              <ProtectedLayout>
                <Invoices />
              </ProtectedLayout>
            }
          />
          <Route
            path="/invoices/create"
            element={
              <ProtectedLayout>
                <CreateInvoice />
              </ProtectedLayout>
            }
          />
          <Route
            path="/invoices/edit/:id"
            element={
              <ProtectedLayout>
                <EditInvoice />
              </ProtectedLayout>
            }
          />

          <Route
            path="/payments"
            element={
              <ProtectedLayout>
                <Payments />
              </ProtectedLayout>
            }
          />
          <Route
            path="/payments/add"
            element={
              <ProtectedLayout>
                <CreatePaymentPage />
              </ProtectedLayout>
            }
          />
          <Route
            path="/payments/edit/:invoiceId/:paymentId"
            element={
              <ProtectedLayout>
                <EditPaymentPage />
              </ProtectedLayout>
            }
          />
        </>
      )}


      {/* Redirect all unknown routes */}
      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} />}
      />
    </Routes>
  );
}

export default App;

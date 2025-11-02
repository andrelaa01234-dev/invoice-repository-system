/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PaymentAccordion from "@components/payments/PaymentAccordion";
import { usePayments } from "@context/PaymentContext";


export default function PaymentsPage() {
  const navigate = useNavigate();
  const { payments, loading, fetchPayments, deletePayment, setPayments } = usePayments();

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info",
  });

  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    paymentId: "",
  });

  useEffect(() => {
    fetchPayments();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (paymentId: string) => {
    try {
      const result = await deletePayment(paymentId);

      if (result.success) {
        setSnack({
          open: true,
          message: "Payment deleted successfully!",
          severity: "success",
        });

        // Update nested payments list inside each invoice
        setPayments((prev: any[]) =>
          prev.map((invoice) => ({
            ...invoice,
            payments: invoice.payments.filter((p: any) => p.id !== paymentId),
          }))
        );
      } else {
        setSnack({
          open: true,
          message: result.message || "Failed to delete payment.",
          severity: "error",
        });
      }
    } catch {
      setSnack({
        open: true,
        message: "Failed to delete payment.",
        severity: "error",
      });
    }
  };

  const handleConfirmDelete = () => {
    handleDelete(confirmDialog.paymentId);
    setConfirmDialog({ open: false, paymentId: "" });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 5, px: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={600}>
          Payments Overview
        </Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          sx={{
            backgroundColor: "#673ab7",
            "&:hover": { backgroundColor: "#5e35b1" },
            borderRadius: "8px",
          }}
          onClick={() => navigate("/payments/add")}
        >
          PAY
        </Button>
      </Box>

      {/* Payment List */}
      {payments.length === 0 ? (
        <Typography color="text.secondary">No payments found.</Typography>
      ) : (
        payments.map((invoice: any) => (
          <PaymentAccordion
            key={invoice.id}
            invoice={invoice}
            onDelete={(paymentId: string) =>
              setConfirmDialog({ open: true, paymentId })
            }
          />
        ))
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={confirmDialog.open}
        onClose={() => setConfirmDialog({ open: false, paymentId: "" })}
      >
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this payment? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setConfirmDialog({ open: false, paymentId: "" })}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            sx={{ textTransform: "none" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnack({ ...snack, open: false })}
          severity={snack.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

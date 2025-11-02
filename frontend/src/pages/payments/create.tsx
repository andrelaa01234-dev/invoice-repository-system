/* eslint-disable @typescript-eslint/no-explicit-any */
import { useInvoices } from "@context/InvoiceContext";
import { usePayments } from "@context/PaymentContext";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper,
  Snackbar,
  Alert,
  CircularProgress,
  Divider,
  Stack,
  Chip,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateReference } from "../../../src/lib/utils/generators";
import { LocalStorageService } from "../../lib/utils/localStorage";


export default function CreatePaymentPage() {
  const navigate = useNavigate();
  const { createPayment } = usePayments();
  const { invoices, fetchInvoices, loading: invoiceLoading } = useInvoices();

  const [form, setForm] = useState({
    invoiceId: "",
    amount: "",
    method: "",
    currency: "",
    reference: generateReference(),
    status: "SUCCESS",
  });

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const [loading, setLoading] = useState(false);

  // Fetch invoices
  useEffect(() => {
    fetchInvoices();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-fill currency from selected invoice
  useEffect(() => {
    const selected = invoices.find((inv) => inv.id === form.invoiceId);
    if (selected) {
      setForm((prev) => ({ ...prev, currency: selected.currency || "INR" }));
    } else {
      setForm((prev) => ({ ...prev, currency: "" }));
    }
  }, [form.invoiceId, invoices]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.invoiceId) {
      setSnack({
        open: true,
        message: "Please select an invoice.",
        severity: "error",
      });
      return;
    }

    const selected = invoices.find((inv) => inv.id === form.invoiceId);
    if (!selected) {
      setSnack({
        open: true,
        message: "Invalid invoice selected.",
        severity: "error",
      });
      return;
    }

    const amountValue = parseFloat(form.amount);
    if (isNaN(amountValue) || amountValue <= 0) {
      setSnack({
        open: true,
        message: "Amount must be greater than 0.",
        severity: "error",
      });
      return;
    }

    // Check fully paid
    if (selected.balance === 0 && selected.status === "PAID") {
      setSnack({
        open: true,
        message: "This invoice is already fully paid.",
        severity: "error",
      });
      return;
    }

    // Prevent overpayment
    if (amountValue > selected.balance) {
      setSnack({
        open: true,
        message: `Amount cannot exceed remaining balance of ${selected.balance.toFixed(
          2
        )}.`,
        severity: "error",
      });
      return;
    }

    try {
      setLoading(true);

      const token = LocalStorageService.getItem<string>("token");
      let createdById = null;

      if (token) {
        try {
          const decoded = JSON.parse(atob(token.split(".")[1]));
          createdById = decoded?.id || decoded?.userId;
        } catch (error) {
          console.error("Invalid token format:", error);
        }
      }

      const payload = {
        invoiceId: form.invoiceId,
        amount: amountValue,
        method: form.method,
        currency: form.currency,
        reference: form.reference,
        status: form.status,
        createdById,
      };

      await createPayment(payload);
      navigate("/payments");

      setSnack({
        open: true,
        message: "Payment created successfully!",
        severity: "success",
      });

      setForm({
        invoiceId: "",
        amount: "",
        method: "",
        currency: "",
        reference: generateReference(),
        status: "SUCCESS",
      });
    } catch (err: any) {
      console.error(err);
      setSnack({
        open: true,
        message: "Failed to create payment.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedInvoice = invoices.find((i) => i.id === form.invoiceId);

  const isFormValid =
    form.invoiceId &&
    parseFloat(form.amount) > 0 &&
    form.method &&
    form.status &&
    form.currency === (selectedInvoice?.currency || form.currency) &&
    !(selectedInvoice && selectedInvoice.balance === 0 && selectedInvoice.status === "PAID");

  if (invoiceLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 5, px: 4 }}>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        💰 Create New Payment
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 3, maxWidth: 650 }}>
        <form onSubmit={handleSubmit}>
          {/* Invoice Selection */}
          <TextField
            select
            label="Select Invoice"
            name="invoiceId"
            value={form.invoiceId}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          >
            {invoices.map((inv) => (
              <MenuItem key={inv.id} value={inv.id}>
                {inv.invoiceNumber} — {inv.customerEmail} ({inv.currency})
              </MenuItem>
            ))}
          </TextField>

          {selectedInvoice && (
            <>
              <Divider sx={{ my: 2 }} />

              {/* Invoice summary */}
              <Stack spacing={1.2}>
                <Typography variant="subtitle1">
                  <strong>Total Amount:</strong> {selectedInvoice.totalAmount}{" "}
                  {selectedInvoice.currency}
                </Typography>
                <Typography variant="subtitle1" color="primary">
                  <strong>Paid Amount:</strong>{" "}
                  {(selectedInvoice.totalAmount - selectedInvoice.balance).toFixed(2)}{" "}
                  {selectedInvoice.currency}
                </Typography>
                <Typography
                  variant="subtitle1"
                  color={selectedInvoice.balance === 0 ? "success.main" : "error.main"}
                >
                  <strong>Remaining Balance:</strong>{" "}
                  {selectedInvoice.balance.toFixed(2)} {selectedInvoice.currency}
                </Typography>

                {/* Fully Paid indicator */}
                {selectedInvoice.balance === 0 && selectedInvoice.status === "PAID" && (
                  <Chip
                    label="Fully Paid"
                    color="success"
                    variant="filled"
                    sx={{ width: "fit-content", fontWeight: 600, mt: 1 }}
                  />
                )}
              </Stack>

              <Divider sx={{ my: 2 }} />
            </>
          )}

          {/* Currency */}
          <TextField
            label="Currency"
            name="currency"
            value={form.currency}
            fullWidth
            margin="normal"
            InputProps={{ readOnly: true }}
            helperText="Currency auto-filled from invoice"
          />

          {/* Reference */}
          <TextField
            label="Reference Number"
            name="reference"
            value={form.reference}
            fullWidth
            margin="normal"
            InputProps={{ readOnly: true }}
            helperText="Automatically generated reference"
          />

          {/* Amount */}
          <TextField
            label="Amount"
            name="amount"
            type="number"
            value={form.amount}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            inputProps={{ min: 0.01, step: 0.01 }}
            helperText="Amount must not exceed remaining balance"
            disabled={selectedInvoice && selectedInvoice.balance === 0 && selectedInvoice.status === "PAID"}
          />

          {/* Payment Method */}
          <TextField
            select
            label="Payment Method"
            name="method"
            value={form.method}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            disabled={selectedInvoice && selectedInvoice.balance === 0 && selectedInvoice.status === "PAID"}

          >
            <MenuItem value="CASH">Cash</MenuItem>
            <MenuItem value="CARD">Card</MenuItem>
            <MenuItem value="BANK_TRANSFER">Bank Transfer</MenuItem>
          </TextField>

          {/* Status */}
          <TextField
            select
            label="Status"
            name="status"
            value={form.status}
            fullWidth
            margin="normal"
            disabled
          >
            <MenuItem value="SUCCESS">Success</MenuItem>
            <MenuItem value="FAILED">Failed</MenuItem>
            <MenuItem value="PENDING">Pending</MenuItem>
          </TextField>

          {/* Actions */}
          <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
            <Button
              onClick={() => navigate(-1)}
              disabled={loading}
              variant="outlined"
              color="inherit"
              sx={{ textTransform: "none", borderRadius: 3 }}
            >
              Cancel
            </Button>
            <Button
              variant="outlined"
              sx={{ textTransform: "none", borderRadius: 3 }}
              onClick={() =>
                setForm({
                  invoiceId: "",
                  amount: "",
                  method: "",
                  currency: "",
                  reference: generateReference(),
                  status: "SUCCESS",
                })
              }
            >
              Reset
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={!isFormValid || loading}
              sx={{
                opacity: !isFormValid ? 0.6 : 1,
                backgroundColor: "#673ab7",
                "&:hover": { backgroundColor: "#5e35b1" },
                borderRadius: "8px",
              }}
            >
              {loading ? "Creating..." : "Create Payment"}
            </Button>
          </Box>
        </form>
      </Paper>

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

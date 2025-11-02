/* eslint-disable react-hooks/exhaustive-deps */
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
  import { useState, useEffect } from "react";
  import { useParams, useNavigate } from "react-router-dom";
 
  
  export default function EditPaymentPage() {
    const { invoiceId, paymentId } = useParams();
    const navigate = useNavigate();
    const { getPaymentsForInvoice, updatePayment } = usePayments();
    const { fetchInvoices, loading: invoiceLoading } = useInvoices();
    const [invoice, setInvoice] = useState({
        invoiceNumber: "",
        totalAmount: 0,
        remainingBalance: 0,
        currency: "",
        invoiceId: "",
    });

  
    const [form, setForm] = useState({
      invoiceId: "",
      invoiceNumber: "",
      amount: "",
      method: "",
      currency: "",
      reference: "",
      status: "COMPLETED",
    });
  
    const [snack, setSnack] = useState({
      open: false,
      message: "",
      severity: "success" as "success" | "error",
    });
  
    const [loading, setLoading] = useState(true);
  
    // Fetch invoices for display (used for invoice details)
    useEffect(() => {
      fetchInvoices();
    }, []);
  
    // Fetch existing payment details
    useEffect(() => {
      const fetchPayment = async () => {
        try {
          const result: any = await getPaymentsForInvoice(invoiceId!);
          const payment =
            result.payments && result.payments.find((p: any) => p.id === paymentId);
  
          if (!payment) throw new Error("Payment not found for this invoice");
  
          setForm({
            invoiceId: payment.invoiceId,
            invoiceNumber: result.invoiceNumber,
            amount: payment.amount.toString(),
            method: payment.method,
            currency: payment.currency,
            reference: payment.reference,
            status: payment.status,
          });
          setInvoice(result);
        } catch (err) {
          console.error(err);
          setSnack({
            open: true,
            message: "Failed to load payment details.",
            severity: "error",
          });
        } finally {
          setLoading(false);
        }
      };
  
      if (invoiceId && paymentId) {
        fetchPayment();
      }
    }, [invoiceId, paymentId]);
  
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
    };
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        setLoading(true);
  
        const amountValue = parseFloat(form.amount);
        if (isNaN(amountValue) || amountValue <= 0) {
          setSnack({
            open: true,
            message: "Amount must be greater than 0.",
            severity: "error",
          });
          return;
        }
  
        const payload = {
          invoiceId: invoice.invoiceId,
          amount: amountValue,
          method: form.method,
          status: form.status,
        };
  
        await updatePayment(paymentId!, payload);
  
        setSnack({
          open: true,
          message: "Payment updated successfully!",
          severity: "success",
        });
  
        navigate(`/payments`)
      } catch (err: any) {
        console.error(err);
        setSnack({
          open: true,
          message: "Failed to update payment.",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };
  
  
    if (loading || invoiceLoading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" mt={10}>
          <CircularProgress />
        </Box>
      );
    }
  
    return (
      <Box sx={{ mt: 5, px: 4 }}>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          ✏️ Edit Payment
        </Typography>
  
        <Paper sx={{ p: 4, borderRadius: 3, maxWidth: 650 }}>
          <form onSubmit={handleSubmit}>
  
            {/* Display Invoice Number */}
            <TextField
              label="Invoice Number"
              value={form.invoiceNumber}
              fullWidth
              margin="normal"
            />
  
            {invoice && (
              <>
                <Divider sx={{ my: 2 }} />
                <Stack spacing={1.2}>
                  <Typography variant="subtitle1">
                    <strong>Total Amount:</strong> {invoice.totalAmount}{" "}
                    {invoice.currency}
                  </Typography>
                  <Typography variant="subtitle1" color="primary">
                    <strong>Paid Amount:</strong>{" "}
                    {(invoice.totalAmount - invoice.remainingBalance).toFixed(2)}{" "}
                    {invoice.currency}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    color={invoice.remainingBalance === 0 ? "success.main" : "error.main"}
                  >
                    <strong>Remaining remainingBalance:</strong>{" "}
                    {invoice.remainingBalance.toFixed(2)} {invoice.currency}
                  </Typography>
  
                  {/* Payment status chip */}
                  {invoice.remainingBalance === 0 ? (
                    <Chip
                      label="Fully Paid"
                      color="success"
                      variant="filled"
                      sx={{ width: "fit-content", fontWeight: 600, mt: 1 }}
                    />
                  ) : invoice.remainingBalance < invoice.totalAmount ? (
                    <Chip
                      label="🟡 Partially Paid"
                      color="warning"
                      variant="filled"
                      sx={{ width: "fit-content", fontWeight: 600, mt: 1 }}
                    />
                  ) : (
                    <Chip
                      label="🔴 Unpaid"
                      color="error"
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
            />
  
            {/* Reference */}
            <TextField
              label="Reference Number"
              name="reference"
              value={form.reference}
              fullWidth
              margin="normal"
              disabled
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
              value="COMPLETED"
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              disabled
            >
              <MenuItem value="COMPLETED">Completed</MenuItem>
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
                  ...form,
                  amount: "",
                  method: "",
                  status: "COMPLETED",
                })
              }
            >
              Reset
            </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading || invoice.remainingBalance === 0}
                sx={{
                  backgroundColor: "#673ab7",
                  "&:hover": { backgroundColor: "#5e35b1" },
                  borderRadius: "8px",
                }}
              >
                {loading ? "Updating..." : "Update Payment"}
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
  
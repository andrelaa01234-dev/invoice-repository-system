/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
  IconButton,
  MenuItem,
  Snackbar,
  Alert,
  Divider,
  CircularProgress,
} from "@mui/material";
import { AddCircle } from "@mui/icons-material";
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useInvoices } from "@context/InvoiceContext";
import { InvoiceApi } from "../../../src/lib/api/invoiceApi";


export default function EditInvoice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editInvoice } = useInvoices();

  const [form, setForm] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  // Fetch invoice by id
  useEffect(() => {
    const loadInvoice = async () => {
      try {
        const data = await InvoiceApi.getOne(id!);
        setForm(data);
      } finally {
        setLoading(false);
      }
    };
    loadInvoice();
  }, [id]);

  const handleNewLineChange = (index: number, field: string, value: any) => {
    const updatedNewLines = [...form.newLines];
    updatedNewLines[index] = { ...updatedNewLines[index], [field]: value };
    setForm({ ...form, newLines: updatedNewLines });
  };

  const addNewLine = () =>
    setForm({
      ...form,
      newLines: [
        ...(form.newLines || []),
        { description: "", quantity: 1, unitPrice: 0, tax: 0 },
      ],
    });

  const removeNewLine = (index: number) => {
    const updated = form.newLines.filter((_: any, i: number) => i !== index);
    setForm({ ...form, newLines: updated });
  };

  const totals = useMemo(() => {
    let subtotal = 0;
    let taxTotal = 0;
    [...(form?.lines || []), ...(form?.newLines || [])].forEach((line: any) => {
      const lineTotal = line.quantity * line.unitPrice;
      subtotal += lineTotal;
      taxTotal += (lineTotal * line.tax) / 100;
    });
    return { subtotal, taxTotal, grandTotal: subtotal + taxTotal };
  }, [form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const allLines = [
      ...(form.lines || []),
      ...(form.newLines || []),
    ];

    // 🔍 Validation
    const invalid = allLines.some(line => line.unitPrice <= 0);
    if (invalid) {
      setSnack({
        open: true,
        message: "Unit price must be greater than 0 for all line items.",
        severity: "error",
      });
      return;
    }

    const updatedData = {
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      lines: allLines,
    };

    await editInvoice(id!, updatedData);

    setSnack({
      open: true,
      message: "Invoice updated successfully!",
      severity: "success",
    });

    setTimeout(() => navigate("/invoices"), 1200);
  };


  if (loading || !form) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="70vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 8 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          backgroundColor: "#ffffff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
        }}
      >
        <Typography variant="h5" gutterBottom fontWeight="600">
          ✏️ Edit Invoice
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Editable fields */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Customer Name"
                fullWidth
                required
                variant="outlined"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Customer Email"
                fullWidth
                required
                type="email"
                variant="outlined"
                value={form.customerEmail}
                onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              />
            </Grid>

            {/* Read-only fields */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Issue Date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
                variant="outlined"
                value={form.issueDate?.split("T")[0] || ""}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Due Date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
                variant="outlined"
                value={form.dueDate?.split("T")[0] || ""}
                disabled
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                label="Currency"
                fullWidth
                variant="outlined"
                value={form.currency}
                disabled
              >
                <MenuItem value="INR">INR (₹)</MenuItem>
                <MenuItem value="USD">USD ($)</MenuItem>
                <MenuItem value="EUR">EUR (€)</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          {/* Existing (read-only) line items */}
          <Typography variant="h6" mt={5} mb={1} fontWeight="600">
            Existing Line Items
          </Typography>
          {form.lines.map((line: any, index: number) => (
            <Paper
              key={index}
              sx={{
                p: 2,
                mt: 2,
                borderRadius: 3,
                backgroundColor: "#f3f4f6",
                border: "1px solid #e5e7eb",
                opacity: 0.7,
              }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Description"
                    fullWidth
                    value={line.description}
                    InputProps={{ readOnly: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <TextField
                    label="Qty"
                    fullWidth
                    value={line.quantity}
                    InputProps={{ readOnly: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <TextField
                    label="Unit Price"
                    fullWidth
                    inputProps={{ min: 1 }}
                    value={line.unitPrice}
                    InputProps={{ readOnly: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <TextField
                    label="Tax %"
                    fullWidth
                    value={line.tax}
                    InputProps={{ readOnly: true }}
                  />
                </Grid>
              </Grid>
            </Paper>
          ))}

          {/* New line items (editable) */}
          <Typography variant="h6" mt={5} mb={1} fontWeight="600">
            Add New Line Items
          </Typography>
          {(form.newLines || []).map((line: any, index: number) => (
            <Paper
              key={index}
              sx={{
                p: 2,
                mt: 2,
                borderRadius: 3,
                backgroundColor: "#f9f9fb",
                border: "1px solid #e5e7eb",
              }}
            >
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Description"
                    fullWidth
                    required
                    variant="outlined"
                    value={line.description}
                    onChange={(e) => handleNewLineChange(index, "description", e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <TextField
                    label="Qty"
                    type="number"
                    fullWidth
                    required
                    variant="outlined"
                    value={line.quantity}
                    onChange={(e) =>
                      handleNewLineChange(index, "quantity", Number(e.target.value))
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <TextField
                    label="Unit Price"
                    type="number"
                    fullWidth
                    required
                    variant="outlined"
                    value={line.unitPrice}
                    onChange={(e) =>
                      handleNewLineChange(index, "unitPrice", Number(e.target.value))
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <TextField
                    label="Tax %"
                    type="number"
                    fullWidth
                    variant="outlined"
                    value={line.tax}
                    onChange={(e) => handleNewLineChange(index, "tax", Number(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12} sm={2} textAlign="center">
                  <IconButton color="error" onClick={() => removeNewLine(index)}>
                    ✖
                  </IconButton>
                </Grid>
              </Grid>
            </Paper>
          ))}

          <Button
            startIcon={<AddCircle />}
            onClick={addNewLine}
            variant="outlined"
            sx={{
              mt: 3,
              borderRadius: 3,
              textTransform: "none",
            }}
          >
            Add New Line Item
          </Button>

          <Box mt={4} textAlign="right">
            <Typography variant="body1">
              <strong>Subtotal:</strong> {form.currency} {totals.subtotal.toFixed(2)}
            </Typography>
            <Typography variant="body1">
              <strong>Tax:</strong> {form.currency} {totals.taxTotal.toFixed(2)}
            </Typography>
            <Typography variant="h6" color="success.main" mt={1}>
              <strong>Total:</strong> {form.currency} {totals.grandTotal.toFixed(2)}
            </Typography>
          </Box>

          <Box mt={5} display="flex" justifyContent="flex-end" gap={2}>
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => navigate("/invoices")}
              sx={{ textTransform: "none", borderRadius: 3 }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#673ab7",
                "&:hover": { backgroundColor: "#5e35b1" },
                borderRadius: "8px",
              }}
            >
              Update Invoice
            </Button>
          </Box>
        </Box>
      </Paper>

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
    </Container>
  );
}

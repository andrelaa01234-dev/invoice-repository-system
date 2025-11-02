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
  } from "@mui/material";
  import { AddCircle, Delete } from "@mui/icons-material";
  import { useState, useMemo } from "react";
  import { useNavigate } from "react-router-dom";
import { useInvoices } from "@context/InvoiceContext";

  
  export default function CreateInvoice() {
    const { createInvoice } = useInvoices();
    const navigate = useNavigate();
  
    const [form, setForm] = useState({
      customerName: "",
      customerEmail: "",
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: "",
      currency: "INR",
      lines: [{ description: "", quantity: 1, unitPrice: 0, tax: 0 }],
    });
  
    const [snack, setSnack] = useState({
      open: false,
      message: "",
      severity: "success" as "success" | "error",
    });
  
    // Compute totals
    const totals = useMemo(() => {
      let subtotal = 0;
      let taxTotal = 0;
      form.lines.forEach((line) => {
        const lineTotal = line.quantity * line.unitPrice;
        subtotal += lineTotal;
        taxTotal += (lineTotal * line.tax) / 100;
      });
      return { subtotal, taxTotal, grandTotal: subtotal + taxTotal };
    }, [form.lines]);
  
    // Validation
    const isFormValid = useMemo(() => {
      const { customerName, customerEmail, issueDate, dueDate, lines } = form;
      if (!customerName || !customerEmail || !issueDate || !dueDate) return false;
      if (lines.length === 0) return false;
      for (const line of lines) {
        if (!line.description || line.quantity <= 0 || line.unitPrice <= 0) return false;
      }
      return true;
    }, [form]);
  
    const handleLineChange = (index: number, field: string, value: any) => {
      const updated = [...form.lines];
      updated[index] = { ...updated[index], [field]: value };
      setForm({ ...form, lines: updated });
    };
  
    const addLine = () =>
      setForm({
        ...form,
        lines: [...form.lines, { description: "", quantity: 1, unitPrice: 0, tax: 0 }],
      });
  
    const removeLine = (index: number) => {
      const updated = form.lines.filter((_, i) => i !== index);
      setForm({ ...form, lines: updated });
    };
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      await createInvoice(form);
      setSnack({
        open: true,
        message: "Invoice Generated Successfully!",
        severity: "success",
      });
       navigate("/invoices");
    };
  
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
          <Typography variant="h4" gutterBottom fontWeight="600" color="text.primary">
            🧾 Create Invoice
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Fill in the details below to generate a new invoice.
          </Typography>
  
          <Divider sx={{ mb: 3 }} />
  
          <Box component="form" onSubmit={handleSubmit}>
            {/* --- Basic Fields --- */}
            <Grid container spacing={3}>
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
  
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Due Date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  required
                  variant="outlined"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                />
              </Grid>
  
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  label="Currency"
                  fullWidth
                  variant="outlined"
                  value={form.currency}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                >
                  <MenuItem value="INR">INR (₹)</MenuItem>
                  <MenuItem value="USD">USD ($)</MenuItem>
                  <MenuItem value="EUR">EUR (€)</MenuItem>
                </TextField>
              </Grid>
            </Grid>
  
            {/* --- Line Items --- */}
            <Typography variant="h6" mt={5} mb={1} fontWeight="600">
              Line Items
            </Typography>
  
            {form.lines.map((line, index) => (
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
                      onChange={(e) => handleLineChange(index, "description", e.target.value)}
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
                        handleLineChange(index, "quantity", Number(e.target.value))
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
                        handleLineChange(index, "unitPrice", Number(e.target.value))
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
                      onChange={(e) =>
                        handleLineChange(index, "tax", Number(e.target.value))
                      }
                    />
                  </Grid>
                  <Grid item xs={12} sm={2} textAlign="center">
                    <IconButton color="error" onClick={() => removeLine(index)}>
                      <Delete />
                    </IconButton>
                  </Grid>
                </Grid>
              </Paper>
            ))}
  
            <Button
              startIcon={<AddCircle />}
              onClick={addLine}
              variant="outlined"
              sx={{
                mt: 3,
                borderRadius: 3,
                textTransform: "none",
              }}
            >
              Add Another Line
            </Button>
  
            {/* --- Totals --- */}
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
  
            {/* --- Actions --- */}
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
                disabled={!isFormValid}
                sx={{
                  textTransform: "none",
                  borderRadius: 3,
                  backgroundColor: "#16a34a",
                  "&:hover": { backgroundColor: "#15803d" },
                }}
              >
                Create Invoice
              </Button>
            </Box>
          </Box>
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
      </Container>
    );
  }
  
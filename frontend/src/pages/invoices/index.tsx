/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Typography,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import { Add } from "@mui/icons-material";
import DeleteDialog from "@components/DeleteDialog";
import InvoiceTable from "@components/invoices/InvoiceTable";
import { useInvoices } from "@context/InvoiceContext";


export default function Invoices() {
  const navigate = useNavigate();
  const { invoices, loading, deleteInvoice, fetchInvoices } = useInvoices();

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    fetchInvoices();
  }, []);
  

  const handleOpenDelete = (id: string) => {
    const invoice = invoices.find((inv) => inv.id === id);
    if (!invoice) return;

    if (invoice.status !== "ISSUED") {
      setSnack({
        open: true,
        message: "Cannot delete invoice as it has payments.",
        severity: "error",
      });
      return;
    }

    setDeleteDialog({ open: true, id });
  };

  const handleCloseDelete = () => setDeleteDialog({ open: false, id: "" });

  const handleConfirmDelete = async () => {
    const { id } = deleteDialog;
    const result = await deleteInvoice(id);
    setSnack({
      open: true,
      message: result.message,
      severity: result.success ? "success" : "error",
    });
    handleCloseDelete();
  };

  const handleCloseSnack = () => setSnack({ ...snack, open: false });

  // Filter invoices based on search and status
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerEmail.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || inv.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box mr={5}>
      {/* Header + Search + Filters + Button */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        mt={4}
        gap={2}
        flexWrap="wrap"
      >
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Invoices List
        </Typography>

        <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
          {/*  Search Field */}
          <TextField
            size="small"
            placeholder="Search invoices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              width: 230,
              backgroundColor: "#fff",
              borderRadius: 2,
            }}
          />

          {/*  Status Filter */}
          <TextField
            select
            size="small"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{
              width: 180,
              backgroundColor: "#fff",
              borderRadius: 2,
            }}
          >
            <MenuItem value="ALL">All Statuses</MenuItem>
            <MenuItem value="ISSUED">Issued</MenuItem>
            <MenuItem value="PARTIALLY_PAID">Partially Paid</MenuItem>
            <MenuItem value="FULLY_PAID">Fully Paid</MenuItem>
          </TextField>

          {/* ➕ Create Button */}
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#673ab7",
              "&:hover": { backgroundColor: "#5e35b1" },
              borderRadius: "8px",
              textTransform: "none",
            }}
            startIcon={<Add />}
            onClick={() => navigate("/invoices/create")}
          >
            Create Invoice
          </Button>
        </Box>
      </Box>

      {/* Table */}
      <InvoiceTable invoices={filteredInvoices} onDelete={handleOpenDelete} />

      {/* Delete Dialog */}
      <DeleteDialog
        open={deleteDialog.open}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={handleCloseSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnack}
          severity={snack.severity}
          sx={{ width: "100%" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

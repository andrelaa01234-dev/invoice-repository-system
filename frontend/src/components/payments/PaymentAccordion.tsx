/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Typography,
  Paper,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PaymentTable from "./PaymentTable";
import PaymentStatusChip from "./PaymentStatusChip";

export default function PaymentAccordion({
  invoice,
  onDelete,
}: {
  invoice: any;
  onDelete: (id: string) => void;
}) {
  const total = invoice.totalAmount ?? 0;
  const balance = invoice.remainingBalance ?? total;

  let status = "Issued";
  if (balance === 0) status = "Fully Paid";
  else if (balance < total) status = "Partially Paid";

  return (
    <Accordion
      sx={{
        mb: 2,
        borderRadius: 2,
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        "&:before": { display: "none" },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          backgroundColor: "#f8f9fb",
          borderRadius: "8px",
          "&:hover": { backgroundColor: "#f1f3f9" },
        }}
      >
        <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Invoice #{invoice.invoiceNumber}
            </Typography>
            <Typography color="text.secondary">{invoice.customerEmail}</Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="body1" fontWeight={500}>
              Total: {invoice.currency} {total.toFixed(2)}
            </Typography>
            <Typography variant="body2" color="success.main">
              Paid: {invoice.currency} {invoice.totalPaid?.toFixed(2) ?? "0.00"}
            </Typography>
            <Typography variant="body2" color="error.main">
              Balance: {invoice.currency} {balance.toFixed(2)}
            </Typography>
            <PaymentStatusChip status={status} />
          </Box>
        </Box>
      </AccordionSummary>

      <AccordionDetails>
        {invoice.payments?.length > 0 ? (
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <PaymentTable
              payments={invoice.payments}
              invoiceId={invoice.id}
              currency={invoice.currency}
              onDelete={onDelete}
            />
          </Paper>
        ) : (
          <Typography color="text.secondary" mt={1}>
            No payments recorded for this invoice.
          </Typography>
        )}
      </AccordionDetails>
    </Accordion>
  );
}

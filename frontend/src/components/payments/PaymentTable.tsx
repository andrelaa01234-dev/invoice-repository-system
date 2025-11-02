/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    Tooltip,
    Typography,
  } from "@mui/material";
  import EditIcon from "@mui/icons-material/Edit";
  import DeleteIcon from "@mui/icons-material/Delete";
  import { useNavigate } from "react-router-dom";
  
  export default function PaymentTable({
    payments,
    invoiceId,
    currency,
    onDelete,
  }: {
    payments: any[];
    invoiceId: string;
    currency: string;
    onDelete: (id: string) => void;
  }) {
    const navigate = useNavigate();
  
    return (
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Reference</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Method</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {payments.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.reference || "N/A"}</TableCell>
              <TableCell>
                {p.paidAt ? new Date(p.paidAt).toLocaleDateString() : "—"}
              </TableCell>
              <TableCell>
                {currency} {p.amount?.toFixed(2) ?? "0.00"}
              </TableCell>
              <TableCell>{p.method || "N/A"}</TableCell>
              <TableCell>
                <Typography sx={{ color: "success.main", fontWeight: 100 }}>
                  SUCCESS
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Tooltip title="Edit">
                  <IconButton
                    color="primary"
                    onClick={() => navigate(`/payments/edit/${invoiceId}/${p.id}`)}
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton color="error" onClick={() => onDelete(p.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }
  
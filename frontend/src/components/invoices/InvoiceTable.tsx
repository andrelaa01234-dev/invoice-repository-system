/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Paper,
    TableContainer,
    IconButton,
    Tooltip,
} from "@mui/material";
import { Edit, Delete, Download } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import StatusChip from "./InvoiceStatusChip";
import { LocalStorageService } from "../../lib/utils/localStorage";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

interface InvoiceTableProps {
    invoices: any[];
    onDelete: (id: string) => void;
}

export default function InvoiceTable({ invoices, onDelete }: InvoiceTableProps) {
    const navigate = useNavigate();

    const handleDownload = async (id: string, invoiceNumber: string) => {
        try {
            const token = LocalStorageService.getItem<string>("token");

            if (!token) {
                console.error("No auth token found in localStorage");
                return;
            }
            const response = await axios.get(`${BACKEND_URL}/api/invoices/download/${id}`, {
                responseType: "blob",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const blob = new Blob([response.data], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `${invoiceNumber}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Download failed:", err);
        }
    };

    return (
        <TableContainer
            component={Paper}
            sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: 3,
                background: "#fafafa",
            }}
        >
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Invoice #</TableCell>
                        <TableCell>Customer Email</TableCell>
                        <TableCell align="right">Total Amount</TableCell>
                        <TableCell align="right">Balance</TableCell>
                        <TableCell align="right">Payments Count</TableCell>
                        <TableCell align="right">Total Paid</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell align="center">Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {invoices.map((inv) => (
                        <TableRow key={inv.id} hover>
                            <TableCell>{inv.invoiceNumber}</TableCell>
                            <TableCell>{inv.customerEmail}</TableCell>
                            <TableCell align="right">₹{inv.totalAmount?.toFixed(2)}</TableCell>
                            <TableCell align="right">₹{inv.balance?.toFixed(2)}</TableCell>
                            <TableCell align="right">{inv.paymentsCount ?? 0}</TableCell>
                            <TableCell align="right">
                                ₹{(inv.totalAmount - inv.balance).toFixed(2)}
                            </TableCell>

                            <TableCell>
                                <StatusChip status={inv.status} />
                            </TableCell>
                            <TableCell align="center">
                                <Tooltip title="Edit">
                                    <IconButton
                                        color="primary"
                                        onClick={() => navigate(`/invoices/edit/${inv.id}`)}
                                    >
                                        <Edit />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Download">
                                    <IconButton
                                        sx={{ color: "#4caf50" }}
                                        onClick={() => handleDownload(inv.id, inv.invoiceNumber)}
                                    >
                                        <Download />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete">
                                    <IconButton color="error" onClick={() => onDelete(inv.id)}>
                                        <Delete />
                                    </IconButton>
                                </Tooltip>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

import { useEffect, useMemo } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import {
  AttachMoney,
  ReceiptLong,
  Payments,
  TrendingUp,
} from "@mui/icons-material";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { usePayments } from "@context/PaymentContext";
import { useInvoices } from "@context/InvoiceContext";
import Sidebar from "@components/Sidebar";


const COLORS = ["#4caf50", "#ffb74d", "#9c27b0"];

export default function Dashboard() {
  const { invoices, loading: invoiceLoading, fetchInvoices } = useInvoices();
  const { loading: paymentLoading, fetchPayments } = usePayments();

  useEffect(() => {
    fetchInvoices();
    fetchPayments();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    const totalInvoices = invoices.length;
    const totalAmount = invoices.reduce((sum, i) => sum + i.totalAmount, 0);
    const totalPaid = invoices.reduce((sum, i) => sum + i.totalPaid, 0);
    const totalPending = invoices.reduce((sum, i) => sum + i.balance, 0);

    const fullyPaid = invoices.filter((i) => i.status === "FULLY_PAID").length;
    const partiallyPaid = invoices.filter((i) => i.status === "PARTIALLY_PAID")
      .length;
    const issued = invoices.filter((i) => i.status === "ISSUED").length;

    return {
      totalInvoices,
      totalAmount,
      totalPaid,
      totalPending,
      chartData: [
        { name: "Fully Paid", value: fullyPaid },
        { name: "Partially Paid", value: partiallyPaid },
        { name: "Issued", value: issued },
      ],
    };
  }, [invoices]);

  const lineChartData = useMemo(() => {
    return invoices.map((inv) => ({
      invoice: inv.invoiceNumber,
      totalAmount: inv.totalAmount,
      totalPaid: inv.totalPaid,
    }));
  }, [invoices]);

  if (invoiceLoading || paymentLoading)
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );

  return (
    <Box display="flex" sx={{ background: "linear-gradient(180deg, #f3e5f5 0%, #e3f2fd 100%)", minHeight: "100vh" }}>
      <Sidebar />
      <Box flexGrow={1} p={4} ml={-20}>
        {/* Header */}
        <Box mb={4}>
          <Typography variant="h5" fontWeight={700} color="#4527a0">
            Dashboard Overview
          </Typography>
          <Typography color="text.secondary">
            Insights into your invoices and payment performance
          </Typography>
        </Box>

        {/* Summary Cards */}
        <Grid container spacing={3}>
          {[
            {
              title: "Total Invoices",
              value: stats.totalInvoices,
              icon: <ReceiptLong sx={{ fontSize: 34 }} />,
              gradient: "linear-gradient(135deg, #7b1fa2, #512da8)",
            },
            {
              title: "Total Paid",
              value: `₹${stats.totalPaid.toFixed(2)}`,
              icon: <Payments sx={{ fontSize: 34 }} />,
              gradient: "linear-gradient(135deg, #43a047, #2e7d32)",
            },
            {
              title: "Pending",
              value: `₹${stats.totalPending.toFixed(2)}`,
              icon: <TrendingUp sx={{ fontSize: 34 }} />,
              gradient: "linear-gradient(135deg, #ff9800, #f57c00)",
            },
            {
              title: "Total Amount",
              value: `₹${stats.totalAmount.toFixed(2)}`,
              icon: <AttachMoney sx={{ fontSize: 34 }} />,
              gradient: "linear-gradient(135deg, #2196f3, #1976d2)",
            },
          ].map((item, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card
                sx={{
                  borderRadius: 3,
                  background: item.gradient,
                  color: "#fff",
                  py: 3,
                  textAlign: "center",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                  },
                }}
              >
                <CardContent>
                  <Box display="flex" flexDirection="column" alignItems="center">
                    {item.icon}
                    <Typography mt={1.5} fontSize={15}>
                      {item.title}
                    </Typography>
                    <Typography variant="h5" fontWeight={700} mt={0.5}>
                      {item.value}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Charts */}
        <Grid container spacing={3} mt={1}>
          {/* Pie Chart */}
          <Grid item xs={12} md={6}>
            <Box
              p={3}
              sx={{
                backgroundColor: "#fff",
                borderRadius: 3,
                boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                height: 380,
              }}
            >
              <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
                Invoice Status Distribution
              </Typography>
              <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                  <Pie
                    data={stats.chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    label
                  >
                    {stats.chartData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Grid>

          {/* Line Chart */}
          <Grid item xs={12} md={6}>
            <Box
              p={3}
              sx={{
                backgroundColor: "#fff",
                borderRadius: 3,
                boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                height: 380,
              }}
            >
              <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
                Total Paid vs Total Amount (Per Invoice)
              </Typography>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                  <XAxis dataKey="invoice" tick={false} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="totalAmount"
                    stroke="#1976d2"
                    strokeWidth={2.5}
                    dot={false}
                    name="Total Amount"
                  />
                  <Line
                    type="monotone"
                    dataKey="totalPaid"
                    stroke="#43a047"
                    strokeWidth={2.5}
                    dot={false}
                    name="Total Paid"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

import { Chip } from "@mui/material";

export default function PaymentStatusChip({ status }: { status: string }) {
  let color: "success" | "warning" | "error" | "default" = "default";
  if (status === "Fully Paid") color = "success";
  else if (status === "Partially Paid") color = "warning";
  else if (status === "Issued") color = "error";

  return (
    <Chip
      label={status}
      color={color}
      variant="outlined"
      sx={{
        mt: 1,
        fontWeight: 400,
        borderRadius: "8px",
        px: 1.5,
      }}
    />
  );
}

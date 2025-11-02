import { Chip } from "@mui/material";

interface StatusChipProps {
  status: string;
}

export default function InvoiceStatusChip({ status }: StatusChipProps) {
  const normalized = status.toLowerCase();

  const colorMap: Record<string, "success" | "warning" | "error"> = {
    paid: "success",
    partially_paid: "warning",
    issued: "error",
  };

  const labelMap: Record<string, string> = {
    paid: "PAID",
    partially_paid: "PARTIALLY PAID",
    issued: "ISSUED",
  };

  const color = colorMap[normalized] || "error";
  const label = labelMap[normalized] || "UNKNOWN";

  return (
    <Chip
      label={label}
      color={color}
      variant="outlined"
      sx={{ fontWeight: 300, textTransform: "uppercase", px: 1 }}
    />
  );
}

import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Button,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import PaymentIcon from "@mui/icons-material/Payment";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@context/AuthContext";


export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
    { label: "Invoices", path: "/invoices", icon: <ReceiptLongIcon /> },
    { label: "Payments", path: "/payments", icon: <PaymentIcon /> },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          background: "linear-gradient(180deg, #f3e5f5 0%, #e3f2fd 100%)",
          borderRight: "1px solid #e0e0e0",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <List sx={{ flexGrow: 1, mt: 2 }}>
        {menuItems.map((item) => {
          const selected = location.pathname.startsWith(item.path);

          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 1,
                mx: 1,
                mb: 0.5,
                "&.Mui-selected": {
                  backgroundColor: "#673ab7",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#5e35b1",
                  },
                  "& .MuiListItemIcon-root": {
                    color: "#fff",
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: selected ? "#fff" : "#673ab7",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: selected ? 600 : 400,
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Button
  variant="contained"
  startIcon={<LogoutIcon />}
  onClick={handleLogout}
  sx={{
    m: 2,
    backgroundColor: "#d32f2f", // strong material red
    "&:hover": { backgroundColor: "#c62828" }, // darker on hover
    borderRadius: 2,
    textTransform: "none",
    fontWeight: 500,
    color: "#fff",
  }}
>
  Logout
</Button>

    </Drawer>
  );
}

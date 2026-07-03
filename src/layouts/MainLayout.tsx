import { useState } from "react";

import MenuIcon from "@mui/icons-material/Menu";

import {
  Box,
  Drawer,
  IconButton,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const drawerWidth = 260;

const MainLayout = () => {
  const theme = useTheme();

  const mobile = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: "flex" }}>
      {mobile ? (
        <>
          <Drawer open={open} onClose={() => setOpen(false)}>
            <Sidebar />
          </Drawer>

          <Box sx={{ position: "fixed", top: 12, left: 12, zIndex: 2000 }}>
            <IconButton onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          </Box>
        </>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
            },
          }}
        >
          <Sidebar />
        </Drawer>
      )}

      <Box
        sx={{
          flex: 1,
          ml: mobile ? 0 : `${drawerWidth}px`,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Topbar />

        <Toolbar />

        <Box
          sx={{
            flex: 1,
            p: {
              xs: 2,
              md: 3,
            },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;

import {
  Dashboard,
  EmojiEvents,
  Flag,
  MenuBook,
  Task,
  TrendingUp,
  LocalFireDepartment,
  Book,
  Insights,
  Settings,
} from "@mui/icons-material";

import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    label: "Dashboard",
    icon: <Dashboard />,
    path: "/",
  },
  {
    label: "Goals",
    icon: <Flag />,
    path: "/goals",
  },
  {
    label: "Study",
    icon: <MenuBook />,
    path: "/study",
  },
  {
    label: "Planner",
    icon: <Task />,
    path: "/planner",
  },
  {
    label: "Quests",
    icon: <EmojiEvents />,
    path: "/quests",
  },
  {
    label: "XP",
    icon: <TrendingUp />,
    path: "/xp",
  },
  {
    label: "Habits",
    icon: <LocalFireDepartment />,
    path: "/habits",
  },
  {
    label: "Journal",
    icon: <Book />,
    path: "/journal",
  },
  {
    label: "Rewards",
    icon: <EmojiEvents />,
    path: "/rewards",
  },
  {
    label: "Analytics",
    icon: <Insights />,
    path: "/analytics",
  },
  {
    label: "Settings",
    icon: <Settings />,
    path: "/settings",
  },
];

const Sidebar = () => {
  return (
    <Box
      sx={{
        width: 260,
        height: "100%",
        bgcolor: "background.paper",
      }}
    >
      <Toolbar>
        <Typography component="h1" variant="h5" fontWeight="bold">
          LEVEL UP 🚀
        </Typography>
      </Toolbar>

      <Divider />

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 2,
              "&.active": {
                bgcolor: "primary.main",
                color: "#fff",

                "& .MuiListItemIcon-root": {
                  color: "#fff",
                },
              },
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>

            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;

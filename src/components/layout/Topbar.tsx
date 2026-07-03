import { AppBar, Toolbar, Typography } from "@mui/material";

const Topbar = () => {
  return (
    <AppBar position="fixed" elevation={0}>
      <Toolbar
        sx={{
          pl: {
            xs: 7, // Mobile: leave space for hamburger
            md: 2, // Desktop: normal padding
          },
        }}
      >
        <Typography variant="h6">Dashboard</Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;

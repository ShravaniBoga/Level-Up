import { Box, Paper, Typography } from "@mui/material";

const DashboardPage = () => {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome to LEVEL UP 🚀
      </Typography>

      <Typography color="text.secondary">
        Your personal productivity system starts here.
      </Typography>
    </Paper>
  );
};

export default DashboardPage;

import { Grid, Typography } from "@mui/material";

import AppCard from "../../components/ui/AppCard";
import SectionTitle from "../../components/ui/SectionTitle";

const DashboardPage = () => {
  return (
    <>
      <SectionTitle title="Dashboard" />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <AppCard title="XP">
            <Typography variant="h3">0</Typography>
          </AppCard>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <AppCard title="Level">
            <Typography variant="h3">1</Typography>
          </AppCard>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <AppCard title="Today's Tasks">
            <Typography variant="h3">0</Typography>
          </AppCard>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 3 }}>
          <AppCard title="Habits">
            <Typography variant="h3">0</Typography>
          </AppCard>
        </Grid>
      </Grid>
    </>
  );
};

export default DashboardPage;

import { Card, CardContent, Typography } from "@mui/material";
import { ReactNode } from "react";

interface AppCardProps {
  title: string;
  children: ReactNode;
}

const AppCard = ({ title, children }: AppCardProps) => {
  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>

        {children}
      </CardContent>
    </Card>
  );
};

export default AppCard;

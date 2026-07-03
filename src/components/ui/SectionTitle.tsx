import { Typography } from "@mui/material";

interface Props {
  title: string;
}

const SectionTitle = ({ title }: Props) => {
  return (
    <Typography variant="h4" fontWeight={700} mb={3}>
      {title}
    </Typography>
  );
};

export default SectionTitle;

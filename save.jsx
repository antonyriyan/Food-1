import { Typography } from "@mui/material";

export default function NutritionRow({ label, value }) {
  if (!value) return null;

  return (
    <Typography>
      {label}: {value}
    </Typography>
  );
}
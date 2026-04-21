import {
  Card,
  CardContent,
  Typography,
  CardActionArea,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function FoodCard({ item }) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardActionArea onClick={() => navigate(`/product/${item.code}`)}>
        <CardContent>
          <Typography variant="h6">{item.product_name}</Typography>
          <Typography variant="body2">
            {item.brands || "No brand"}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
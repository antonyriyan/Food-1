import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../store/savedSlice";
import { Button, Typography, Paper } from "@mui/material";

export default function DetailPage() {
  const { code } = useParams();
  const dispatch = useDispatch();

  const product = {
    code,
    product_name: "Sample Product",
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h5">{product.product_name}</Typography>

      <Button
        variant="contained"
        onClick={() => dispatch(addItem(product))}
      >
        Save
      </Button>
    </Paper>
  );
}
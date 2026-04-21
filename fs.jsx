import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../store/savedSlice";
import { Grid, Button, Typography } from "@mui/material";

export default function SavedPage() {
  const items = useSelector((state) => state.saved.items);
  const dispatch = useDispatch();

  return (
    <>
      <Typography variant="h5">Saved Items</Typography>

      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid item xs={12} md={4} key={item.code}>
            <Typography>{item.product_name}</Typography>
            <Button onClick={() => dispatch(removeItem(item.code))}>
              Remove
            </Button>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
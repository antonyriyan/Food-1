import { AppBar, Toolbar, Typography, Button, Badge } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function NavBar() {
  const count = useSelector((state) => state.saved.items.length);

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">FoodFacts</Typography>

        <div>
          <Button color="inherit" component={NavLink} to="/">
            Home
          </Button>

          <Button color="inherit" component={NavLink} to="/saved">
            <Badge badgeContent={count} color="secondary">
              Saved
            </Badge>
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
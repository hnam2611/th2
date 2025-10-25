import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation, useParams } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

function TopBar() {
  const [rightText, setRightText] = useState("");
  const location = useLocation();
  const params = useParams();

  useEffect(() => {
    let path = location.pathname;

    // Xử lý hiển thị tùy theo route
    if (path.startsWith("/users/") && !path.includes("/photos")) {
      // Route dạng /users/:userId
      const user = models.userModel(params.userId);
      if (user) setRightText(`User: ${user.first_name} ${user.last_name}`);
    } else if (path.startsWith("/photos/")) {
      // Route dạng /photos/:userId
      const user = models.userModel(params.userId);
      if (user) setRightText(`Photos of ${user.first_name} ${user.last_name}`);
    } else if (path === "/users") {
      setRightText("User list");
    } else {
      setRightText("Welcome");
    }
  }, [location, params]);

  return (
    <AppBar position="static">
      <Toolbar>
        {/* Bên trái: Tên bạn */}
        <Typography variant="h6" color="inherit" style={{ flexGrow: 1 }}>
          Đặng Hải Nam
        </Typography>

        {/* Bên phải: context hiện tại */}
        <Typography variant="h6" color="inherit">
          {rightText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;

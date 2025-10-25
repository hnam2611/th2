import React from "react";
import { Typography } from "@mui/material";

import "./styles.css";
import { useParams } from "react-router-dom";
import models from "../../modelData/models";
import { Link } from "react-router-dom";
/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const user = useParams();
  const detailUser = models.userModel(user.userId);
  return (
    <>
      <Typography variant="body1">
        This should be the UserDetail view of the PhotoShare app. Since it is
        invoked from React Router the params from the route will be in property match.
        So this should show details of user: {user.userId}.
        You can fetch the model for the user from models.userModel.
      </Typography>
      <table>
        <thead>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>id</th>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>first_name</th>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>last_name</th>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>location</th>
          <th style={{ border: "1px solid #ccc", padding: "8px" }}>photo</th>

        </thead>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{detailUser._id}</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{detailUser.first_name}</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{detailUser.last_name}</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>{detailUser.location}</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}  ><Link to={`/photos/${detailUser._id}`} style={{ textDecoration: "none", color: "blue" }}>
    check
  </Link></td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default UserDetail;

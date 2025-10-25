import React from "react";
import { Typography, Card, CardContent, Divider } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId);

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Ảnh của người dùng có ID: {userId}
      </Typography>

      {photos.map((photo) => (
        <Card key={photo._id} style={{ marginBottom: "20px" }}>
          <CardContent>
            <Typography variant="subtitle1">
              Ngày chụp: {new Date(photo.date_time).toLocaleString()}
            </Typography>

            <img
              src={require(`../../images/${photo.file_name}`)} 
              alt={photo.file_name}
              style={{
                width: "300px",
                borderRadius: "10px",
                marginTop: "10px",
              }}
            />

            <Divider style={{ margin: "20px 0" }} />

            <Typography variant="h6">Bình luận:</Typography>

            {photo.comments && photo.comments.length > 0 ? (
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginTop: "10px",
                }}
              >
                <thead>
                  <tr>
                    <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Người bình luận
                    </th>
                    <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Thời gian
                    </th>
                    <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                      Nội dung
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {photo.comments.map((c) => (
                    <tr key={c._id}>
                      <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                        <Link to={`/users/${c.user._id}`}>
                          {c.user.first_name} {c.user.last_name}
                        </Link>
                      </td>
                      <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                        {new Date(c.date_time).toLocaleString()}
                      </td>
                      <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                        {c.comment}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <Typography variant="body2" color="text.secondary">
                (Không có bình luận nào)
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export default UserPhotos;

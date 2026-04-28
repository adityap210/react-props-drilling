import React from "react";

const UserInfo = ({ user, message }) => {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        borderRadius: "10px",
        width: "300px",
        margin: "20px auto",
        textAlign: "center",
        boxShadow: "0 4px 8px black",
      }}
    >
      <h1>{user.name}</h1>
      <h2>Age: {user.age}</h2>
      <h3>{user.role}</h3>

      <h4>Skills:</h4>

      <div>
        {user.skills.map((p, index) => (
          <div key={index} style={{ margin: "5px 0" }}>
            {p}
          </div>
        ))}
      </div>

      <button
        onClick={message}
        style={{
          marginTop: "15px",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Click Me
      </button>
    </div>
  );
};

export default UserInfo;
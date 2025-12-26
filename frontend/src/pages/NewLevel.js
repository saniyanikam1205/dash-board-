// import React, { useState } from "react";
// import axios from "axios";

// export default function NewLevelFormWithPermissions() {
//   const [levelName, setLevelName] = useState("");
//   const [permissions, setPermissions] = useState({
//     IsAdd: false,
//     IsEdit: false,
//     IsDelete: false,
//     IsPrint: false
//   });

//   const handleSave = async () => {
//     if (!levelName.trim()) {
//       alert("Please enter Level Name");
//       return;
//     }

//     try {
//       // Convert booleans to 0/1 before sending
//       const postData = {
//         levelName,
//         IsAdd: permissions.IsAdd ? 1 : 0,
//         IsEdit: permissions.IsEdit ? 1 : 0,
//         IsDelete: permissions.IsDelete ? 1 : 0,
//         IsPrint: permissions.IsPrint ? 1 : 0
//       };

//       await axios.post("http://localhost:5000/api/levels", postData);
//       alert("New level created with permissions!");
//       setLevelName("");
//       setPermissions({ IsAdd: false, IsEdit: false, IsDelete: false, IsPrint: false });
//     } catch (err) {
//       console.error(err);
//       alert("Error creating level");
//     }
//   };

//   return (
//     <div style={{ padding: "20px", maxWidth: "400px" }}>
      
//        {/* Back Button */}
//       <button
//         onClick={() => window.history.back()} // or use navigate if using react-router
//         style={{ marginBottom: "20px", padding: "6px 10px", cursor: "pointer" }}
//       >
//         ⬅ Back
//       </button>


//       <h2>Create New Level</h2>

//       <label>Level Name</label>
//       <input
//         type="text"
//         value={levelName}
//         onChange={(e) => setLevelName(e.target.value)}
//         placeholder="Enter Level Name"
//         style={{ display: "block", width: "100%", marginBottom: "10px", padding: "6px" }}
//       />

//       <h3>Permissions</h3>
//       <label>
//         <input
//           type="checkbox"
//           checked={permissions.IsAdd}
//           onChange={(e) => setPermissions({ ...permissions, IsAdd: e.target.checked })}
//         /> Add
//       </label>
//       <br />
//       <label>
//         <input
//           type="checkbox"
//           checked={permissions.IsEdit}
//           onChange={(e) => setPermissions({ ...permissions, IsEdit: e.target.checked })}
//         /> Edit
//       </label>
//       <br />
//       <label>
//         <input
//           type="checkbox"
//           checked={permissions.IsDelete}
//           onChange={(e) => setPermissions({ ...permissions, IsDelete: e.target.checked })}
//         /> Delete
//       </label>
//       <br />
//       <label>
//         <input
//           type="checkbox"
//           checked={permissions.IsPrint}
//           onChange={(e) => setPermissions({ ...permissions, IsPrint: e.target.checked })}
//         /> Print
//       </label>
//       <br />

//       <button
//         onClick={handleSave}
//         style={{ marginTop: "15px", padding: "8px 12px", cursor: "pointer" }}
//       >
//         Save Level
//       </button>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import axios from "axios";

// export default function NewLevelFormWithPermissions() {
//   const [levelName, setLevelName] = useState("");
//   const [permissions, setPermissions] = useState({
//     IsAdd: false,
//     IsEdit: false,
//     IsDelete: false,
//     IsPrint: false
//   });

//   const handleSave = async () => {
//     if (!levelName.trim()) {
//       alert("Please enter Level Name");
//       return;
//     }

//     try {
//       const postData = {
//         levelName,
//         IsAdd: permissions.IsAdd ? 1 : 0,
//         IsEdit: permissions.IsEdit ? 1 : 0,
//         IsDelete: permissions.IsDelete ? 1 : 0,
//         IsPrint: permissions.IsPrint ? 1 : 0
//       };

//       await axios.post("http://localhost:5000/api/levels", postData);
//       alert("New level created with permissions!");
//       setLevelName("");
//       setPermissions({ IsAdd: false, IsEdit: false, IsDelete: false, IsPrint: false });
//     } catch (err) {
//       console.error(err);
//       alert("Error creating level");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         padding: "60px 80px",
//         background: "#f0f2f5",

//        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
//       }}
//     >
//       {/* Page Header */}
//       <div style={{ marginBottom: "40px" }}>
//         {/* Colored Back Button */}
//         <button
//           onClick={() => window.history.back()}
//           style={{
//             backgroundColor: "#007bff",
//             color: "#fff",
//             border: "none",
//             borderRadius: "8px",
//             padding: "8px 20px",
//             fontSize: "16px",
//             cursor: "pointer",
//             marginBottom: "15px",
           
//           }}
//           >
//           ⬅ Back
//         </button>

//         <h1 style={{ color: "#222", fontSize: "36px", margin: "10px 0" }}>
//           Create New Level
//         </h1>
//         <p style={{ color: "#666", fontSize: "18px" }}>
//           Define the level name and assign permissions for this role.
//         </p>
//       </div>

//       {/* Form Section */}
//       <div
//         style={{
//           background: "#f08fffff",
      

//           padding: "40px",
//           borderRadius: "12px",
//           boxShadow: "0 6px 30px rgba(0,0,0,0.1)"
//         }}
//       >
//         {/* Level Name */}
//         <div style={{ marginBottom: "35px" }}>
//           <label
//             style={{
//               display: "block",
//               marginBottom: "10px",
//               fontSize: "18px",
//               fontWeight: "500",
//               color: "#333"
//             }}
//           >
//             Level Name
//           </label>
//           <input
//             type="text"
//             value={levelName}
//             onChange={(e) => setLevelName(e.target.value)}
//             placeholder="Enter Level Name"
//             style={{
//               width: "100%",
//               padding: "16px",
//               fontSize: "16px",
//               borderRadius: "8px",
//               border: "1px solid #ccc",
//               outline: "none",
//               transition: "border-color 0.3s"
//             }}
//             onFocus={(e) => (e.target.style.borderColor = "#007bff")}
//             onBlur={(e) => (e.target.style.borderColor = "#ccc")}
//           />
//         </div>

//         {/* Permissions */}
//         <div style={{ marginBottom: "40px" }}>
//           <h2 style={{ fontSize: "22px", color: "#222", marginBottom: "20px" }}>
//             Permissions
//           </h2>
//           <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
//             {["IsAdd", "IsEdit", "IsDelete", "IsPrint"].map((perm) => (
//               <label
//                 key={perm}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   fontSize: "16px",
//                   color: "#555",
//                   cursor: "pointer",
//                   padding: "8px 12px",
//                   borderRadius: "8px",
//                   transition: "background 0.3s"
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
//               >
//                 <input
//                   type="checkbox"
//                   checked={permissions[perm]}
//                   onChange={(e) =>
//                     setPermissions({ ...permissions, [perm]: e.target.checked })
//                   }
//                   style={{
//                     width: "22px",
//                     height: "22px",
//                     marginRight: "10px",
//                     cursor: "pointer"
//                   }}
//                 />
//                 {perm.replace("Is", "")}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Save Button */}
//         <button
//           onClick={handleSave}
//           style={{
//             padding: "18px 36px",
//             fontSize: "18px",
//             backgroundColor: "#007bff",
//             color: "#fff",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//             transition: "background 0.3s"
//           }}
//           onMouseEnter={(e) => (e.target.style.backgroundColor = "#0069d9")}
//           onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
//         >
//           Save Level
//         </button>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import axios from "axios";

export default function NewLevelFormWithPermissions() {
  const [levelName, setLevelName] = useState("");
  const [permissions, setPermissions] = useState({
    IsAdd: false,
    IsEdit: false,
    IsDelete: false,
    IsPrint: false
  });

  const handleSave = async () => {
    if (!levelName.trim()) {
      alert("Please enter Level Name");
      return;
    }

    try {
      const postData = {
        levelName,
        IsAdd: permissions.IsAdd ? 1 : 0,
        IsEdit: permissions.IsEdit ? 1 : 0,
        IsDelete: permissions.IsDelete ? 1 : 0,
        IsPrint: permissions.IsPrint ? 1 : 0
      };

      await axios.post("http://localhost:5000/api/levels", postData);
      alert("New level created with permissions!");
      setLevelName("");
      setPermissions({
        IsAdd: false,
        IsEdit: false,
        IsDelete: false,
        IsPrint: false
      });
    } catch (err) {
      console.error(err);
      alert("Error creating level");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "50px 70px",
        background: "#f7f7f9",
        fontFamily: "'Segoe UI', Inter, sans-serif"
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "35px" }}>
        <button
          onClick={() => window.history.back()}
          style={{
            background: "transparent",
            color: "#6F2C91",
            border: "1px solid #6F2C91",
            borderRadius: "6px",
            padding: "6px 16px",
            fontSize: "14px",
            cursor: "pointer",
            marginBottom: "18px"
          }}
        >
          ← Back
        </button>

        <h1 style={{ fontSize: "34px", color: "#1a1a1a", marginBottom: "8px" }}>
          Create New Level
        </h1>
        <p style={{ fontSize: "16px", color: "#666" }}>
          Configure role level and assign access permissions
        </p>
      </div>

      {/* Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "40px",
          borderRadius: "10px",
          borderLeft: "6px solid #6F2C91",
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          maxWidth: "900px"
        }}
      >
        {/* Level Name */}
        <div style={{ marginBottom: "30px" }}>
          <label
            style={{
              fontSize: "15px",
              fontWeight: "600",
              color: "#333",
              display: "block",
              marginBottom: "8px"
            }}
          >
            Level Name
          </label>
          <input
            type="text"
            value={levelName}
            onChange={(e) => setLevelName(e.target.value)}
            placeholder="e.g. Admin, Manager"
            style={{
              width: "100%",
              padding: "14px",
              fontSize: "15px",
              borderRadius: "6px",
              border: "1px solid #dcdcdc",
              outline: "none"
            }}
            onFocus={(e) => (e.target.style.borderColor = "#6F2C91")}
            onBlur={(e) => (e.target.style.borderColor = "#dcdcdc")}
          />
        </div>

        {/* Permissions */}
        <div style={{ marginBottom: "35px" }}>
          <h3
            style={{
              fontSize: "18px",
              color: "#1a1a1a",
              marginBottom: "18px"
            }}
          >
            Permissions
          </h3>

          <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
            {["IsAdd", "IsEdit", "IsDelete", "IsPrint"].map((perm) => (
              <label
                key={perm}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "15px",
                  color: "#444",
                  cursor: "pointer"
                }}
              >
                <input
                  type="checkbox"
                  checked={permissions[perm]}
                  onChange={(e) =>
                    setPermissions({
                      ...permissions,
                      [perm]: e.target.checked
                    })
                  }
                  style={{
                    width: "18px",
                    height: "18px",
                    accentColor: "#6F2C91",
                    cursor: "pointer"
                  }}
                />
                {perm.replace("Is", "")}
              </label>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          style={{
            padding: "14px 34px",
            fontSize: "15px",
            background: "#6F2C91",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "500"
          }}
          onMouseEnter={(e) => (e.target.style.background = "#5a2375")}
          onMouseLeave={(e) => (e.target.style.background = "#6F2C91")}
        >
          Save Level
        </button>
      </div>
    </div>
  );
}

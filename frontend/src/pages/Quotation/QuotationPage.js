// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button
// } from "@mui/material";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("/api/quotations")
//       .then(res => res.json())
//       .then(data => setQuotations(data))
//       .catch(err => console.error("Error fetching quotations", err));
//   }, []);

//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//         <h2>Quotation List</h2>
//         <Button
//           variant="contained"
//           onClick={() => navigate("/sales/quotation/new")}
//         >
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Total</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map((q) => (
//                 <TableRow
//                   key={q.QuotationID}
//                   hover
//                   style={{ cursor: "pointer" }}
//                   onClick={() => navigate(`/sales/quotation/${q.QuotationID}`)}
//                 >
//                   <TableCell>{q.QuotationNo}</TableCell>
//                   <TableCell>{q.Date}</TableCell>
//                   <TableCell>{q.CustomerName}</TableCell>
//                   <TableCell>{q.Total}</TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={4} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Paper>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button
// } from "@mui/material";

// export default function QuotationTable() {
// const [quotations, setQuotations] = useState([]);
// const navigate = useNavigate();

// useEffect(() => {
//   fetch("/api/quotations")
//     .then(res => res.json())
//     .then(data => {
//       console.log("Quotations API response:", data);
//       // Ensure it's always an array
//       if (Array.isArray(data)) {
//         setQuotations(data);
//       } else if (data.recordset) {
//         setQuotations(data.recordset);
//       } else {
//         setQuotations([]);
//       }
//     })
//     .catch(err => console.error("Error fetching quotations", err));
// }, []);


//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//         <h2>Quotation List</h2>
//         <Button variant="contained" onClick={() => navigate("/sales/quotation/new")}>
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 500 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//             </TableRow>
//           </TableHead>
// <TableBody>
//   {quotations.map((q) => (
//     <TableRow
//       key={q.Id}  // use Id
//       hover
//       sx={{ cursor: "pointer" }}
//       onClick={() => navigate(`/sales/quotation/${q.Id}`)} // use Id
//     >
//       <TableCell>{q.QuotationNo}</TableCell>
//       <TableCell>{q.Date}</TableCell>
//       <TableCell>{q.CustomerName}</TableCell>
//       <TableCell>{q.AttnName}</TableCell>
//       <TableCell>{q.Ref}</TableCell>
//       <TableCell>{q.Enquiry}</TableCell>
//       <TableCell>{q.ProjectNumber}</TableCell>
//       <TableCell>{q.Currency}</TableCell>
//       <TableCell>{q.Total}</TableCell>
//       <TableCell>{q.FollowupNo}</TableCell>
//     </TableRow>
//   ))}

//   {quotations.length === 0 && (
//     <TableRow>
//       <TableCell colSpan={10} align="center">
//         No quotations found
//       </TableCell>
//     </TableRow>
//   )}
// </TableBody>

         
//         </Table>
//       </TableContainer>
//     </Paper>
//   );
// }






// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button
// } from "@mui/material";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("/api/quotations")
//       .then(res => res.json())
//       .then(data => {
//         console.log("Quotations API response:", data);
//         // Normalize data: use data.recordset if returned by MSSQL
//         if (Array.isArray(data)) {
//           setQuotations(data);
//         } else if (data.recordset) {
//           setQuotations(data.recordset);
//         } else {
//           setQuotations([]);
//         }
//       })
//       .catch(err => console.error("Error fetching quotations", err));
//   }, []);

//   // Utility to safely get field value or fallback
//   const getField = (row, field) => row[field] ?? "-";

//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//         <h2>Quotation List</h2>
//         <Button variant="contained" onClick={() => navigate("/sales/quotation/new")}>
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 500 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map((q) => (
//                 <TableRow
//                   key={q.Id}
//                   hover
//                   sx={{ cursor: "pointer" }}
//                   onClick={() => navigate(`/sales/quotation/${q.Id}`)}
//                 >
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{getField(q, "Date")}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell> {/* fallback */}
//                   <TableCell>{getField(q, "Attn")}</TableCell>     {/* fallback */}
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{getField(q, "Total")}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={10} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Paper>
//   );
// }








// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   useEffect(() => {
//     fetch("/api/quotations")
//       .then(res => res.json())
//       .then(data => {
//         console.log("Quotations API response:", data);
//         if (Array.isArray(data)) {
//           setQuotations(data);
//         } else if (data.recordset) {
//           setQuotations(data.recordset);
//         } else {
//           setQuotations([]);
//         }
//       })
//       .catch(err => console.error("Error fetching quotations", err));
//   }, []);

//   const getField = (row, field) => row[field] ?? "-";

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation(); // prevent row click
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setSelectedId(null);
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//     await fetch(`/api/quotations/${selectedId}`, {
//       method: "DELETE"
//     });

//     setQuotations(prev => prev.filter(q => q.Id !== selectedId));
//     handleMenuClose();
//   };

//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//         <h2>Quotation List</h2>
//         <Button variant="contained" onClick={() => navigate("/sales/quotation/new")}>
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 500 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map(q => (
//                 <TableRow
//                   key={q.Id}
//                   hover
//                   sx={{ cursor: "pointer" }}
//                  onClick={() => navigate(`/sales/quotation/${q.Id}`)}
//                 >
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{getField(q, "Date")}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell>
//                   <TableCell>{getField(q, "Attn")}</TableCell>
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{getField(q, "Total")}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>

//                   {/* ACTIONS */}
//                   <TableCell align="center">
//                     <IconButton onClick={(e) => handleMenuOpen(e, q.Id)}>
//                       <MoreVertIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={11} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* ACTION MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }





// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   // FETCH DATA
//   useEffect(() => {
//     fetch("/api/quotations")
//       .then(res => res.json())
//       .then(data => {
//         if (Array.isArray(data)) {
//           setQuotations(data);
//         } else if (data.recordset) {
//           setQuotations(data.recordset);
//         } else {
//           setQuotations([]);
//         }
//       })
//       .catch(err => console.error("Error fetching quotations", err));
//   }, []);

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation();
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//     await fetch(`/api/quotations/${selectedId}`, {
//       method: "DELETE",
//     });

//     setQuotations(prev => prev.filter(q => q.Id !== selectedId));
//     handleMenuClose();
//   };

//   const getField = (row, field) => row?.[field] ?? "-";

//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//         <h2>Quotation List</h2>
//         <Button
//           variant="contained"
//           onClick={() => navigate("/sales/quotation/new")}
//         >
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 500 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map(q => (
//                 <TableRow key={q.Id} hover>
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{getField(q, "Date")}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell>
//                   <TableCell>{getField(q, "Attn")}</TableCell>
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{getField(q, "Total")}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>

//                   {/* ACTION MENU */}
//                   <TableCell align="center">
//                     <IconButton onClick={(e) => handleMenuOpen(e, q.Id)}>
//                       <MoreVertIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={11} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/view/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }










// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   // FETCH DATA
//   useEffect(() => {
//     fetch("/api/quotations")
//       .then(res => res.json())
//       .then(data => {
//         if (Array.isArray(data)) {
//           setQuotations(data);
//         } else if (data.recordset) {
//           setQuotations(data.recordset);
//         } else {
//           setQuotations([]);
//         }
//       })
//       .catch(err => console.error("Error fetching quotations", err));
//   }, []);

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation();
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };
// const handleDelete = async () => {
//   if (!selectedId) return;

//   if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//   try {
//     const res = await fetch(`/api/quotations/${selectedId}`, {
//       method: "DELETE",
//     });

//     if (!res.ok) {
//       const err = await res.json();
//       alert(err.message || "Cannot delete quotation. It has items.");
//       return;
//     }

//     setQuotations(prev => prev.filter(q => q.Id !== selectedId));
//     handleMenuClose();
//   } catch (err) {
//     console.error(err);
//     alert("Delete failed");
//   }
// };


//   const getField = (row, field) => row?.[field] ?? "-";

//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//          <h2>Quotation List</h2> 


//         <Button
//           variant="contained"
//           onClick={() => navigate("/sales/quotation/new")}
//         >
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 500 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map(q => (
//                 <TableRow key={q.Id} hover>
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{getField(q, "Date")}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell>
//                   <TableCell>{getField(q, "Attn")}</TableCell>
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{getField(q, "Total")}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>

//                   {/* ACTION MENU */}
//                   <TableCell align="center">
//                     <IconButton onClick={(e) => handleMenuOpen(e, q.Id)}>
//                       <MoreVertIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={11} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/view/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }




//these is correct

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   // FETCH DATA
//   useEffect(() => {
//     fetch("/api/quotations")
//       .then(res => res.json())
//       .then(data => {
//         if (Array.isArray(data)) {
//           setQuotations(data);
//         } else if (data.recordset) {
//           setQuotations(data.recordset);
//         } else {
//           setQuotations([]);
//         }
//       })
//       .catch(err => console.error("Error fetching quotations", err));
//   }, []);

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation();
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//   };

//   const handleDelete = async () => {
//     if (!selectedId) return;

//     if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//     try {
//       const res = await fetch(`/api/quotations/${selectedId}`, {
//         method: "DELETE",
//       });

//       if (!res.ok) {
//         const err = await res.json();
//         alert(err.message || "Cannot delete quotation. It has items.");
//         return;
//       }

//       setQuotations(prev => prev.filter(q => q.Id !== selectedId));
//       handleMenuClose();
//     } catch (err) {
//       console.error(err);
//       alert("Delete failed");
//     }
//   };

//   const getField = (row, field) => row?.[field] ?? "-";

//   return (
//     <Paper sx={{ padding: 2 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
//         <h2>Quotation List</h2>
//         <Button
//           variant="contained"
//           onClick={() => navigate("/sales/quotation/new")}
//         >
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 500 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map(q => (
//                 <TableRow key={q.Id} hover>
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{getField(q, "Date")}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell>
//                   <TableCell>{getField(q, "Attn")}</TableCell>
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{getField(q, "Total")}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>

//                   {/* ACTION MENU */}
//                   <TableCell align="center">
//                     <IconButton onClick={(e) => handleMenuOpen(e, q.Id)}>
//                       <MoreVertIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={11} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/view/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }







// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem,
//   Tooltip
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   useEffect(() => {
//     fetch("/api/quotations")
//       .then((res) => res.json())
//       .then((data) => {
//         if (Array.isArray(data)) setQuotations(data);
//         else if (data.recordset) setQuotations(data.recordset);
//         else setQuotations([]);
//       })
//       .catch((err) => console.error("Error fetching quotations", err));
//   }, []);

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation();
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => setAnchorEl(null);

//   const handleDelete = async () => {
//     if (!selectedId) return;
//     if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//     try {
//       const res = await fetch(`/api/quotations/${selectedId}`, { method: "DELETE" });
//       if (!res.ok) {
//         const err = await res.json();
//         alert(err.message || "Cannot delete quotation. It has items.");
//         return;
//       }
//       setQuotations((prev) => prev.filter((q) => q.Id !== selectedId));
//       handleMenuClose();
//     } catch (err) {
//       console.error(err);
//       alert("Delete failed");
//     }
//   };

//   const getField = (row, field) => row?.[field] ?? "-";

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "-";
//     const date = new Date(dateStr);
//     return date.toLocaleDateString();
//   };

//   const formatCurrency = (value) => {
//     if (value === undefined || value === null) return "-";
//     return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);
//   };

//   return (
//     <Paper sx={{ padding: 3, borderRadius: 2, boxShadow: 3 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Quotation List</h2>
//         <Button variant="contained" color="primary" onClick={() => navigate("/sales/quotation/new")}>
//           + Add Quotation
//         </Button>
//       </div>

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 600, border: "1px solid #e0e0e0", borderRadius: 2 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {quotations.length > 0 ? (
//               quotations.map((q) => (
//                 <TableRow
//                   key={q.Id}
//                   hover
//                   sx={{
//                     "&:hover": { backgroundColor: "#f0f7ff" },
//                     cursor: "pointer"
//                   }}
//                 >
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{formatDate(getField(q, "Date"))}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell>
//                   <TableCell>{getField(q, "Attn")}</TableCell>
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{formatCurrency(getField(q, "Total"))}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>

//                   {/* ACTION MENU */}
//                   <TableCell align="center">
//                     <IconButton size="small" onClick={(e) => handleMenuOpen(e, q.Id)}>
//                       <MoreVertIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={11} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/view/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }





// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem,
//   TextField
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);
//   const [searchCustomer, setSearchCustomer] = useState("");

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   useEffect(() => {
//     fetch("/api/quotations")
//       .then((res) => res.json())
//       .then((data) => {
//         if (Array.isArray(data)) setQuotations(data);
//         else if (data.recordset) setQuotations(data.recordset);
//         else setQuotations([]);
//       })
//       .catch((err) => console.error("Error fetching quotations", err));
//   }, []);

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation();
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => setAnchorEl(null);

//   const handleDelete = async () => {
//     if (!selectedId) return;
//     if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//     try {
//       const res = await fetch(`/api/quotations/${selectedId}`, { method: "DELETE" });
//       if (!res.ok) {
//         const err = await res.json();
//         alert(err.message || "Cannot delete quotation. It has items.");
//         return;
//       }
//       setQuotations((prev) => prev.filter((q) => q.Id !== selectedId));
//       handleMenuClose();
//     } catch (err) {
//       console.error(err);
//       alert("Delete failed");
//     }
//   };

//   const getField = (row, field) => row?.[field] ?? "-";

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "-";
//     const date = new Date(dateStr);
//     return date.toLocaleDateString();
//   };

//   const formatCurrency = (value) => {
//     if (value === undefined || value === null) return "-";
//     return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);
//   };

//   // Filter quotations by customer
//   const filteredQuotations = quotations.filter((q) =>
//     getField(q, "Customer").toLowerCase().includes(searchCustomer.toLowerCase())
//   );

//   return (
//     <Paper sx={{ padding: 3, borderRadius: 2, boxShadow: 3 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Quotation List</h2>
//         <Button variant="contained" color="primary" onClick={() => navigate("/sales/quotation/new")}>
//           + Add Quotation
//         </Button>
//       </div>

//       {/* SEARCH */}
//       <TextField
//         label="Search by Customer"
//         variant="outlined"
//         size="small"
       
//         sx={{ mb: 2, width: 200}}
//         value={searchCustomer}
//         onChange={(e) => setSearchCustomer(e.target.value)}
//       />

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 600, border: "1px solid #e0e0e0", borderRadius: 2 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
//               <TableCell>Quotation No</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell>Customer</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Ref</TableCell>
//               <TableCell>Enquiry</TableCell>
//               <TableCell>Project No</TableCell>
//               <TableCell>Currency</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredQuotations.length > 0 ? (
//               filteredQuotations.map((q) => (
//                 <TableRow
//                   key={q.Id}
//                   hover
//                   sx={{ "&:hover": { backgroundColor: "#f0f7ff" }, cursor: "pointer" }}
//                 >
//                   <TableCell>{getField(q, "QuotationNo")}</TableCell>
//                   <TableCell>{formatDate(getField(q, "Date"))}</TableCell>
//                   <TableCell>{getField(q, "Customer")}</TableCell>
//                   <TableCell>{getField(q, "Attn")}</TableCell>
//                   <TableCell>{getField(q, "Ref")}</TableCell>
//                   <TableCell>{getField(q, "Enquiry")}</TableCell>
//                   <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//                   <TableCell>{getField(q, "Currency")}</TableCell>
//                   <TableCell>{formatCurrency(getField(q, "Total"))}</TableCell>
//                   <TableCell>{getField(q, "FollowupNo")}</TableCell>

//                   <TableCell align="center">
//                     <IconButton size="small" onClick={(e) => handleMenuOpen(e, q.Id)}>
//                       <MoreVertIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={11} align="center">
//                   No quotations found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/view/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }



// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Button,
//   IconButton,
//   Menu,
//   MenuItem,
//   TextField
// } from "@mui/material";

// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function QuotationTable() {
//   const [quotations, setQuotations] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);
//   const [searchCustomer, setSearchCustomer] = useState("");

//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   useEffect(() => {
//     fetch("/api/quotations")
//       .then((res) => res.json())
//       .then((data) => {
//         if (Array.isArray(data)) setQuotations(data);
//         else if (data.recordset) setQuotations(data.recordset);
//         else setQuotations([]);
//       })
//       .catch((err) => console.error("Error fetching quotations", err));
//   }, []);

//   const handleMenuOpen = (e, id) => {
//     e.stopPropagation();
//     setAnchorEl(e.currentTarget);
//     setSelectedId(id);
//   };

//   const handleMenuClose = () => setAnchorEl(null);

//   const handleDelete = async () => {
//     if (!selectedId) return;
//     if (!window.confirm("Are you sure you want to delete this quotation?")) return;

//     try {
//       const res = await fetch(`/api/quotations/${selectedId}`, { method: "DELETE" });
//       if (!res.ok) {
//         const err = await res.json();
//         alert(err.message || "Cannot delete quotation. It has items.");
//         return;
//       }
//       setQuotations((prev) => prev.filter((q) => q.Id !== selectedId));
//       handleMenuClose();
//     } catch (err) {
//       console.error(err);
//       alert("Delete failed");
//     }
//   };

//   const getField = (row, field) => row?.[field] ?? "-";

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "-";
//     const date = new Date(dateStr);
//     return date.toLocaleDateString();
//   };

//   const formatCurrency = (value) => {
//     if (value === undefined || value === null) return "-";
//     return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);
//   };

//   const filteredQuotations = quotations.filter((q) =>
//     getField(q, "Customer").toLowerCase().includes(searchCustomer.toLowerCase())
//   );

//   const headers = [
//     "Quotation No", "Date", "Customer", "Attn", "Ref",
//     "Enquiry", "Project No", "Currency", "Total", "Followup No", "Actions"
//   ];

//   return (
//     <Paper sx={{ padding: 3, borderRadius: 2, boxShadow: 3 }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Quotation List</h2>
//         <Button variant="contained" color="primary" onClick={() => navigate("/sales/quotation/new")}>
//           + Add Quotation
//         </Button>
//       </div>

//       {/* SEARCH */}
//       <TextField
//         label="Search by Customer"
//         variant="outlined"
//         size="small"
//         sx={{ mb: 2, width: 200 }}
//         value={searchCustomer}
//         onChange={(e) => setSearchCustomer(e.target.value)}
//       />

//       {/* TABLE */}
//       <TableContainer sx={{ maxHeight: 600, border: "1px solid #e0e0e0", borderRadius: 2 }}>
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               {headers.map((header) => (
//                 <TableCell
//                   key={header}
//                   sx={{
//                     fontWeight: "bold",
//                     backgroundColor: "#e3f2fd", // faint blue header
//                     color: "#000",
//                     position: "sticky",
//                     top: 0,
//                     zIndex: 1,
//                   }}
//                   align={header === "Actions" ? "center" : "left"}
//                 >
//                   {header}
//                 </TableCell>
//               ))}
//             </TableRow>
//           </TableHead>
// <TableBody>
//   {filteredQuotations.length > 0 ? (
//     filteredQuotations.map((q) => (
//       <TableRow
//         key={q.Id}
//         hover
//         sx={{
//           backgroundColor: "#ffffff", // same color for all rows
//           "&:hover": { backgroundColor: "#f0f7ff" }, // hover effect
//           cursor: "pointer"
//         }}
//       >
//         <TableCell>{getField(q, "QuotationNo")}</TableCell>
//         <TableCell>{formatDate(getField(q, "Date"))}</TableCell>
//         <TableCell>{getField(q, "Customer")}</TableCell>
//         <TableCell>{getField(q, "Attn")}</TableCell>
//         <TableCell>{getField(q, "Ref")}</TableCell>
//         <TableCell>{getField(q, "Enquiry")}</TableCell>
//         <TableCell>{getField(q, "ProjectNumber")}</TableCell>
//         <TableCell>{getField(q, "Currency")}</TableCell>
//         <TableCell>{formatCurrency(getField(q, "Total"))}</TableCell>
//         <TableCell>{getField(q, "FollowupNo")}</TableCell>
//         <TableCell align="center">
//           <IconButton size="small" onClick={(e) => handleMenuOpen(e, q.Id)}>
//             <MoreVertIcon />
//           </IconButton>
//         </TableCell>
//       </TableRow>
//     ))
//   ) : (
//     <TableRow>
//       <TableCell colSpan={11} align="center">
//         No quotations found
//       </TableCell>
//     </TableRow>
//   )}
// </TableBody>

//         </Table>
//       </TableContainer>

//       {/* MENU */}
//       <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/view/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <VisibilityIcon fontSize="small" sx={{ mr: 1 }} />
//           View
//         </MenuItem>

//         <MenuItem
//           onClick={() => {
//             navigate(`/sales/quotation/edit/${selectedId}`);
//             handleMenuClose();
//           }}
//         >
//           <EditIcon fontSize="small" sx={{ mr: 1 }} />
//           Edit
//         </MenuItem>

//         <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
//           <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
//           Delete
//         </MenuItem>
//       </Menu>
//     </Paper>
//   );
// }




import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Checkbox,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function QuotationTable() {
  const [quotations, setQuotations] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [searchCustomer, setSearchCustomer] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);

  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  useEffect(() => {
    fetch("/api/quotations")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setQuotations(data);
        else if (data.recordset) setQuotations(data.recordset);
        else setQuotations([]);
      })
      .catch((err) => console.error("Error fetching quotations", err));
  }, []);

  const handleMenuOpen = (e, id) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    setSelectedId(id);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleDelete = async () => {
    if (!selectedId) return;
    if (!window.confirm("Are you sure you want to delete this quotation?")) return;

    try {
      const res = await fetch(`/api/quotations/${selectedId}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message || "Cannot delete quotation. It has items.");
        return;
      }
      setQuotations((prev) => prev.filter((q) => q.Id !== selectedId));
      handleMenuClose();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const getField = (row, field) => row?.[field] ?? "-";

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return "-";
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);
  };

  const filteredQuotations = quotations.filter((q) =>
    getField(q, "Customer").toLowerCase().includes(searchCustomer.toLowerCase())
  );

  const headers = [
    "Quotation No", "Date", "Customer", "Attn", "Ref",
    "Enquiry", "Project No", "Currency", "Total", "Followup No", "Actions"
  ];

  // Checkbox selection
  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(filteredQuotations.map((q) => q.Id));
    } else {
      setSelectedRows([]);
    }
  };

  // Export selected to Excel
  const exportSelected = () => {
    if (selectedRows.length === 0) {
      alert("Please select at least one row to export");
      return;
    }
    const rowsToExport = filteredQuotations.filter((q) =>
      selectedRows.includes(q.Id)
    );

    const worksheet = XLSX.utils.json_to_sheet(rowsToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Quotations");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "quotations.xlsx");
  };

  return (
    <Paper sx={{ padding: 3, borderRadius: 2, boxShadow: 3 }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2>Quotation List</h2>
        <div>
          <Button variant="contained" color="secondary" onClick={exportSelected} sx={{ mr: 2 }}>
            Export Selected
          </Button>
          <Button variant="contained" color="primary" onClick={() => navigate("/sales/quotation/new")}>
            + Add Quotation
          </Button>
        </div>
      </div>

      {/* SEARCH */}
      <TextField
        label="Search by Customer"
        variant="outlined"
        size="small"
        sx={{ mb: 2, width: 200 }}
        value={searchCustomer}
        onChange={(e) => setSearchCustomer(e.target.value)}
      />

      {/* TABLE */}
      <TableContainer sx={{ maxHeight: 600, border: "1px solid #e0e0e0", borderRadius: 2 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedRows.length === filteredQuotations.length && filteredQuotations.length > 0}
                  indeterminate={selectedRows.length > 0 && selectedRows.length < filteredQuotations.length}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </TableCell>
              {headers.map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    fontWeight: "bold",
                    backgroundColor: "#e3f2fd", // faint blue header
                    color: "#000",
                    position: "sticky",
                    top: 0,
                    zIndex: 1,
                  }}
                  align={header === "Actions" ? "center" : "left"}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredQuotations.length > 0 ? (
              filteredQuotations.map((q) => (
                <TableRow
                  key={q.Id}
                  hover
                  sx={{
                    backgroundColor: "#ffffff", // same color for all rows
                    "&:hover": { backgroundColor: "#f0f7ff" }, // hover effect
                    cursor: "pointer"
                  }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedRows.includes(q.Id)}
                      onChange={() => handleSelectRow(q.Id)}
                    />
                  </TableCell>
                  <TableCell>{getField(q, "QuotationNo")}</TableCell>
                  <TableCell>{formatDate(getField(q, "Date"))}</TableCell>
                  <TableCell>{getField(q, "Customer")}</TableCell>
                  <TableCell>{getField(q, "Attn")}</TableCell>
                  <TableCell>{getField(q, "Ref")}</TableCell>
                  <TableCell>{getField(q, "Enquiry")}</TableCell>
                  <TableCell>{getField(q, "ProjectNumber")}</TableCell>
                  <TableCell>{getField(q, "Currency")}</TableCell>
                  <TableCell>{formatCurrency(getField(q, "Total"))}</TableCell>
                  <TableCell>{getField(q, "FollowupNo")}</TableCell>
                  <TableCell align="center">
                    <IconButton size="small" onClick={(e) => handleMenuOpen(e, q.Id)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={12} align="center">
                  No quotations found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* MENU */}
      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        <MenuItem
          onClick={() => {
            navigate(`/sales/quotation/view/${selectedId}`);
            handleMenuClose();
          }}
        >
          <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View
        </MenuItem>

        <MenuItem
          onClick={() => {
            navigate(`/sales/quotation/edit/${selectedId}`);
            handleMenuClose();
          }}
        >
          <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit
        </MenuItem>

        <MenuItem onClick={handleDelete} sx={{ color: "red" }}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>
    </Paper>
  );
}

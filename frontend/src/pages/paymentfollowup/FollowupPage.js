
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useNavigate } from "react-router-dom";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const navigate = useNavigate();

//   const fetchFollowups = () => {
//     axios.get("http://localhost:5000/api/followups")
//       .then(res => setFollowups(res.data))
//       .catch(err => console.error(err));
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     axios.delete(`http://localhost:5000/api/followups/${id}`)
//       .then(() => fetchFollowups())
//       .catch(err => console.error(err));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           color="primary"
//           onClick={() => navigate("/sales/payment-followup/new")}
//         >
//           Add Followup
//         </Button>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {followups.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => (
//                 <TableRow key={f.followup_id}>
//                   <TableCell>{f.FollowupNo}</TableCell>
//                   <TableCell>{f.account_name}</TableCell>
//                   <TableCell>{f.followup_date}</TableCell>
//                   <TableCell>{f.next_followup_date}</TableCell>
//                   <TableCell>{f.attn}</TableCell>
//                   <TableCell>{f.notes}</TableCell>
//                   <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                   <TableCell>
//                     <IconButton onClick={() => navigate(`/sales/payment-followup/edit/${f.FollowupNo}`)}>
//                       <EditIcon color="primary"/>
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(f.FollowupNo)}>
//                       <DeleteIcon color="error"/>
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={followups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useNavigate } from "react-router-dom";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const navigate = useNavigate();

//   // Fetch followups from backend
//   const fetchFollowups = () => {
//     axios.get("http://localhost:5000/api/followups")
//       .then(res => setFollowups(res.data))
//       .catch(err => console.error(err));
//   };

  

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     axios.delete(`http://localhost:5000/api/followups/${id}`)
//       .then(() => fetchFollowups())
//       .catch(err => console.error(err));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           color="primary"
//           onClick={() => navigate("/sales/payment-followup/new")}
//         >
//           Add Followup
//         </Button>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {followups.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => (
//                 <TableRow key={f.FollowupNo}>
//                   {/* Display followup number from backend */}
//                   <TableCell>{f.FollowupNo}</TableCell>
//                   <TableCell>{f.account_name}</TableCell>
//                   <TableCell>{f.followup_date}</TableCell>
//                   <TableCell>{f.next_followup_date}</TableCell>
//                   <TableCell>{f.attn}</TableCell>
//                   <TableCell>{f.notes}</TableCell>
//                   <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                   <TableCell>
//                     <IconButton onClick={() => navigate(`/sales/payment-followup/edit/${f.FollowupNo}`)}>
//                       <EditIcon color="primary"/>
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(f.FollowupNo)}>
//                       <DeleteIcon color="error"/>
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={followups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useNavigate } from "react-router-dom";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const navigate = useNavigate();

//   const fetchFollowups = () => {
//     axios.get("http://localhost:5000/api/followups")
//       .then(res => setFollowups(res.data))
//       .catch(err => console.error(err));
//   };

//   useEffect(() => { fetchFollowups(); }, []);

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete?")) return;
//     axios.delete(`http://localhost:5000/api/followups/${id}`)
//       .then(() => fetchFollowups())
//       .catch(err => console.error(err));
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           color="primary"
//           onClick={() => navigate("/sales/payment-followup/new")}
//         >Add Followup</Button>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {followups.slice(page*rowsPerPage, page*rowsPerPage+rowsPerPage).map(f => (
//               <TableRow key={f.followup_id}>
//                 <TableCell>{f.followup_id}</TableCell>
//                 <TableCell>{f.account_name}</TableCell>
//                 <TableCell>{f.followup_date}</TableCell>
//                 <TableCell>{f.next_followup_date}</TableCell>
//                 <TableCell>{f.attn}</TableCell>
//                 <TableCell>{f.notes}</TableCell>
//                 <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                 <TableCell>
//                   <IconButton onClick={() => navigate(`/sales/payment-followup/${f.followup_id}`)}>
//                     <EditIcon color="primary"/>
//                   </IconButton>
//                   <IconButton onClick={() => handleDelete(f.followup_id)}>
//                     <DeleteIcon color="error"/>
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={followups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useNavigate } from "react-router-dom";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const navigate = useNavigate();

//   const fetchFollowups = () => {
//     axios.get("http://localhost:5000/api/followups")
//       .then(res => setFollowups(res.data))
//       .catch(err => console.error(err));
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     axios.delete(`http://localhost:5000/api/followups/${id}`)
//       .then(() => fetchFollowups())
//       .catch(err => console.error(err));
//   };

//   const filteredFollowups = followups.filter(f => 
//     f.account_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     f.attn.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     f.notes.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div style={{ padding: "20px" }}>
//       {/* Header and Add button */}
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2 style={{ margin: 0 }}>Payment Followups</h2>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           color="primary"
//           onClick={() => navigate("/sales/payment-followup/new")}
//         >
//           Add Followup
//         </Button>
//       </div>

//       {/* Search bar */}
//       <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 15 }}>
//         <TextField
//           label="Search by Account, Attn, or Notes"
//           variant="outlined"
//           size="small"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           style={{ width: 300 }}
//         />
//       </div>

//       {/* Table */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => (
//                 <TableRow key={f.FollowupNo}>
//                   <TableCell>{f.FollowupNo}</TableCell>
//                   <TableCell>{f.account_name}</TableCell>
//                   <TableCell>{f.followup_date}</TableCell>
//                   <TableCell>{f.next_followup_date}</TableCell>
//                   <TableCell>{f.attn}</TableCell>
//                   <TableCell>{f.notes}</TableCell>
//                   <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                   <TableCell>
//                     <IconButton onClick={() => navigate(`/sales/payment-followup/edit/${f.FollowupNo}`)}>
//                       <EditIcon color="primary"/>
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(f.FollowupNo)}>
//                       <DeleteIcon color="error"/>
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Pagination */}
//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [filteredFollowups, setFilteredFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // Fetch followups
//   const fetchFollowups = () => {
//     axios.get("http://localhost:5000/api/followups")
//       .then(res => {
//         setFollowups(res.data);
//         setFilteredFollowups(res.data);
//       })
//       .catch(err => console.error(err));
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   // Search filter
//   useEffect(() => {
//     const filtered = followups.filter(f =>
//       f.account_name.toLowerCase().includes(search.toLowerCase()) ||
//       (f.attn && f.attn.toLowerCase().includes(search.toLowerCase())) ||
//       (f.notes && f.notes.toLowerCase().includes(search.toLowerCase()))
//     );
//     setFilteredFollowups(filtered);
//     setPage(0);
//   }, [search, followups]);

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     axios.delete(`http://localhost:5000/api/followups/${id}`)
//       .then(() => fetchFollowups())
//       .catch(err => console.error(err));
//   };

//   // Export to Excel
//   const exportToExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(filteredFollowups);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Followups");
//     XLSX.writeFile(wb, "PaymentFollowups.xlsx");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <div>
//           <TextField
//             placeholder="Search..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             size="small"
//             style={{ marginRight: 10 }}
//           />
//           <Button variant="contained" color="success" onClick={exportToExcel}>
//             Export Excel
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             color="primary"
//             style={{ marginLeft: 10 }}
//             onClick={() => navigate("/sales/payment-followup/new")}
//           >
//             Add Followup
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => (
//                 <TableRow key={f.FollowupNo}>
//                   <TableCell>{f.FollowupNo}</TableCell>
//                   <TableCell>{f.account_name}</TableCell>
//                   <TableCell>{f.followup_date}</TableCell>
//                   <TableCell>{f.next_followup_date}</TableCell>
//                   <TableCell>{f.attn}</TableCell>
//                   <TableCell>{f.notes}</TableCell>
//                   <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                   <TableCell>
//                     <IconButton onClick={() => navigate(`/sales/payment-followup/edit/${f.FollowupNo}`)}>
//                       <EditIcon color="primary" />
//                     </IconButton>
//                     <IconButton onClick={() => handleDelete(f.FollowupNo)}>
//                       <DeleteIcon color="error" />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }




// these is correct

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [filteredFollowups, setFilteredFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   // Fetch followups
//   const fetchFollowups = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/followups");
//       if (Array.isArray(res.data)) {
//         setFollowups(res.data);
//         setFilteredFollowups(res.data);
//       } else {
//         console.error("API returned invalid data:", res.data);
//         setFollowups([]);
//         setFilteredFollowups([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch followups:", err);
//     }
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   // Search filter
//   useEffect(() => {
//     const filtered = followups.filter(f =>
//       f.account_name?.toLowerCase().includes(search.toLowerCase()) ||
//       f.attn?.toLowerCase().includes(search.toLowerCase()) ||
//       f.notes?.toLowerCase().includes(search.toLowerCase())
//     );
//     setFilteredFollowups(filtered);
//     setPage(0);
//   }, [search, followups]);

//   // Delete followup
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/followups/${id}`);
//       fetchFollowups(); // refresh table
//     } catch (err) {
//       console.error("Failed to delete followup:", err);
//       alert("Delete failed. Please try again.");
//     }
//   };

//   // Export to Excel
//   const exportToExcel = () => {
//     if (!filteredFollowups.length) {
//       alert("No data to export");
//       return;
//     }
//     const ws = XLSX.utils.json_to_sheet(filteredFollowups);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Followups");
//     XLSX.writeFile(wb, "PaymentFollowups.xlsx");
//   };

//   // Helper to get a valid key (depends on your API)
//   const getFollowupId = (f) => f.FollowupNo || f.id || f.followup_no;

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <div>
//           <TextField
//             placeholder="Search..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             size="small"
//             style={{ marginRight: 10 }}
//           />
//           <Button variant="contained" color="success" onClick={exportToExcel}>
//             Export Excel
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             color="primary"
//             style={{ marginLeft: 10 }}
//             onClick={() => navigate("/sales/payment-followup/new")}
//           >
//             Add Followup
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => {
//                 const id = getFollowupId(f);
//                 return (
//                   <TableRow key={id}>
//                     <TableCell>{f.FollowupNo}</TableCell>
//                     <TableCell>{f.account_name}</TableCell>
//                     <TableCell>{f.followup_date}</TableCell>
//                     <TableCell>{f.next_followup_date}</TableCell>
//                     <TableCell>{f.attn}</TableCell>
//                     <TableCell>{f.notes}</TableCell>
//                     <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                     <TableCell>
//                       <IconButton
//                         onClick={() => navigate(`/sales/payment-followup/edit/${id}`)}
//                       >
//                         <EditIcon color="primary" />
//                       </IconButton>
//                       <IconButton
//                         onClick={() => handleDelete(id)}
//                       >
//                         <DeleteIcon color="error" />
//                       </IconButton>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }






// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField, Menu, MenuItem
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [filteredFollowups, setFilteredFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuRow, setMenuRow] = useState(null);
//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   // Fetch followups
//   const fetchFollowups = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/followups");
//       if (Array.isArray(res.data)) {
//         setFollowups(res.data);
//         setFilteredFollowups(res.data);
//       } else {
//         setFollowups([]);
//         setFilteredFollowups([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch followups:", err);
//     }
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   // Search filter
//   useEffect(() => {
//     const filtered = followups.filter(f =>
//       f.account_name?.toLowerCase().includes(search.toLowerCase()) ||
//       f.attn?.toLowerCase().includes(search.toLowerCase()) ||
//       f.notes?.toLowerCase().includes(search.toLowerCase())
//     );
//     setFilteredFollowups(filtered);
//     setPage(0);
//   }, [search, followups]);

//   // Delete followup
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/followups/${id}`);
//       fetchFollowups();
//     } catch (err) {
//       console.error("Failed to delete followup:", err);
//       alert("Delete failed. Please try again.");
//     }
//   };

//   // Export to Excel
//   const exportToExcel = () => {
//     if (!filteredFollowups.length) {
//       alert("No data to export");
//       return;
//     }
//     const ws = XLSX.utils.json_to_sheet(filteredFollowups);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Followups");
//     XLSX.writeFile(wb, "PaymentFollowups.xlsx");
//   };

//   // Three-dot menu handlers
//   const handleMenuClick = (event, row) => {
//     setAnchorEl(event.currentTarget);
//     setMenuRow(row);
//   };
//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setMenuRow(null);
//   };

//   const getFollowupId = (f) => f.followup_id;

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <div>
//           <TextField
//             placeholder="Search..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             size="small"
//             style={{ marginRight: 10 }}
//           />
//           <Button variant="contained" color="success" onClick={exportToExcel}>
//             Export Excel
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             color="primary"
//             style={{ marginLeft: 10 }}
//             onClick={() => navigate("/sales/payment-followup/new")}
//           >
//             Add Followup
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups
//               .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => {
//                 const id = getFollowupId(f);
//                 return (
//                   <TableRow key={id}>
//                     <TableCell>{f.FollowupNo}</TableCell>
//                     <TableCell>{f.account_name}</TableCell>
//                     <TableCell>{f.followup_date}</TableCell>
//                     <TableCell>{f.next_followup_date}</TableCell>
//                     <TableCell>{f.attn}</TableCell>
//                     <TableCell>{f.notes}</TableCell>
//                     <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                     <TableCell>
//                       <IconButton onClick={(e) => handleMenuClick(e, f)}>
//                         <MoreVertIcon />
//                       </IconButton>
//                       <Menu
//                         anchorEl={anchorEl}
//                         open={open && menuRow?.followup_id === id}
//                         onClose={handleMenuClose}
//                       >
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/view/${id}`); handleMenuClose(); }}>
//                           <VisibilityIcon fontSize="small" style={{ marginRight: 8 }} />
//                           View
//                         </MenuItem>
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/edit/${id}`); handleMenuClose(); }}>
//                           <EditIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Edit
//                         </MenuItem>
//                         <MenuItem onClick={() => { handleDelete(id); handleMenuClose(); }}>
//                           <DeleteIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Delete
//                         </MenuItem>
//                       </Menu>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField, Menu, MenuItem
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [filteredFollowups, setFilteredFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuRow, setMenuRow] = useState(null);
//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   // Fetch followups
//   const fetchFollowups = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/followups");
//       if (Array.isArray(res.data)) {
//         setFollowups(res.data);
//         setFilteredFollowups(res.data);
//       } else {
//         setFollowups([]);
//         setFilteredFollowups([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch followups:", err);
//     }
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   // Search filter
//   useEffect(() => {
//     const filtered = followups.filter(f =>
//       f.account_name?.toLowerCase().includes(search.toLowerCase()) ||
//       f.attn?.toLowerCase().includes(search.toLowerCase()) ||
//       f.notes?.toLowerCase().includes(search.toLowerCase())
//     );
//     setFilteredFollowups(filtered);
//     setPage(0);
//   }, [search, followups]);

//   // Delete followup
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/followups/${id}`);
//       fetchFollowups();
//     } catch (err) {
//       console.error("Failed to delete followup:", err);
//       alert("Delete failed. Please try again.");
//     }
//   };

//   // Export to Excel
//   const exportToExcel = () => {
//     if (!filteredFollowups.length) {
//       alert("No data to export");
//       return;
//     }
//     const ws = XLSX.utils.json_to_sheet(filteredFollowups);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Followups");
//     XLSX.writeFile(wb, "PaymentFollowups.xlsx");
//   };

//   // Three-dot menu handlers
//   const handleMenuClick = (event, row) => {
//     setAnchorEl(event.currentTarget);
//     setMenuRow(row);
//   };
//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setMenuRow(null);
//   };

//   const getFollowupId = (f) => f.followup_id;

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <div>
//           <TextField
//             placeholder="Search..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             size="small"
//             style={{ marginRight: 10 }}
//           />
//           <Button variant="contained" color="success" onClick={exportToExcel}>
//             Export Excel
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             color="primary"
//             style={{ marginLeft: 10 }}
//             onClick={() => navigate("/sales/payment-followup/new")}
//           >
//             Add Followup
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups
//               .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => {
//                 const id = getFollowupId(f);
//                 return (
//                   <TableRow key={id}>
//                     <TableCell>{f.FollowupNo}</TableCell>
//                     <TableCell>{f.account_name}</TableCell>
//                     <TableCell>{f.followup_date}</TableCell>
//                     <TableCell>{f.next_followup_date}</TableCell>
//                     <TableCell>{f.attn}</TableCell>
//                     <TableCell>{f.notes}</TableCell>
//                     <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                     <TableCell>
//                       <IconButton onClick={(e) => handleMenuClick(e, f)}>
//                         <MoreVertIcon />
//                       </IconButton>
//                       <Menu
//                         anchorEl={anchorEl}
//                         open={open && menuRow?.followup_id === id}
//                         onClose={handleMenuClose}
//                       >
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/view/${id}`); handleMenuClose(); }}>
//                           <VisibilityIcon fontSize="small" style={{ marginRight: 8 }} />
//                           View
//                         </MenuItem>
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/edit/${id}`); handleMenuClose(); }}>
//                           <EditIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Edit
//                         </MenuItem>
//                         <MenuItem onClick={() => { handleDelete(id); handleMenuClose(); }}>
//                           <DeleteIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Delete
//                         </MenuItem>
//                       </Menu>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }





// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField, Menu, MenuItem
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [filteredFollowups, setFilteredFollowups] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuRow, setMenuRow] = useState(null);
//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   // Fetch followups
//   const fetchFollowups = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/followups");
//       if (Array.isArray(res.data)) {
//         setFollowups(res.data);
//         setFilteredFollowups(res.data);
//       } else {
//         setFollowups([]);
//         setFilteredFollowups([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch followups:", err);
//     }
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   // Search filter
//   useEffect(() => {
//     const filtered = followups.filter(f =>
//       f.account_name?.toLowerCase().includes(search.toLowerCase()) ||
//       f.attn?.toLowerCase().includes(search.toLowerCase()) ||
//       f.notes?.toLowerCase().includes(search.toLowerCase())
//     );
//     setFilteredFollowups(filtered);
//     setPage(0);
//   }, [search, followups]);

//   // Delete followup
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/followups/${id}`);
//       fetchFollowups();
//     } catch (err) {
//       console.error("Failed to delete followup:", err);
//       alert("Delete failed. Please try again.");
//     }
//   };

//   // Export to Excel
//   const exportToExcel = () => {
//     if (!filteredFollowups.length) {
//       alert("No data to export");
//       return;
//     }
//     const ws = XLSX.utils.json_to_sheet(filteredFollowups);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Followups");
//     XLSX.writeFile(wb, "PaymentFollowups.xlsx");
//   };

//   // Three-dot menu handlers
//   const handleMenuClick = (event, row) => {
//     setAnchorEl(event.currentTarget);
//     setMenuRow(row);
//   };
//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setMenuRow(null);
//   };

//   const getFollowupId = (f) => f.followup_id;

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <div>
//           <TextField
//             placeholder="Search..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             size="small"
//             style={{ marginRight: 10 }}
//           />
//           <Button variant="contained" color="success" onClick={exportToExcel}>
//             Export Excel
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             color="primary"
//             style={{ marginLeft: 10 }}
//             onClick={() => navigate("/sales/payment-followup/new")}
//           >
//             Add Followup
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups
//               .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => {
//                 const id = getFollowupId(f);
//                 return (
//                   <TableRow key={id}>
//                     <TableCell>{f.FollowupNo}</TableCell>
//                     <TableCell>{f.account_name}</TableCell>
//                     <TableCell>{f.followup_date}</TableCell>
//                     <TableCell>{f.next_followup_date}</TableCell>
//                     <TableCell>{f.attn}</TableCell>
//                     <TableCell>{f.notes}</TableCell>
//                     <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                     <TableCell>
//                       <IconButton onClick={(e) => handleMenuClick(e, f)}>
//                         <MoreVertIcon />
//                       </IconButton>
//                       <Menu
//                         anchorEl={anchorEl}
//                         open={open && menuRow?.followup_id === id}
//                         onClose={handleMenuClose}
//                       >
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/view/${id}`); handleMenuClose(); }}>
//                           <VisibilityIcon fontSize="small" style={{ marginRight: 8 }} />
//                           View
//                         </MenuItem>
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/edit/${id}`); handleMenuClose(); }}>
//                           <EditIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Edit
//                         </MenuItem>
//                         <MenuItem onClick={() => { handleDelete(id); handleMenuClose(); }}>
//                           <DeleteIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Delete
//                         </MenuItem>
//                       </Menu>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table, TableHead, TableBody, TableRow, TableCell,
//   TableContainer, Paper, Button, IconButton, TablePagination,
//   TextField, Menu, MenuItem, Checkbox
// } from "@mui/material";
// import AddIcon from '@mui/icons-material/Add';
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";

// export default function FollowupPage() {
//   const [followups, setFollowups] = useState([]);
//   const [filteredFollowups, setFilteredFollowups] = useState([]);
//   const [selectedRows, setSelectedRows] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [search, setSearch] = useState("");
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuRow, setMenuRow] = useState(null);
//   const navigate = useNavigate();
//   const open = Boolean(anchorEl);

//   const fetchFollowups = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/followups");
//       if (Array.isArray(res.data)) {
//         setFollowups(res.data);
//         setFilteredFollowups(res.data);
//       } else {
//         setFollowups([]);
//         setFilteredFollowups([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch followups:", err);
//     }
//   };

//   useEffect(() => {
//     fetchFollowups();
//   }, []);

//   useEffect(() => {
//     const filtered = followups.filter(f =>
//       f.account_name?.toLowerCase().includes(search.toLowerCase()) ||
//       f.attn?.toLowerCase().includes(search.toLowerCase()) ||
//       f.notes?.toLowerCase().includes(search.toLowerCase())
//     );
//     setFilteredFollowups(filtered);
//     setPage(0);
//   }, [search, followups]);

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this followup?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/followups/${id}`);
//       fetchFollowups();
//       setSelectedRows(prev => prev.filter(rowId => rowId !== id));
//     } catch (err) {
//       console.error("Failed to delete followup:", err);
//       alert("Delete failed. Please try again.");
//     }
//   };

//   // Checkbox selection
//   const handleSelectRow = (id) => {
//     setSelectedRows(prev =>
//       prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
//     );
//   };

//   const handleSelectAll = (e) => {
//     if (e.target.checked) {
//       const allIds = filteredFollowups.map(f => f.followup_id);
//       setSelectedRows(allIds);
//     } else {
//       setSelectedRows([]);
//     }
//   };

//   // Export selected rows to Excel
//   const exportSelected = () => {
//     if (selectedRows.length === 0) {
//       alert("Please select at least one row to export");
//       return;
//     }
//     const rowsToExport = filteredFollowups.filter(f =>
//       selectedRows.includes(f.followup_id)
//     );
//     const formattedData = rowsToExport.map(f => ({
//       "Followup No": f.FollowupNo,
//       "Account Name": f.account_name,
//       "Followup Date": f.followup_date,
//       "Next Followup": f.next_followup_date,
//       "Attn": f.attn,
//       "Notes": f.notes,
//       "No Followup": f.no_followup_required ? "Yes" : "No"
//     }));
//     const ws = XLSX.utils.json_to_sheet(formattedData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Followups");
//     XLSX.writeFile(wb, "SelectedFollowups.xlsx");
//   };

//   const getFollowupId = (f) => f.followup_id;

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
//         <h2>Payment Followups</h2>
//         <div>
//           <TextField
//             placeholder="Search..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             size="small"
//             style={{ marginRight: 10 }}
//           />
//           <Button variant="contained" color="success" onClick={exportSelected}>
//             Export Selected
//           </Button>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             color="primary"
//             style={{ marginLeft: 10 }}
//             onClick={() => navigate("/sales/payment-followup/new")}
//           >
//             Add Followup
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell padding="checkbox">
//                 <Checkbox
//                   checked={selectedRows.length === filteredFollowups.length && filteredFollowups.length > 0}
//                   onChange={handleSelectAll}
//                 />
//               </TableCell>
//               <TableCell>Followup No</TableCell>
//               <TableCell>Account Name</TableCell>
//               <TableCell>Followup Date</TableCell>
//               <TableCell>Next Followup</TableCell>
//               <TableCell>Attn</TableCell>
//               <TableCell>Notes</TableCell>
//               <TableCell>No Followup</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredFollowups
//               .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//               .map(f => {
//                 const id = getFollowupId(f);
//                 return (
//                   <TableRow key={id} hover>
//                     <TableCell padding="checkbox">
//                       <Checkbox
//                         checked={selectedRows.includes(id)}
//                         onChange={() => handleSelectRow(id)}
//                       />
//                     </TableCell>
//                     <TableCell>{f.FollowupNo}</TableCell>
//                     <TableCell>{f.account_name}</TableCell>
//                     <TableCell>{f.followup_date}</TableCell>
//                     <TableCell>{f.next_followup_date}</TableCell>
//                     <TableCell>{f.attn}</TableCell>
//                     <TableCell>{f.notes}</TableCell>
//                     <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
//                     <TableCell>
//                       <IconButton onClick={(e) => { setAnchorEl(e.currentTarget); setMenuRow(f); }}>
//                         <MoreVertIcon />
//                       </IconButton>
//                       <Menu
//                         anchorEl={anchorEl}
//                         open={open && menuRow?.followup_id === id}
//                         onClose={() => { setAnchorEl(null); setMenuRow(null); }}
//                       >
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/view/${id}`); setAnchorEl(null); setMenuRow(null); }}>
//                           <VisibilityIcon fontSize="small" style={{ marginRight: 8 }} />
//                           View
//                         </MenuItem>
//                         <MenuItem onClick={() => { navigate(`/sales/payment-followup/edit/${id}`); setAnchorEl(null); setMenuRow(null); }}>
//                           <EditIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Edit
//                         </MenuItem>
//                         <MenuItem onClick={() => { handleDelete(id); setAnchorEl(null); setMenuRow(null); }}>
//                           <DeleteIcon fontSize="small" style={{ marginRight: 8 }} />
//                           Delete
//                         </MenuItem>
//                       </Menu>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <TablePagination
//         component="div"
//         count={filteredFollowups.length}
//         page={page}
//         onPageChange={(e, newPage) => setPage(newPage)}
//         rowsPerPage={rowsPerPage}
//         onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//       />
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table, TableHead, TableBody, TableRow, TableCell,
  TableContainer, Paper, Button, IconButton, TablePagination,
  TextField, Menu, MenuItem, Checkbox
} from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";

export default function FollowupPage() {
  const [followups, setFollowups] = useState([]);
  const [filteredFollowups, setFilteredFollowups] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuRow, setMenuRow] = useState(null);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const fetchFollowups = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/followups");
      if (Array.isArray(res.data)) {
        setFollowups(res.data);
        setFilteredFollowups(res.data);
      } else {
        setFollowups([]);
        setFilteredFollowups([]);
      }
    } catch (err) {
      console.error("Failed to fetch followups:", err);
    }
  };

  useEffect(() => {
    fetchFollowups();
  }, []);

  useEffect(() => {
    const filtered = followups.filter(f =>
      f.account_name?.toLowerCase().includes(search.toLowerCase()) ||
      f.attn?.toLowerCase().includes(search.toLowerCase()) ||
      f.notes?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredFollowups(filtered);
    setPage(0);
  }, [search, followups]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this followup?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/followups/${id}`);
      fetchFollowups();
      setSelectedRows(prev => prev.filter(rowId => rowId !== id));
    } catch (err) {
      console.error("Failed to delete followup:", err);
      alert("Delete failed. Please try again.");
    }
  };

  // Checkbox selection
  const handleSelectRow = (id) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = filteredFollowups.map(f => f.followup_id);
      setSelectedRows(allIds);
    } else {
      setSelectedRows([]);
    }
  };

  // Export selected rows to Excel
  const exportSelected = () => {
    if (selectedRows.length === 0) {
      alert("Please select at least one row to export");
      return;
    }
    const rowsToExport = filteredFollowups.filter(f =>
      selectedRows.includes(f.followup_id)
    );
    const formattedData = rowsToExport.map(f => ({
      "Followup No": f.FollowupNo,
      "Account Name": f.account_name,
      "Followup Date": f.followup_date,
      "Next Followup": f.next_followup_date,
      "Attn": f.attn,
      "Notes": f.notes,
      "No Followup": f.no_followup_required ? "Yes" : "No"
    }));
    const ws = XLSX.utils.json_to_sheet(formattedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Followups");
    XLSX.writeFile(wb, "SelectedFollowups.xlsx");
  };

  const getFollowupId = (f) => f.followup_id;

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2>Payment Followups</h2>
        <div>
          <TextField
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            size="small"
            style={{ marginRight: 10 }}
          />
          <Button variant="contained" className="export-btn"  onClick={exportSelected}>
            Export Selected
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            color="primary"
            style={{ marginLeft: 10 }}
            onClick={() => navigate("/sales/payment-followup/new")}
          >
            Add Followup
          </Button>
        </div>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e3f2fd' }}> {/* Faint blue header */}
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedRows.length === filteredFollowups.length && filteredFollowups.length > 0}
                  onChange={handleSelectAll}
                />
              </TableCell>
              {["Followup No","Account Name","Followup Date","Next Followup","Attn","Notes","No Followup","Actions"].map(header => (
                <TableCell key={header} sx={{ fontWeight: 'bold', color: '#000000' }}>{header}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredFollowups
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map(f => {
                const id = getFollowupId(f);
                return (
                  <TableRow key={id} hover sx={{ '&:hover': { backgroundColor: '#f1f1f1' } }}>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selectedRows.includes(id)}
                        onChange={() => handleSelectRow(id)}
                      />
                    </TableCell>
                    <TableCell>{f.FollowupNo}</TableCell>
                    <TableCell>{f.account_name}</TableCell>
                    <TableCell>{f.followup_date}</TableCell>
                    <TableCell>{f.next_followup_date}</TableCell>
                    <TableCell>{f.attn}</TableCell>
                    <TableCell>{f.notes}</TableCell>
                    <TableCell>{f.no_followup_required ? "Yes" : "No"}</TableCell>
                    <TableCell>
                      <IconButton onClick={(e) => { setAnchorEl(e.currentTarget); setMenuRow(f); }}>
                        <MoreVertIcon />
                      </IconButton>
                      <Menu
                        anchorEl={anchorEl}
                        open={open && menuRow?.followup_id === id}
                        onClose={() => { setAnchorEl(null); setMenuRow(null); }}
                      >
                        <MenuItem onClick={() => { navigate(`/sales/payment-followup/view/${id}`); setAnchorEl(null); setMenuRow(null); }}>
                          <VisibilityIcon fontSize="small" style={{ marginRight: 8 }} />
                          View
                        </MenuItem>
                        <MenuItem onClick={() => { navigate(`/sales/payment-followup/edit/${id}`); setAnchorEl(null); setMenuRow(null); }}>
                          <EditIcon fontSize="small" style={{ marginRight: 8 }} />
                          Edit
                        </MenuItem>
                        <MenuItem onClick={() => { handleDelete(id); setAnchorEl(null); setMenuRow(null); }}>
                          <DeleteIcon fontSize="small" style={{ marginRight: 8 }} />
                          Delete
                        </MenuItem>
                      </Menu>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredFollowups.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
      />
    </div>
  );
}

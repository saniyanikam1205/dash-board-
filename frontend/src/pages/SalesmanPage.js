// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [showForm, setShowForm] = useState(false);

//   // Load salesmen list
//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load salesmen", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//   }, []);

//   return (
//     <div>
//       {!showForm ? (
//         <>
//           <h2>Salesman List</h2>
//           <button onClick={() => setShowForm(true)}>Add Salesman</button>
//           <table border="1" style={{ marginTop: "20px", width: "100%" }}>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>City</th>
//                 <th>Phone</th>
//                 <th>Email</th>
//               </tr>
//             </thead>
//             <tbody>
//               {salesmen.map((s) => (
//                 <tr key={s.id}>
//                   <td>{s.salesmanName}</td>
//                   <td>{s.city}</td>
//                   <td>{s.phone}</td>
//                   <td>{s.email}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </>
//       ) : (
//         <>
//           <button onClick={() => setShowForm(false)}>⬅ Back to List</button>
//           <SalesmanMaster />
//         </>
//       )}
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editData, setEditData] = useState(null);

//   // Load salesmen list
//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load salesmen", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//   }, []);

//   // Delete salesman
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this salesman?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/salesman/${id}`);
//         fetchSalesmen(); // refresh table
//       } catch (err) {
//         console.error("Delete failed", err);
//         alert("Failed to delete salesman");
//       }
//     }
//   };

//   // Edit salesman
//   const handleEdit = (salesman) => {
//     setEditData(salesman);
//     setShowForm(true);
//   };

//   return (
//     <div>
//       {!showForm ? (
//         <>
//           <h2>Salesman List</h2>
//           <button onClick={() => { setEditData(null); setShowForm(true); }}>
//             Add Salesman
//           </button>

//           <table border="1" style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ backgroundColor: "#f0f0f0" }}>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>City</th>
//                 <th>Phone</th>
//                 <th>Email</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {salesmen.length > 0 ? (
//                 salesmen.map((s, index) => (
//                   <tr key={s.id} style={{ textAlign: "center" }}>
//                     <td>{s.id}</td>
//                     <td>{s.salesmanName}</td>
//                     <td>{s.city}</td>
//                     <td>{s.phone}</td>
//                     <td>{s.email}</td>
//                     <td>
//                       <button onClick={() => handleEdit(s)}>Edit</button>{" "}
//                       <button onClick={() => handleDelete(s.id)}>Delete</button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6">No salesmen found.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </>
//       ) : (
//         <>
//           <button onClick={() => { setShowForm(false); fetchSalesmen(); }}>⬅ Back to List</button>
//           <SalesmanMaster editData={editData} onSave={() => { setShowForm(false); fetchSalesmen(); }} />
//         </>
//       )}
//     </div>
//   );
// }





// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";
// import "./SalesmanPage.css";

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editData, setEditData] = useState(null);

//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load salesmen", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this salesman?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/salesman/${id}`);
//         fetchSalesmen();
//       } catch (err) {
//         console.error("Delete failed", err);
//         alert("Failed to delete salesman");
//       }
//     }
//   };

//   const handleEdit = (salesman) => {
//     setEditData(salesman);
//     setShowForm(true);
//   };

//   // Toggle three-dot menu for a row
//   const toggleMenu = (id) => {
//     setSalesmen((prev) =>
//       prev.map((x) =>
//         x.id === id ? { ...x, showMenu: !x.showMenu } : { ...x, showMenu: false }
//       )
//     );
//   };

//   // Close menus when mouse leaves
//   const closeMenu = (id) => {
//     setSalesmen((prev) =>
//       prev.map((x) => (x.id === id ? { ...x, showMenu: false } : x))
//     );
//   };

//   return (
//     <div>
//       {!showForm ? (
//         <>
//           <h2>Salesman List</h2>
//           <button onClick={() => { setEditData(null); setShowForm(true); }}>
//             Add Salesman
//           </button>

//           <table border="1" style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ backgroundColor: "#f0f0f0" }}>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>City</th>
//                 <th>Phone</th>
//                 <th>Email</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {salesmen.length > 0 ? (
//                 salesmen.map((s) => (
//                   <tr key={s.id} style={{ textAlign: "center" }}>
//                     <td>{s.id}</td>
//                     <td>{s.salesmanName}</td>
//                     <td>{s.city}</td>
//                     <td>{s.phone}</td>
//                     <td>{s.email}</td>

//                     <td>
//                       <div
//                         className={`action-menu ${s.showMenu ? "show" : ""}`}
//                         onMouseLeave={() => closeMenu(s.id)}
//                       >
//                         <button
//                           className="action-dots"
//                           onClick={() => toggleMenu(s.id)}
//                         >
//                           ⋮
//                         </button>

//                         <div className="dropdown-box">
//                           <div onClick={() => handleEdit(s)}>✏ Edit</div>
//                           <div onClick={() => handleDelete(s.id)}>🗑 Delete</div>
//                         </div>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6">No salesmen found.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </>
//       ) : (
//         <>
//           <button onClick={() => { setShowForm(false); fetchSalesmen(); }}>⬅ Back to List</button>
//           <SalesmanMaster
//             editData={editData}
//             onSave={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />
//         </>
//       )}
//     </div>
//   );
// // }


//these is correct

// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";

// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
// import { Button } from "primereact/button";
// import { InputText } from "primereact/inputtext";
// import { OverlayPanel } from "primereact/overlaypanel";

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [globalFilter, setGlobalFilter] = useState("");

//   const menuRefs = useRef({});

//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/salesman/${id}`);
//         fetchSalesmen();
//       } catch {
//         alert("Failed to delete");
//       }
//     }
//   };

//   const actionTemplate = (row) => (
//     <div>
//       <OverlayPanel ref={(el) => (menuRefs.current[row.id] = el)}>
//         <div className="p-menu-list" style={{ width: "150px" }}>
//           <div
//             className="p-menuitem p-2 cursor-pointer"
//             onClick={() => {
//               menuRefs.current[row.id].hide();
//               setEditData(row);
//               setShowForm(true);
//             }}
//           >
//             <i className="pi pi-pencil mr-2"></i> Edit
//           </div>

//           <div
//             className="p-menuitem p-2 cursor-pointer"
//             onClick={() => {
//               menuRefs.current[row.id].hide();
//               handleDelete(row.id);
//             }}
//           >
//             <i className="pi pi-trash mr-2"></i> Delete
//           </div>
//         </div>
//       </OverlayPanel>

//       <Button
//         icon="pi pi-ellipsis-v"
//         className="p-button-rounded p-button-text"
//         onClick={(e) => menuRefs.current[row.id].toggle(e)}
//       />
//     </div>
//   );

//   return (
//     <div className="p-4">
//       {!showForm ? (
//         <>
//           <div className="flex justify-between items-center mb-3">
//             <h2>Salesmen</h2>

//            <div style={{ display: "flex", gap: "10px" }}>
               
//             <Button
//               label="Add Salesman"
//                icon="pi pi"
//                className="p-button-sm p-button-primary"
//               style={{ height: "30px", fontSize: "0.8rem" }}
//               onClick={() => {
//              setEditData(null);
//              setShowForm(true);
//             }}
//           />
//  <Button
//       label="Add Level"
//       icon="pi pi"
//       className="p-button-sm p-button-success"
//       style={{ height: "30px", fontSize: "0.8rem" }}
//       onClick={() => {
//         // Navigate to Level form page
//         window.location.href = "/new-level"; // or use react-router navigate if available
//       }}
//     />
//   </div>


//          </div>

//           {/* SEARCH BOX */}
//           <span className="p-input-icon-left mb-3">
//             <i className="pi pi-search" />
//             <InputText
//               value={globalFilter}
//               onChange={(e) => setGlobalFilter(e.target.value)}
//               placeholder="Search..."
//             />
//           </span>

//           {/* PRIME DATA TABLE */}
//           <DataTable
//             value={salesmen}
//             paginator
//             rows={10}
//             dataKey="id"
//             stripedRows
//             responsiveLayout="scroll"
//             globalFilter={globalFilter}
//             emptyMessage="No Salesmen Found"
//             scrollable
//             scrollHeight="500px"
//           >
//             <Column field="id" header="ID" sortable style={{ width: "80px" }} />
//             <Column field="salesmanName" header="Name" sortable />
//             <Column field="city" header="City" sortable />
//             <Column field="phone" header="Phone" sortable />
//             <Column field="email" header="Email" sortable />
//             <Column
//               header="Actions"
//               body={actionTemplate}
//               style={{ width: "80px", textAlign: "center" }}
//             />
//           </DataTable>
//         </>
//       ) : (
//         <>
//           <Button
//             label="Back"
//             icon="pi pi-arrow-left"
//             className="p-button-text mb-3"
//             onClick={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />

//           <SalesmanMaster
//             editData={editData}
//             onSave={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />
//         </>
//       )}
//     </div>
//   );
// }




// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";

// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
// import { Button } from "primereact/button";
// import { InputText } from "primereact/inputtext";
// import { OverlayPanel } from "primereact/overlaypanel";

// import "./SalesmanPage.css"; // import the new styles

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [globalFilter, setGlobalFilter] = useState("");

//   const menuRefs = useRef({});

//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/salesman/${id}`);
//         fetchSalesmen();
//       } catch {
//         alert("Failed to delete");
//       }
//     }
//   };

//   const actionTemplate = (row) => (
//     <div>
//       <OverlayPanel ref={(el) => (menuRefs.current[row.id] = el)}>
//         <div className="p-menu-list" style={{ width: "150px" }}>
//           <div
//             className="p-menuitem p-2 cursor-pointer"
//             onClick={() => {
//               menuRefs.current[row.id].hide();
//               setEditData(row);
//               setShowForm(true);
//             }}
//           >
//             <i className="pi pi-pencil mr-2"></i> Edit
//           </div>

//           <div
//             className="p-menuitem p-2 cursor-pointer"
//             onClick={() => {
//               menuRefs.current[row.id].hide();
//               handleDelete(row.id);
//             }}
//           >
//             <i className="pi pi-trash mr-2"></i> Delete
//           </div>
//         </div>
//       </OverlayPanel>

//       <Button
//         icon="pi pi-ellipsis-v"
//         className="p-button-rounded p-button-text action-button"
//         onClick={(e) => menuRefs.current[row.id].toggle(e)}
//       />
//     </div>
//   );

//   return (
//     <div className="salesman-page p-4">
//       {!showForm ? (
//         <>
//           {/* HEADER */}
//           <div className="page-header mb-3">
//             <div>
//               <h2 className="page-title">Salesmen</h2>
//               <p className="page-subtitle">Manage your sales representatives</p>
//             </div>

//             <div className="page-actions">
//               <Button
//                 label="Add Salesman"
//                 icon="pi pi-user-plus"
//                 className="p-button-sm primary-btn"
//                 onClick={() => {
//                   setEditData(null);
//                   setShowForm(true);
//                 }}
//               />
//               <Button
//                 label="Add Level"
//                 icon="pi pi-sitemap"
//                 className="p-button-sm secondary-btn"
//                 onClick={() => (window.location.href = "/new-level")}
//               />
//             </div>
//           </div>

//           {/* SEARCH */}
//           <div className="table-toolbar mb-3">
//             <span className="p-input-icon-left search-box">
//               <i className="pi pi-search" />
//               <InputText
//                 value={globalFilter}
//                 onChange={(e) => setGlobalFilter(e.target.value)}
//                 placeholder="Search salesmen..."
//               />
//             </span>
//           </div>

//           {/* DATA TABLE */}
//           <DataTable
//             value={salesmen}
//             paginator
//             rows={10}
//             dataKey="id"
//             stripedRows
//             responsiveLayout="scroll"
//             globalFilter={globalFilter}
//             emptyMessage="No Salesmen Found"
//             scrollable
//             scrollHeight="500px"
//             className="accenture-table"
//           >
//             <Column field="id" header="ID" sortable style={{ width: "70px" }} />
//             <Column field="salesmanName" header="Name" sortable />
//             <Column field="city" header="City" sortable />
//             <Column field="phone" header="Phone" sortable />
//             <Column field="email" header="Email" sortable />
//             <Column
//               header="Actions"
//               body={actionTemplate}
//               style={{ width: "60px", textAlign: "center" }}
//             />
//           </DataTable>
//         </>
//       ) : (
//         <>
//           <Button
//             label="Back to List"
//             icon="pi pi-arrow-left"
//             className="p-button-text back-btn mb-3"
//             onClick={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />

//           <SalesmanMaster
//             editData={editData}
//             onSave={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />
//         </>
//       )}
//     </div>
//   );
// }



// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";

// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
// import { Button } from "primereact/button";
// import { InputText } from "primereact/inputtext";
// import { OverlayPanel } from "primereact/overlaypanel";

// import "./SalesmanPage.css"; // import the new styles

// // SummaryCard component
// function SummaryCard({ title, value, gradient }) {
//   return (
//     <div
//       className="p-4 rounded-2xl shadow-md text-white"
//       style={{
//         background: gradient,
//         width: "150px",
//         height: "110px",
//         padding: "14px",
//         borderRadius: "14px"

//       }}
//     >
//       <p className="text-sm opacity-80">{title}</p>
//       <h2 className="text-2xl font-bold mt-2">{value}</h2>
//     </div>
//   );
// }

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [levels, setLevels] = useState(0); // total levels
//   const [showForm, setShowForm] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [globalFilter, setGlobalFilter] = useState("");

//   const menuRefs = useRef({});

//   const [selectedSalesmen, setSelectedSalesmen] = useState([]);

//   const handleBulkDelete = async () => {
//   if (selectedSalesmen.length === 0) return;

//   if (window.confirm(`Delete ${selectedSalesmen.length} selected salesmen?`)) {
//     try {
//       await Promise.all(
//         selectedSalesmen.map((s) =>
//           axios.delete(`http://localhost:5000/api/salesman/${s.id}`)
//         )
//       );
//       setSelectedSalesmen([]);
//       fetchSalesmen();
//     } catch (err) {
//       alert("Failed to delete selected salesmen");
//     }
//   }
// };

// const handleBulkExport = () => {
//   if (selectedSalesmen.length === 0) return;

//   // Example: convert to CSV
//   const csv = [
//     ["ID", "Name", "City", "Phone", "Email"],
//     ...selectedSalesmen.map((s) => [
//       s.id,
//       s.salesmanName,
//       s.city,
//       s.phone,
//       s.email,
//     ]),
//   ]
//     .map((row) => row.join(","))
//     .join("\n");

//   const blob = new Blob([csv], { type: "text/csv" });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement("a");
//   a.href = url;
//   a.download = "salesmen.csv";
//   a.click();
//   URL.revokeObjectURL(url);
// };
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    

//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load", err);
//     }
//   };

//   const fetchLevels = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/levels"); // your API for levels
//       setLevels(resp.data.length);
//     } catch (err) {
//       console.error("Failed to load levels", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//     fetchLevels();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/salesman/${id}`);
//         fetchSalesmen();
//       } catch {
//         alert("Failed to delete");
//       }
//     }
//   };

//   const actionTemplate = (row) => (
//     <div>
//       <OverlayPanel ref={(el) => (menuRefs.current[row.id] = el)}>
//         <div className="p-menu-list" style={{ width: "150px" }}>
//           <div
//             className="p-menuitem p-2 cursor-pointer"
//             onClick={() => {
//               menuRefs.current[row.id].hide();
//               setEditData(row);
//               setShowForm(true);
//             }}
//           >
//             <i className="pi pi-pencil mr-2"></i> Edit
//           </div>

//           <div
//             className="p-menuitem p-2 cursor-pointer"
//             onClick={() => {
//               menuRefs.current[row.id].hide();
//               handleDelete(row.id);
//             }}
//           >
//             <i className="pi pi-trash mr-2"></i> Delete
//           </div>
//         </div>
//       </OverlayPanel>

//       <Button
//         icon="pi pi-ellipsis-v"
//         className="p-button-rounded p-button-text action-button"
//         onClick={(e) => menuRefs.current[row.id].toggle(e)}
//       />
//     </div>
//   );

//   return (
//     <div className="salesman-page p-4">
//       {!showForm ? (
//         <>
//           {/* HEADER */}
//           <div className="page-header mb-3">
//             <div>
//               <h2 className="page-title">Salesmen</h2>
//               <p className="page-subtitle">Manage your sales representatives</p>
//             </div>

//             <div className="page-actions">
//               <Button
//                 label="Add Salesman"
//                 icon="pi pi-user-plus"
//                 className="p-button-sm primary-btn"
//                 onClick={() => {
//                   setEditData(null);
//                   setShowForm(true);
//                 }}
//               />
//               <Button
//                 label="Add Level"
//                 icon="pi pi-sitemap"
//                 className="p-button-sm secondary-btn"
//                 onClick={() => (window.location.href = "/new-level")}
//               />
//             </div>
//           </div>

//           {/* SUMMARY CARDS */}
//           <div className="flex gap-4 flex-wrap mb-6">
//             <SummaryCard
//               title="Total Salesmen"
//               value={salesmen.length}
//               gradient="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
//             />
//             <SummaryCard
//               title="Levels"
//               value={levels}
//               gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//             />
//           </div>

//           {/* SEARCH */}
//           <div className="table-toolbar mb-3">
//             <span className="p-input-icon-left search-box">
//               <i className="pi pi-search" />
//               <InputText
//                 value={globalFilter}
//                 onChange={(e) => setGlobalFilter(e.target.value)}
//                 placeholder="Search salesmen..."
//               />
//             </span>
//           </div>

//           <div className="bulk-actions mb-3 flex gap-2">
//   <Button
//     label="Delete Selected"
//     icon="pi pi-trash"
//     className="p-button-danger p-button-sm"
//     onClick={handleBulkDelete}
//     disabled={!selectedSalesmen.length}
//   />
//   <Button
//     label="Export Selected"
//     icon="pi pi-file-excel"
//     className="p-button-success p-button-sm"
//     onClick={handleBulkExport}
//     disabled={!selectedSalesmen.length}
//   />
// </div>


//           {/* DATA TABLE */}
//           <DataTable
//             value={salesmen}
//             paginator
//             rows={10}
//             dataKey="id"
//             stripedRows
//             responsiveLayout="scroll"
//             globalFilter={globalFilter}
//             emptyMessage="No Salesmen Found"
//             scrollable
//             scrollHeight="500px"
//             className="accenture-table"
//             selection={selectedSalesmen}
//   onSelectionChange={(e) => setSelectedSalesmen(e.value)}
//   selectionMode="checkbox"
//           >
//             <Column selectionMode="multiple" headerStyle={{ width: '3em' }} />
//             <Column field="id" header="ID" sortable style={{ width: "70px" }} />
//             <Column field="salesmanName" header="Name" sortable />
//             <Column field="city" header="City" sortable />
//             <Column field="phone" header="Phone" sortable />
//             <Column field="email" header="Email" sortable />
//             <Column
//               header="Actions"
//               body={actionTemplate}
//               style={{ width: "60px", textAlign: "center" }}
//             />
//           </DataTable>
//         </>
//       ) : (
//         <>
//           <Button
//             label="Back to List"
//             icon="pi pi-arrow-left"
//             className="p-button-text back-btn mb-3"
//             onClick={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />

//           <SalesmanMaster
//             editData={editData}
//             onSave={() => {
//               setShowForm(false);
//               fetchSalesmen();
//             }}
//           />
//         </>
//       )}
//     </div>
//   );
// }






// import React, { useState, useEffect, } from "react";
// import axios from "axios";
// import SalesmanMaster from "./SalesmanMaster";
// import {
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   TableContainer,
//   Paper,
//   Checkbox,
//   IconButton,
//   TextField,
//   Button,
//   TablePagination
// } from "@mui/material";

// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import AddIcon from "@mui/icons-material/PersonAdd"; // optional for "Add Salesman" button icon
// import SitemapIcon from "@mui/icons-material/AccountTree"; // optional for "Add Level" button icon
// import FileDownloadIcon from "@mui/icons-material/FileDownload";
// import VisibilityIcon from "@mui/icons-material/Visibility";

// import "./SalesmanPage.css"; // import the new styles

// // SummaryCard component
// function SummaryCard({ title, value, gradient }) {
//   return (
//     <div
//       className="p-4 rounded-2xl shadow-md text-white"
//       style={{
//         background: gradient,
//         width: "150px",
//         height: "110px",
//         padding: "14px",
//         borderRadius: "14px"

//       }}
//     >
//       <p className="text-sm opacity-80">{title}</p>
//       <h2 className="text-2xl font-bold mt-2">{value}</h2>
//     </div>
//   );
// }

// export default function SalesmanPage() {
//   const [salesmen, setSalesmen] = useState([]);
//   const [levels, setLevels] = useState(0); // total levels
//   const [showForm, setShowForm] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [globalFilter, setGlobalFilter] = useState("");
// const [mode, setMode] = useState("add"); // add | edit | view

//   ///const menuRefs = useRef({});

//   const [selectedSalesmen, setSelectedSalesmen] = useState([]);

  

// const [page, setPage] = useState(0);       // current page
// const [rowsPerPage, setRowsPerPage] = useState(10); // rows per page


// const handleBulkExport = () => {
//   if (selectedSalesmen.length === 0) return;

//   // Example: convert to CSV
//   const csv = [
//     ["ID", "Name", "City", "Phone", "Email"],
//     ...selectedSalesmen.map((s) => [
//       s.id,
//       s.salesmanName,
//       s.city,
//       s.phone,
//       s.email,
//     ]),
//   ]
//     .map((row) => row.join(","))
//     .join("\n");

//   const blob = new Blob([csv], { type: "text/csv" });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement("a");
//   a.href = url;
//   a.download = "salesmen.csv";
//   a.click();
//   URL.revokeObjectURL(url);
// };
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    

//   const fetchSalesmen = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/salesman");
//       setSalesmen(resp.data);
//     } catch (err) {
//       console.error("Failed to load", err);
//     }
//   };

//   const fetchLevels = async () => {
//     try {
//       const resp = await axios.get("http://localhost:5000/api/levels"); // your API for levels
//       setLevels(resp.data.length);
//     } catch (err) {
//       console.error("Failed to load levels", err);
//     }
//   };

//   useEffect(() => {
//     fetchSalesmen();
//     fetchLevels();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/salesman/${id}`);
//         fetchSalesmen();
//       } catch {
//         alert("Failed to delete");
//       }
//     }
//   };

//   return (
//     <div className="salesman-page p-4">
//       {!showForm ? (
//         <>
//           {/* HEADER */}
//           <div className="page-header mb-3">
//             <div>
//               <h2 className="page-title">Salesmen</h2>
//               <p className="page-subtitle">Manage your sales representatives</p>
//             </div>

            
// <div className="page-actions" style={{ display: "flex", gap: "8px" }}>
//   <Button
//     variant="contained"
//     color="primary"
//     size="small"
//     startIcon={<AddIcon />}
//     onClick={() => {
//       setEditData(null);
//       setShowForm(true);
//     }}
//   >
//     Add Salesman
//   </Button>

// {/* Add Level Button */}
//   <Button
//     variant="contained"
//     color="primary"          // blue color
//     size="small"
//     startIcon={<SitemapIcon />}
//     onClick={() => (window.location.href = "/new-level")}
//   >
//     Add Level
//   </Button>
// </div>

//           </div>

//           {/* SUMMARY CARDS */}
//           <div className="flex gap-4 flex-wrap mb-6">
//             <SummaryCard
//               title="Total Salesmen"
//               value={salesmen.length}
//               gradient="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
//             />
//             <SummaryCard
//               title="Levels"
//               value={levels}
//               gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//             />
//           </div>

//           {/* SEARCH */}
//           <div className="table-toolbar mb-3">
//             <span className="p-input-icon-left search-box">
//               <i className="pi pi-search" />
//               <TextField
//   size="small"
//   variant="outlined"
//   placeholder="Search salesmen..."
//   value={globalFilter}
//   onChange={(e) => setGlobalFilter(e.target.value)}
// />

//             </span>
//           </div>

// <Button
//   variant="contained"
//   size="small"
//   startIcon={<FileDownloadIcon />}
//   disabled={!selectedSalesmen.length}
//   onClick={handleBulkExport}
//   sx={{
//     backgroundColor: "#2e7d32",   // green
//     color: "#fff",
//     textTransform: "none",
//     fontWeight: 500,

//     "&:hover": {
//       backgroundColor: "#2e7d32", // same green
//     },
//     "&:active": {
//       backgroundColor: "#2e7d32", // same green
//     },
//     "&.Mui-focusVisible": {
//       backgroundColor: "#2e7d32", // same green
//     },
//     "&.Mui-disabled": {
//       backgroundColor: "#a5d6a7", // light green when disabled
//       color: "#fff",
//     },
//   }}
// >
//   Export Selected
// </Button>


//           {/* DATA TABLE */}
//          <TableContainer component={Paper} style={{ maxHeight: 500 }}>
//   <Table stickyHeader>
//     <TableHead>
//       <TableRow>
//         <TableCell padding="checkbox">
//           <Checkbox
//             checked={
//               selectedSalesmen.length === salesmen.length &&
//               salesmen.length > 0
//             }
//             indeterminate={
//               selectedSalesmen.length > 0 &&
//               selectedSalesmen.length < salesmen.length
//             }
//             onChange={(e) => {
//               if (e.target.checked) setSelectedSalesmen([...salesmen]);
//               else setSelectedSalesmen([]);
//             }}
//           />
//         </TableCell>
//         <TableCell>ID</TableCell>
//         <TableCell>Name</TableCell>
//         <TableCell>City</TableCell>
//         <TableCell>Phone</TableCell>
//         <TableCell>Email</TableCell>
//         <TableCell>Actions</TableCell>
//       </TableRow>
//     </TableHead>

//     <TableBody>

// {salesmen
//   .filter(
//     (s) =>
//       s.salesmanName.toLowerCase().includes(globalFilter.toLowerCase()) ||
//       s.city.toLowerCase().includes(globalFilter.toLowerCase()) ||
//       s.phone.includes(globalFilter) ||
//       s.email.toLowerCase().includes(globalFilter.toLowerCase())
//   )
//   .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) // <-- added for pagination
//   .map((row) => (
//     <TableRow key={row.id} hover>
//       <TableCell padding="checkbox">
//         <Checkbox
//           checked={selectedSalesmen.includes(row)}
//           onChange={(e) => {
//             if (e.target.checked) {
//               setSelectedSalesmen([...selectedSalesmen, row]);
//             } else {
//               setSelectedSalesmen(
//                 selectedSalesmen.filter((s) => s.id !== row.id)
//               );
//             }
//           }}
//         />
//       </TableCell>


            
//             <TableCell>{row.id}</TableCell>
//             <TableCell>{row.salesmanName}</TableCell>
//             <TableCell>{row.city}</TableCell>
//             <TableCell>{row.phone}</TableCell>
//             <TableCell>{row.email}</TableCell>
//             <TableCell>

//  {/* VIEW */}
//   <IconButton
//     color="info"
//     onClick={() => {
//       setEditData(row);
//       setMode("view");
//       setShowForm(true);
//     }}
//   >
//     <VisibilityIcon />
//   </IconButton>
// <IconButton
//   color="primary"
// onClick={() => {
//   setEditData(null);
//   setMode("add");   // ✅ IMPORTANT
//   setShowForm(true);
// }}

  
// >

//                 <EditIcon />
//               </IconButton>
//               <IconButton
//                 color="error"
//                 onClick={() => handleDelete(row.id)}
//               >
//                 <DeleteIcon />
//               </IconButton>
//             </TableCell>
//           </TableRow>



//         ))}
//     </TableBody>
//   </Table>
// </TableContainer>



// <TablePagination
//   component="div"
//   count={salesmen.length}
//   page={page}
//   onPageChange={(e, newPage) => setPage(newPage)}
//   rowsPerPage={rowsPerPage}
//   onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
// />

//         </>
//       ) : (
//         <>
//          <SalesmanMaster
//   editData={editData}
//   mode={mode}        // ✅ ADD THIS
//   onBack={() => {
//     setShowForm(false);
//     fetchSalesmen();
//   }}
//   onSave={() => {
//     setShowForm(false);
//     fetchSalesmen();
//   }}
// />


//         </>
//       )}
//     </div>




//   );


// }


// these is correct

import React, { useState, useEffect } from "react";
import axios from "axios";
import SalesmanMaster from "./SalesmanMaster";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Checkbox,
  IconButton,
  TextField,
  Button,
  TablePagination,
  Menu,
  MenuItem,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/PersonAdd";
import SitemapIcon from "@mui/icons-material/AccountTree";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import "./SalesmanPage.css";

function SummaryCard({ title, value, gradient }) {
  return (
    <div
      className="p-4 rounded-2xl shadow-md text-white"
      style={{
        background: gradient,
        width: "150px",
        height: "110px",
        padding: "14px",
        borderRadius: "14px",
      }}
    >
      <p className="text-sm opacity-80">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{value}</h2>
    </div>
  );
}

export default function SalesmanPage() {
  const [salesmen, setSalesmen] = useState([]);
  const [levels, setLevels] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [globalFilter, setGlobalFilter] = useState("");
  const [selectedSalesmen, setSelectedSalesmen] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isView, setIsView] = useState(false);

  // MENU STATE
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuRow, setMenuRow] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setMenuRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuRow(null);
  };

  const handleBulkExport = () => {
    if (selectedSalesmen.length === 0) return;
    const csv = [
      ["ID", "Name", "City", "Phone", "Email"],
      ...selectedSalesmen.map((s) => [s.id, s.salesmanName, s.city, s.phone, s.email]),
    ]
      .map((row) => row.join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "salesmen.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const fetchSalesmen = async () => {
    try {
      const resp = await axios.get("http://localhost:5000/api/salesman");
      setSalesmen(resp.data);
    } catch (err) {
      console.error("Failed to load", err);
    }
  };

  const fetchLevels = async () => {
    try {
      const resp = await axios.get("http://localhost:5000/api/levels");
      setLevels(resp.data.length);
    } catch (err) {
      console.error("Failed to load levels", err);
    }
  };

  useEffect(() => {
    fetchSalesmen();
    fetchLevels();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`http://localhost:5000/api/salesman/${id}`);
        fetchSalesmen();
      } catch {
        alert("Failed to delete");
      }
    }
  };

  return (
    <div className="salesman-page p-4">
      {!showForm ? (
        <>
          {/* HEADER */}
          <div className="page-header mb-3">
            <div>
              <h2 className="page-title">Salesmen</h2>
              <p className="page-subtitle">Manage your sales representatives</p>
            </div>
            <div className="page-actions" style={{ display: "flex", gap: "8px" }}>
              <Button
                variant="contained"
                color="primary"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => {
                  setEditData(null);
                  setShowForm(true);
                }}
              >
                Add Salesman
              </Button>
              <Button
                variant="contained"
                color="primary"
                size="small"
                startIcon={<SitemapIcon />}
                onClick={() => (window.location.href = "/new-level")}
              >
                Add Level
              </Button>
            </div>
          </div>

          {/* SUMMARY CARDS */}
          <div className="flex gap-4 flex-wrap mb-6">
            <SummaryCard
              title="Total Salesmen"
              value={salesmen.length}
              gradient="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
            />
            <SummaryCard
              title="Levels"
              value={levels}
              gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
          </div>

          {/* SEARCH */}
          <div className="table-toolbar mb-3">
            <TextField
              size="small"
              variant="outlined"
              placeholder="Search salesmen..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
            />
          </div>

          <Button
            variant="contained"
            size="small"
            startIcon={<FileDownloadIcon />}
            disabled={!selectedSalesmen.length}
            onClick={handleBulkExport}
            sx={{
              backgroundColor: "#2e7d32",
              color: "#fff",
              textTransform: "none",
              fontWeight: 500,
              "&:hover": { backgroundColor: "#2e7d32" },
              "&:active": { backgroundColor: "#2e7d32" },
              "&.Mui-focusVisible": { backgroundColor: "#2e7d32" },
              "&.Mui-disabled": { backgroundColor: "#a5d6a7", color: "#fff" },
            }}
          >
            Export Selected
          </Button>

          {/* DATA TABLE */}
          <TableContainer component={Paper} style={{ maxHeight: 500 }}>
            <Table stickyHeader>
     <TableHead>
  <TableRow>
    <TableCell
      padding="checkbox"
      sx={{ backgroundColor: '#e3f2fd', fontWeight: 'bold', color: '#000000' }}
    >
      <Checkbox
        checked={selectedSalesmen.length === salesmen.length && salesmen.length > 0}
        indeterminate={
          selectedSalesmen.length > 0 && selectedSalesmen.length < salesmen.length
        }
        onChange={(e) => {
          if (e.target.checked) setSelectedSalesmen([...salesmen]);
          else setSelectedSalesmen([]);
        }}
      />
    </TableCell>
    {["ID", "Name", "City", "Phone", "Email", "Actions"].map((header) => (
      <TableCell
        key={header}
        sx={{ backgroundColor: '#e3f2fd', fontWeight: 'bold', color: '#000000' }}
      >
        {header}
      </TableCell>
    ))}
  </TableRow>
</TableHead>


              <TableBody>
                {salesmen
                  .filter(
                    (s) =>
                      s.salesmanName.toLowerCase().includes(globalFilter.toLowerCase()) ||
                      s.city.toLowerCase().includes(globalFilter.toLowerCase()) ||
                      s.phone.includes(globalFilter) ||
                      s.email.toLowerCase().includes(globalFilter.toLowerCase())
                  )
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={selectedSalesmen.includes(row)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedSalesmen([...selectedSalesmen, row]);
                            } else {
                              setSelectedSalesmen(selectedSalesmen.filter((s) => s.id !== row.id));
                            }
                          }}
                        />
                      </TableCell>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.salesmanName}</TableCell>
                      <TableCell>{row.city}</TableCell>
                      <TableCell>{row.phone}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>
                        <IconButton onClick={(e) => handleMenuClick(e, row)}>
                          <MoreVertIcon />
                        </IconButton>

                        <Menu
                          anchorEl={anchorEl}
                          open={open && menuRow?.id === row.id}
                          onClose={handleMenuClose}
                        >
                          <MenuItem
                            onClick={() => {
                              setEditData(row);
                              setShowForm(true);
                              setIsView(true);
                              handleMenuClose();
                            }}
                          >
                            <VisibilityIcon fontSize="small" style={{ marginRight: 8 }} />
                            View
                          </MenuItem>
                          <MenuItem
                            onClick={() => {
                              setEditData(row);
                              setShowForm(true);
                              setIsView(false);
                              handleMenuClose();
                            }}
                          >
                            <EditIcon fontSize="small" style={{ marginRight: 8 }} />
                            Edit
                          </MenuItem>
                          <MenuItem
                            onClick={() => {
                              handleDelete(row.id);
                              handleMenuClose();
                            }}
                          >
                            <DeleteIcon fontSize="small" style={{ marginRight: 8 }} />
                            Delete
                          </MenuItem>
                        </Menu>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={salesmen.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
          />
        </>
      ) : (
        <SalesmanMaster
          editData={editData}
          isView={isView}
          onBack={() => {
            setShowForm(false);
            fetchSalesmen();
          }}
          onSave={() => {
            setShowForm(false);
            fetchSalesmen();
          }}
        />
      )}
    </div>
  );
}



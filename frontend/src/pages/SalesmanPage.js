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



import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import SalesmanMaster from "./SalesmanMaster";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { OverlayPanel } from "primereact/overlaypanel";

import "./SalesmanPage.css"; // import the new styles

// SummaryCard component
function SummaryCard({ title, value, gradient }) {
  return (
    <div
      className="p-4 rounded-2xl shadow-md text-white"
      style={{
        background: gradient,
        width: "150px",
        height: "110px",
        padding: "14px",
        borderRadius: "14px"

      }}
    >
      <p className="text-sm opacity-80">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{value}</h2>
    </div>
  );
}

export default function SalesmanPage() {
  const [salesmen, setSalesmen] = useState([]);
  const [levels, setLevels] = useState(0); // total levels
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [globalFilter, setGlobalFilter] = useState("");

  const menuRefs = useRef({});

  const [selectedSalesmen, setSelectedSalesmen] = useState([]);

  const handleBulkDelete = async () => {
  if (selectedSalesmen.length === 0) return;

  if (window.confirm(`Delete ${selectedSalesmen.length} selected salesmen?`)) {
    try {
      await Promise.all(
        selectedSalesmen.map((s) =>
          axios.delete(`http://localhost:5000/api/salesman/${s.id}`)
        )
      );
      setSelectedSalesmen([]);
      fetchSalesmen();
    } catch (err) {
      alert("Failed to delete selected salesmen");
    }
  }
};

const handleBulkExport = () => {
  if (selectedSalesmen.length === 0) return;

  // Example: convert to CSV
  const csv = [
    ["ID", "Name", "City", "Phone", "Email"],
    ...selectedSalesmen.map((s) => [
      s.id,
      s.salesmanName,
      s.city,
      s.phone,
      s.email,
    ]),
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
      const resp = await axios.get("http://localhost:5000/api/levels"); // your API for levels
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

  const actionTemplate = (row) => (
    <div>
      <OverlayPanel ref={(el) => (menuRefs.current[row.id] = el)}>
        <div className="p-menu-list" style={{ width: "150px" }}>
          <div
            className="p-menuitem p-2 cursor-pointer"
            onClick={() => {
              menuRefs.current[row.id].hide();
              setEditData(row);
              setShowForm(true);
            }}
          >
            <i className="pi pi-pencil mr-2"></i> Edit
          </div>

          <div
            className="p-menuitem p-2 cursor-pointer"
            onClick={() => {
              menuRefs.current[row.id].hide();
              handleDelete(row.id);
            }}
          >
            <i className="pi pi-trash mr-2"></i> Delete
          </div>
        </div>
      </OverlayPanel>

      <Button
        icon="pi pi-ellipsis-v"
        className="p-button-rounded p-button-text action-button"
        onClick={(e) => menuRefs.current[row.id].toggle(e)}
      />
    </div>
  );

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

            <div className="page-actions">
              <Button
                label="Add Salesman"
                icon="pi pi-user-plus"
                className="p-button-sm primary-btn"
                onClick={() => {
                  setEditData(null);
                  setShowForm(true);
                }}
              />
              <Button
                label="Add Level"
                icon="pi pi-sitemap"
                className="p-button-sm secondary-btn"
                onClick={() => (window.location.href = "/new-level")}
              />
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
            <span className="p-input-icon-left search-box">
              <i className="pi pi-search" />
              <InputText
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Search salesmen..."
              />
            </span>
          </div>

          <div className="bulk-actions mb-3 flex gap-2">
  <Button
    label="Delete Selected"
    icon="pi pi-trash"
    className="p-button-danger p-button-sm"
    onClick={handleBulkDelete}
    disabled={!selectedSalesmen.length}
  />
  <Button
    label="Export Selected"
    icon="pi pi-file-excel"
    className="p-button-success p-button-sm"
    onClick={handleBulkExport}
    disabled={!selectedSalesmen.length}
  />
</div>


          {/* DATA TABLE */}
          <DataTable
            value={salesmen}
            paginator
            rows={10}
            dataKey="id"
            stripedRows
            responsiveLayout="scroll"
            globalFilter={globalFilter}
            emptyMessage="No Salesmen Found"
            scrollable
            scrollHeight="500px"
            className="accenture-table"
            selection={selectedSalesmen}
  onSelectionChange={(e) => setSelectedSalesmen(e.value)}
  selectionMode="checkbox"
          >
            <Column selectionMode="multiple" headerStyle={{ width: '3em' }} />
            <Column field="id" header="ID" sortable style={{ width: "70px" }} />
            <Column field="salesmanName" header="Name" sortable />
            <Column field="city" header="City" sortable />
            <Column field="phone" header="Phone" sortable />
            <Column field="email" header="Email" sortable />
            <Column
              header="Actions"
              body={actionTemplate}
              style={{ width: "60px", textAlign: "center" }}
            />
          </DataTable>
        </>
      ) : (
        <>
          <Button
            label="Back to List"
            icon="pi pi-arrow-left"
            className="p-button-text back-btn mb-3"
            onClick={() => {
              setShowForm(false);
              fetchSalesmen();
            }}
          />

          <SalesmanMaster
            editData={editData}
            onSave={() => {
              setShowForm(false);
              fetchSalesmen();
            }}
          />
        </>
      )}
    </div>
  );
}







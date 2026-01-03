// // these is correct 
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import "./SalesmanForm.css";



// export default function SalesmanMaster({ editData, onSave }) {
   
//   const emptyForm = {
//     salesmanName: "",
//     address: "",
//     city: "",
//     phone: "",
//     mobile: "",
//     email: "",
//     designation: "",
//     localAddress: "",
//     levelId: "",
//     branchId: "",
//     regionId: "",
//     managerId: "",
//     targetSalesRs: "",
//     targetSalesEuro: "",
//     newCustomerSalesRs: "",
//     newCustomerSalesEuro: "",
//     targetCustomers: ""
//   };

//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});

//   // Dropdown data
//   const [levels, setLevels] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [managers, setManagers] = useState([]);
//   const [regions, setRegions] = useState([]);

//   // Load edit data
//   useEffect(() => {
//     if (editData) setForm(editData);
//   }, [editData]);

//   // Fetch dropdown data
//   useEffect(() => {
//     fetchLevels();
//     fetchBranches();
//     fetchRegions();
//     fetchManagers();
//   }, []);

//   const fetchLevels = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/levels");
//       setLevels(res.data);
//     } catch (err) {
//       console.error("Error fetching levels:", err);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/branches");
//       setBranches(res.data);
//     } catch (err) {
//       console.error("Error fetching branches:", err);
//     }
//   };

//   const fetchRegions = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/regions");
//       setRegions(res.data);
//     } catch (err) {
//       console.error("Error fetching regions:", err);
//     }
//   };

//   const fetchManagers = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/managers");
//       setManagers(res.data);
//     } catch (err) {
//       console.error("Error fetching managers:", err);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//     setErrors({ ...errors, [name]: "" });
//   };

//   const validateField = (name, value) => {
//     let error = "";

//     if (["salesmanName"].includes(name) && (!value || value.trim() === "")) error = "This field is required";
//     if (["salesmanName", "city", "designation"].includes(name) && value && !/^[a-zA-Z\s]*$/.test(value)) error = "Only characters allowed";
//     if (["address", "localAddress"].includes(name) && value && !/^[a-zA-Z0-9\s,.-]*$/.test(value)) error = "Invalid characters in address";
//     if (name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Invalid email format";
//     if (["phone", "mobile"].includes(name) && value && !/^\d*$/.test(value)) error = "Only numbers allowed";
//     if (["phone", "mobile"].includes(name) && value && !(value.length === 10 || value.length === 12)) error = "Must be 10 or 12 digits";
//     if (["targetSalesRs","targetSalesEuro","newCustomerSalesRs","newCustomerSalesEuro","targetCustomers"].includes(name) && value && !/^\d+$/.test(value)) error = "Only numbers allowed";

//     return error;
//   };

//   const handleBlur = (e) => {
//     const { name, value } = e.target;
//     setErrors({ ...errors, [name]: validateField(name, value) });
//   };

//   const sanitizePostData = (data) => ({
//     salesmanName: data.salesmanName || null,
//     address: data.address || null,
//     city: data.city || null,
//     phone: data.phone || null,
//     mobile: data.mobile || null,
//     email: data.email || null,
//     designation: data.designation || null,
//     localAddress: data.localAddress || null,
//     levelId: data.levelId ? parseInt(data.levelId) : null,
//     branchId: data.branchId ? parseInt(data.branchId) : null,
//     regionId: data.regionId ? parseInt(data.regionId) : null,
//     managerId: data.managerId ? parseInt(data.managerId) : null,
//     targetSalesRs: data.targetSalesRs ? parseFloat(data.targetSalesRs) : null,
//     targetSalesEuro: data.targetSalesEuro ? parseFloat(data.targetSalesEuro) : null,
//     newCustomerSalesRs: data.newCustomerSalesRs ? parseFloat(data.newCustomerSalesRs) : null,
//     newCustomerSalesEuro: data.newCustomerSalesEuro ? parseFloat(data.newCustomerSalesEuro) : null,
//     targetCustomers: data.targetCustomers ? parseInt(data.targetCustomers) : null
//   });

//   const handleSubmit = async () => {
//     const newErrors = {};
//     Object.keys(form).forEach((key) => {
//       const error = validateField(key, form[key]);
//       if (!form[key] || form[key].toString().trim() === "") newErrors[key] = "This field is required";
//       else if (error) newErrors[key] = error;
//     });

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       alert("Please fill all required fields correctly!");
//       return;
//     }

//     try {
//       const postData = sanitizePostData(form);
//       if (editData && editData.id) await axios.put(`http://localhost:5000/api/salesman/${editData.id}`, postData);
//       else await axios.post("http://localhost:5000/api/salesman", postData);
//       alert(editData ? "Salesman Updated!" : "Salesman Added!");
//       if (onSave) onSave();
//       setForm(emptyForm);
//       setErrors({});
//     } catch (err) {
//       console.error("Save error:", err.response?.data || err.message);
//       alert("Error while saving form!");
//     }
//   };

//   return (
//     <div className="page-container">
//       <div className="header">
        
//         <h2>{editData ? "Edit Salesman" : "Add New Salesman"}</h2>

        
//       </div>

//       {/* Basic Details */}
//       <div className="card basic-card">
//         <h3>Basic Details</h3>
//         <div className="form-grid">

//           <label>Salesman Name</label>
//           <input name="salesmanName" value={form.salesmanName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Name" />
//           {errors.salesmanName && <small className="error">{errors.salesmanName}</small>}

//           <label>Address</label>
//           <input name="address" value={form.address} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Address" />
//           {errors.address && <small className="error">{errors.address}</small>}

//           <label>City</label>
//           <input name="city" value={form.city} onChange={handleChange} onBlur={handleBlur} placeholder="Enter City" />
//           {errors.city && <small className="error">{errors.city}</small>}

//           <label>Phone</label>
//           <input name="phone" value={form.phone} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Phone" />
//           {errors.phone && <small className="error">{errors.phone}</small>}

//           <label>Mobile</label>
//           <input name="mobile" value={form.mobile} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Mobile" />
//           {errors.mobile && <small className="error">{errors.mobile}</small>}

//           <label>Email</label>
//           <input name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Email" />
//           {errors.email && <small className="error">{errors.email}</small>}

//           <label>Designation</label>
//           <input name="designation" value={form.designation} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Designation" />
//           {errors.designation && <small className="error">{errors.designation}</small>}

//           <label>Local Address</label>
//           <input name="localAddress" value={form.localAddress} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Local Address" />
//           {errors.localAddress && <small className="error">{errors.localAddress}</small>}

//           {/* Level Dropdown */}
//           <label>Level</label>
//           <select name="levelId" value={form.levelId} onChange={handleChange}>
//             <option value="">Select Level</option>
//             {levels.map((lvl) => <option key={lvl.id} value={lvl.id}>{lvl.levelName}</option>)}
//           </select>

//           {/* Branch Dropdown */}
          
// <label>Branch</label>
//           <select name="branchId" value={form.branchId} onChange={handleChange}>
//   <option value="">Select Branch</option>
//   {branches.map((b) => (
//     <option key={b.branchId} value={b.branchId}>
//       {b.branchName}
//     </option>
//   ))}
// </select>

//           {/* Region Dropdown */}
//           <label>Region</label>
//           <select name="regionId" value={form.regionId} onChange={handleChange}>
//             <option value="">Select Region</option>
//             {regions.map((r) => <option key={r.id} value={r.id}>{r.regionName}</option>)}
//           </select>

//           {/* Manager Dropdown */}
          
// <label>Manager</label>
// <select name="managerId" value={form.managerId} onChange={handleChange}>
//   <option value="">Select Manager</option>
//   {managers.map(m => (
//     <option key={m.managerId} value={m.managerId}>{m.managerName}</option>
//   ))}
// </select>



//         </div>
//       </div>

//       {/* Sales Targets */}
//       <div className="card target-card">
//         <h3>Sales Targets</h3>
//         <div className="target-grid">

//           <label>Target Sales (Rs.)</label>
//           <input name="targetSalesRs" value={form.targetSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Rs.)" />
//           {errors.targetSalesRs && <small className="error">{errors.targetSalesRs}</small>}

//           <label>Target Sales (Euro)</label>
//           <input name="targetSalesEuro" value={form.targetSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Euro)" />
//           {errors.targetSalesEuro && <small className="error">{errors.targetSalesEuro}</small>}

//           <label>No. of Target Customers</label>
//           <input name="targetCustomers" value={form.targetCustomers} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Number of Target Customers" />
//           {errors.targetCustomers && <small className="error">{errors.targetCustomers}</small>}

//           <label>New Customer Sales (Rs.)</label>
//           <input name="newCustomerSalesRs" value={form.newCustomerSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Rs.)" />
//           {errors.newCustomerSalesRs && <small className="error">{errors.newCustomerSalesRs}</small>}

//           <label>New Customer Sales (Euro)</label>
//           <input name="newCustomerSalesEuro" value={form.newCustomerSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Euro)" />
//           {errors.newCustomerSalesEuro && <small className="error">{errors.newCustomerSalesEuro}</small>}

//         </div>
//       </div>

//       <button className="save-btn" onClick={handleSubmit}>
//         {editData ? "Update" : "Save"}
//       </button>
//     </div>
//   );
// }






// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import "./SalesmanForm.css";
// import { Button } from "@mui/material";





// export default function SalesmanMaster({ editData, onBack,onSave, mode }) {
   
//   const emptyForm = {
//     salesmanName: "",
//     address: "",
//     city: "",
//     phone: "",
//     mobile: "",
//     email: "",
//     designation: "",
//     localAddress: "",
//     levelId: "",
//     branchId: "",
//     regionId: "",
//     managerId: "",
//     targetSalesRs: "",
//     targetSalesEuro: "",
//     newCustomerSalesRs: "",
//     newCustomerSalesEuro: "",
//     targetCustomers: ""
//   };




//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});
// const isViewMode = mode === "view";

//   // Dropdown data
//   const [levels, setLevels] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [managers, setManagers] = useState([]);
//   const [regions, setRegions] = useState([]);

//   // Load edit data
//   useEffect(() => {
//     if (editData) setForm(editData);
//   }, [editData]);

//   // Fetch dropdown data
//   useEffect(() => {
//     fetchLevels();
//     fetchBranches();
//     fetchRegions();
//     fetchManagers();
//   }, []);

//   const fetchLevels = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/levels");
//       setLevels(res.data);
//     } catch (err) {
//       console.error("Error fetching levels:", err);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/branches");
//       setBranches(res.data);
//     } catch (err) {
//       console.error("Error fetching branches:", err);
//     }
//   };

//   const fetchRegions = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/regions");
//       setRegions(res.data);
//     } catch (err) {
//       console.error("Error fetching regions:", err);
//     }
//   };

//   const fetchManagers = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/managers");
//       setManagers(res.data);
//     } catch (err) {
//       console.error("Error fetching managers:", err);
//     }
//   };

//   // const handleChange = (e) => {
//   //   const { name, value } = e.target;
//   //   setForm({ ...form, [name]: value });
//   //   setErrors({ ...errors, [name]: "" });
//   // };


// const handleChange = (e) => {
//   const { name, value } = e.target;

//   // Live validation
//   let error = validateField(name, value);

//   // Phone / Mobile: limit length to 12 digits
//   if (["phone", "mobile"].includes(name)) {
//     if (!/^\d*$/.test(value)) return; // block non-numbers

//     if (value.length > 12) {
//       setErrors({ ...errors, [name]: "Must be 10 or 12 digits only" });
//       return; // stop updating value
//     }
//   }

//   setForm({ ...form, [name]: value });
//   setErrors({ ...errors, [name]: error });
// };


//   const validateField = (name, value) => {
//     let error = "";

//     if (["salesmanName"].includes(name) && (!value || value.trim() === "")) error = "This field is required";
//     if (["salesmanName", "city", "designation"].includes(name) && value && !/^[a-zA-Z\s]*$/.test(value)) error = "Only characters allowed";
//     if (["address", "localAddress"].includes(name) && value && !/^[a-zA-Z0-9\s,.-]*$/.test(value)) error = "Invalid characters in address";
//     if (name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Invalid email format";
//    // if (["phone", "mobile"].includes(name) && value && !/^\d*$/.test(value)) error = "Only numbers allowed";
//     //if (["phone", "mobile"].includes(name) && value && !(value.length === 10 || value.length === 12)) error = "Must be 10 or 12 digits";

//     if (["phone", "mobile"].includes(name) && value) {
//   if (!/^\d+$/.test(value)) error = "Only numbers allowed";
//   else if (value.length !== 10 && value.length !== 12)
//     error = "Must be 10 or 12 digits";
// }


//     if (["targetSalesRs","targetSalesEuro","newCustomerSalesRs","newCustomerSalesEuro","targetCustomers"].includes(name) && value && !/^\d+$/.test(value)) error = "Only numbers allowed";

//     return error;
//   };

//   const handleBlur = (e) => {
//     const { name, value } = e.target;
//     setErrors({ ...errors, [name]: validateField(name, value) });
//   };

//   const sanitizePostData = (data) => ({
//     salesmanName: data.salesmanName || null,
//     address: data.address || null,
//     city: data.city || null,
//     phone: data.phone || null,
//     mobile: data.mobile || null,
//     email: data.email || null,
//     designation: data.designation || null,
//     localAddress: data.localAddress || null,
//     levelId: data.levelId ? parseInt(data.levelId) : null,
//     branchId: data.branchId ? parseInt(data.branchId) : null,
//     regionId: data.regionId ? parseInt(data.regionId) : null,
//     managerId: data.managerId ? parseInt(data.managerId) : null,
//     targetSalesRs: data.targetSalesRs ? parseFloat(data.targetSalesRs) : null,
//     targetSalesEuro: data.targetSalesEuro ? parseFloat(data.targetSalesEuro) : null,
//     newCustomerSalesRs: data.newCustomerSalesRs ? parseFloat(data.newCustomerSalesRs) : null,
//     newCustomerSalesEuro: data.newCustomerSalesEuro ? parseFloat(data.newCustomerSalesEuro) : null,
//     targetCustomers: data.targetCustomers ? parseInt(data.targetCustomers) : null
//   });


//   const handleSubmit = async () => {
//     const newErrors = {};
//     Object.keys(form).forEach((key) => {
//       const error = validateField(key, form[key]);
//       if (!form[key] || form[key].toString().trim() === "") newErrors[key] = "This field is required";
//       else if (error) newErrors[key] = error;
//     });

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       alert("Please fill all required fields correctly!");
//       return;
//     }

//     try {
//       const postData = sanitizePostData(form);
//       if (editData && editData.id) await axios.put(`http://localhost:5000/api/salesman/${editData.id}`, postData);
//       else await axios.post("http://localhost:5000/api/salesman", postData);
//       alert(editData ? "Salesman Updated!" : "Salesman Added!");
//       if (onSave) onSave();
//       setForm(emptyForm);
//       setErrors({});
//     } catch (err) {
//       console.error("Save error:", err.response?.data || err.message);
//       alert("Error while saving form!");
//     }
//   };

//   return (
//     <div className="page-container">
//       <div className="header">
        
        
// <h2>
//   {mode === "view"
//     ? "View Salesman"
//     : editData
//     ? "Edit Salesman"
//     : "Add New Salesman"}
// </h2>


//       {/* 🔹 BACK TO LIST BUTTON – TOP RIGHT */}
//       <Button
//         variant="outlined"
//         size="small"
//         onClick={onBack}
//       >
//         Back to List
//       </Button>
   

        
//       </div>

//       {/* Basic Details */}
//       <div className="card basic-card">
//         <h3>Basic Details</h3>
//         <div className="form-grid">

//           <label>Salesman Name</label>
// <input
//   name="salesmanName"
//   value={form.salesmanName}
//   onChange={handleChange}
//   onBlur={handleBlur}
//   placeholder="Enter Name"
//   disabled={isViewMode}
// />

//           {errors.salesmanName && <small className="error">{errors.salesmanName}</small>}

//           <label>Address</label>
//           <input name="address" value={form.address} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Address"  disabled={isViewMode}/>
//           {errors.address && <small className="error">{errors.address}</small>}

//           <label>City</label>
//           <input name="city" value={form.city} onChange={handleChange} onBlur={handleBlur} placeholder="Enter City"  disabled={isViewMode} />
//           {errors.city && <small className="error">{errors.city}</small>}

//           <label>Phone</label>
//          <input
//   name="phone"
//   maxLength={12}
//   value={form.phone}
//   onChange={handleChange}
//   placeholder="Enter Phone"
//    disabled={isViewMode}
// />
//           {errors.phone && <small className="error">{errors.phone}</small>}

//           <label>Mobile</label>
// <input
//   name="mobile"
//   maxLength={12}
//   value={form.mobile}
//   onChange={handleChange}
//   placeholder="Enter Mobile"
//    disabled={isViewMode}
// />
//           {errors.mobile && <small className="error">{errors.mobile}</small>}

//           <label>Email</label>
//           <input name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Email"  disabled={isViewMode}/>
//           {errors.email && <small className="error">{errors.email}</small>}

//           <label>Designation</label>
//           <input name="designation" value={form.designation} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Designation"  disabled={isViewMode} />
//           {errors.designation && <small className="error">{errors.designation}</small>}

//           <label>Local Address</label>
//           <input name="localAddress" value={form.localAddress} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Local Address"  disabled={isViewMode}/>
//           {errors.localAddress && <small className="error">{errors.localAddress}</small>}

//           {/* Level Dropdown */}
//           <label>Level</label>
//           <select name="levelId" value={form.levelId} onChange={handleChange} disabled={isViewMode}>
//             <option value="">Select Level</option>
//             {levels.map((lvl) => <option key={lvl.id} value={lvl.id}>{lvl.levelName}</option>)}
//           </select>

//           {/* Branch Dropdown */}
          
// <label>Branch</label>
//           <select name="branchId" value={form.branchId} onChange={handleChange}disabled={isViewMode}>
//   <option value="">Select Branch</option>
//   {branches.map((b) => (
//     <option key={b.branchId} value={b.branchId}>
//       {b.branchName}
//     </option>
//   ))}
// </select>

//           {/* Region Dropdown */}
//           <label>Region</label>
//           <select name="regionId" value={form.regionId} onChange={handleChange}disabled={isViewMode}>
//             <option value="">Select Region</option>
//             {regions.map((r) => <option key={r.id} value={r.id}>{r.regionName}</option>)}
//           </select>

//           {/* Manager Dropdown */}
          
// <label>Manager</label>
// <select name="managerId" value={form.managerId} onChange={handleChange}disabled={isViewMode}>
//   <option value="">Select Manager</option>
//   {managers.map(m => (
//     <option key={m.managerId} value={m.managerId}>{m.managerName}</option>
//   ))}
// </select>



//         </div>
//       </div>

//       {/* Sales Targets */}
//       <div className="card target-card">
//         <h3>Sales Targets</h3>
//         <div className="target-grid">

//           <label>Target Sales (Rs.)</label>
//           <input name="targetSalesRs" value={form.targetSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Rs.)" disabled={isViewMode}/>
//           {errors.targetSalesRs && <small className="error">{errors.targetSalesRs}</small>}

//           <label>Target Sales (Euro)</label>
//           <input name="targetSalesEuro" value={form.targetSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Euro)"disabled={isViewMode} />
//           {errors.targetSalesEuro && <small className="error">{errors.targetSalesEuro}</small>}

//           <label>No. of Target Customers</label>
//           <input name="targetCustomers" value={form.targetCustomers} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Number of Target Customers" disabled={isViewMode} />
//           {errors.targetCustomers && <small className="error">{errors.targetCustomers}</small>}

//           <label>New Customer Sales (Rs.)</label>
//           <input name="newCustomerSalesRs" value={form.newCustomerSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Rs.)" disabled={isViewMode}/>
//           {errors.newCustomerSalesRs && <small className="error">{errors.newCustomerSalesRs}</small>}

//           <label>New Customer Sales (Euro)</label>
//           <input name="newCustomerSalesEuro" value={form.newCustomerSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Euro)" disabled={isViewMode}/>
//           {errors.newCustomerSalesEuro && <small className="error">{errors.newCustomerSalesEuro}</small>}

//         </div>
//       </div>
// {mode !== "view" && (
//   <button className="save-btn" onClick={handleSubmit}>
//     {editData ? "Update" : "Save"}
//   </button>
// )}

//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./SalesmanForm.css";
// import { Button } from "@mui/material";

// export default function SalesmanMaster({ editData, onBack, onSave }) {
//   const emptyForm = {
//     salesmanName: "",
//     address: "",
//     city: "",
//     phone: "",
//     mobile: "",
//     email: "",
//     designation: "",
//     localAddress: "",
//     levelId: "",
//     branchId: "",
//     regionId: "",
//     managerId: "",
//     targetSalesRs: "",
//     targetSalesEuro: "",
//     newCustomerSalesRs: "",
//     newCustomerSalesEuro: "",
//     targetCustomers: ""
//   };

//   const [form, setForm] = useState(emptyForm);
//   const [errors, setErrors] = useState({});

//   // Dropdown data
//   const [levels, setLevels] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [managers, setManagers] = useState([]);
//   const [regions, setRegions] = useState([]);

//   // Load edit data
//   useEffect(() => {
//     if (editData) setForm(editData);
//   }, [editData]);

//   // Fetch dropdown data
//   useEffect(() => {
//     fetchLevels();
//     fetchBranches();
//     fetchRegions();
//     fetchManagers();
//   }, []);

//   const fetchLevels = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/levels");
//       setLevels(res.data);
//     } catch (err) {
//       console.error("Error fetching levels:", err);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/branches");
//       setBranches(res.data);
//     } catch (err) {
//       console.error("Error fetching branches:", err);
//     }
//   };

//   const fetchRegions = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/regions");
//       setRegions(res.data);
//     } catch (err) {
//       console.error("Error fetching regions:", err);
//     }
//   };

//   const fetchManagers = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/managers");
//       setManagers(res.data);
//     } catch (err) {
//       console.error("Error fetching managers:", err);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     // Live validation
//     let error = validateField(name, value);

//     // Phone / Mobile: limit length to 12 digits
//     if (["phone", "mobile"].includes(name)) {
//       if (!/^\d*$/.test(value)) return; // block non-numbers
//       if (value.length > 12) {
//         setErrors({ ...errors, [name]: "Must be 10 or 12 digits only" });
//         return; // stop updating value
//       }
//     }

//     setForm({ ...form, [name]: value });
//     setErrors({ ...errors, [name]: error });
//   };

//   const validateField = (name, value) => {
//     let error = "";

//     if (["salesmanName"].includes(name) && (!value || value.trim() === ""))
//       error = "This field is required";

//     if (["salesmanName", "city", "designation"].includes(name) && value && !/^[a-zA-Z\s]*$/.test(value))
//       error = "Only characters allowed";

//     if (["address", "localAddress"].includes(name) && value && !/^[a-zA-Z0-9\s,.-]*$/.test(value))
//       error = "Invalid characters in address";

//     if (name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
//       error = "Invalid email format";

//     if (["phone", "mobile"].includes(name) && value) {
//       if (!/^\d+$/.test(value)) error = "Only numbers allowed";
//       else if (value.length !== 10 && value.length !== 12) error = "Must be 10 or 12 digits";
//     }

//     if (
//       ["targetSalesRs", "targetSalesEuro", "newCustomerSalesRs", "newCustomerSalesEuro", "targetCustomers"].includes(name) &&
//       value &&
//       !/^\d+$/.test(value)
//     )
//       error = "Only numbers allowed";

//     return error;
//   };

//   const handleBlur = (e) => {
//     const { name, value } = e.target;
//     setErrors({ ...errors, [name]: validateField(name, value) });
//   };

//   const sanitizePostData = (data) => ({
//     salesmanName: data.salesmanName || null,
//     address: data.address || null,
//     city: data.city || null,
//     phone: data.phone || null,
//     mobile: data.mobile || null,
//     email: data.email || null,
//     designation: data.designation || null,
//     localAddress: data.localAddress || null,
//     levelId: data.levelId ? parseInt(data.levelId) : null,
//     branchId: data.branchId ? parseInt(data.branchId) : null,
//     regionId: data.regionId ? parseInt(data.regionId) : null,
//     managerId: data.managerId ? parseInt(data.managerId) : null,
//     targetSalesRs: data.targetSalesRs ? parseFloat(data.targetSalesRs) : null,
//     targetSalesEuro: data.targetSalesEuro ? parseFloat(data.targetSalesEuro) : null,
//     newCustomerSalesRs: data.newCustomerSalesRs ? parseFloat(data.newCustomerSalesRs) : null,
//     newCustomerSalesEuro: data.newCustomerSalesEuro ? parseFloat(data.newCustomerSalesEuro) : null,
//     targetCustomers: data.targetCustomers ? parseInt(data.targetCustomers) : null
//   });

//   const handleSubmit = async () => {
//     const newErrors = {};
//     Object.keys(form).forEach((key) => {
//       const error = validateField(key, form[key]);
//       if (!form[key] || form[key].toString().trim() === "") newErrors[key] = "This field is required";
//       else if (error) newErrors[key] = error;
//     });

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       alert("Please fill all required fields correctly!");
//       return;
//     }

//     try {
//       const postData = sanitizePostData(form);
//       if (editData && editData.id)
//         await axios.put(`http://localhost:5000/api/salesman/${editData.id}`, postData);
//       else
//         await axios.post("http://localhost:5000/api/salesman", postData);

//       alert(editData ? "Salesman Updated!" : "Salesman Added!");
//       if (onSave) onSave();
//       setForm(emptyForm);
//       setErrors({});
//     } catch (err) {
//       console.error("Save error:", err.response?.data || err.message);
//       alert("Error while saving form!");
//     }
//   };

//   return (
//     <div className="page-container">
//       <div className="header">
//         <h2>{editData ? "Edit Salesman" : "Add New Salesman"}</h2>
//         {/* 🔹 BACK TO LIST BUTTON – TOP RIGHT */}
//         <Button variant="outlined" size="small" onClick={onBack}>
//           Back to List
//         </Button>
//       </div>

//       {/* Basic Details */}
//       <div className="card basic-card">
//         <h3>Basic Details</h3>
//         <div className="form-grid">
//           <label>Salesman Name</label>
//           <input name="salesmanName" value={form.salesmanName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Name" />
//           {errors.salesmanName && <small className="error">{errors.salesmanName}</small>}

//           <label>Address</label>
//           <input name="address" value={form.address} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Address" />
//           {errors.address && <small className="error">{errors.address}</small>}

//           <label>City</label>
//           <input name="city" value={form.city} onChange={handleChange} onBlur={handleBlur} placeholder="Enter City" />
//           {errors.city && <small className="error">{errors.city}</small>}

//           <label>Phone</label>
//           <input name="phone" maxLength={12} value={form.phone} onChange={handleChange} placeholder="Enter Phone" />
//           {errors.phone && <small className="error">{errors.phone}</small>}

//           <label>Mobile</label>
//           <input name="mobile" maxLength={12} value={form.mobile} onChange={handleChange} placeholder="Enter Mobile" />
//           {errors.mobile && <small className="error">{errors.mobile}</small>}

//           <label>Email</label>
//           <input name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Email" />
//           {errors.email && <small className="error">{errors.email}</small>}

//           <label>Designation</label>
//           <input name="designation" value={form.designation} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Designation" />
//           {errors.designation && <small className="error">{errors.designation}</small>}

//           <label>Local Address</label>
//           <input name="localAddress" value={form.localAddress} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Local Address" />
//           {errors.localAddress && <small className="error">{errors.localAddress}</small>}

//           {/* Level Dropdown */}
//           <label>Level</label>
//           <select name="levelId" value={form.levelId} onChange={handleChange}>
//             <option value="">Select Level</option>
//             {levels.map((lvl) => <option key={lvl.id} value={lvl.id}>{lvl.levelName}</option>)}
//           </select>

//           {/* Branch Dropdown */}
//           <label>Branch</label>
//           <select name="branchId" value={form.branchId} onChange={handleChange}>
//             <option value="">Select Branch</option>
//             {branches.map((b) => (
//               <option key={b.branchId} value={b.branchId}>
//                 {b.branchName}
//               </option>
//             ))}
//           </select>

//           {/* Region Dropdown */}
//           <label>Region</label>
//           <select name="regionId" value={form.regionId} onChange={handleChange}>
//             <option value="">Select Region</option>
//             {regions.map((r) => <option key={r.id} value={r.id}>{r.regionName}</option>)}
//           </select>

//           {/* Manager Dropdown */}
//           <label>Manager</label>
//           <select name="managerId" value={form.managerId} onChange={handleChange}>
//             <option value="">Select Manager</option>
//             {managers.map(m => (
//               <option key={m.managerId} value={m.managerId}>{m.managerName}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Sales Targets */}
//       <div className="card target-card">
//         <h3>Sales Targets</h3>
//         <div className="target-grid">
//           <label>Target Sales (Rs.)</label>
//           <input name="targetSalesRs" value={form.targetSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Rs.)" />
//           {errors.targetSalesRs && <small className="error">{errors.targetSalesRs}</small>}

//           <label>Target Sales (Euro)</label>
//           <input name="targetSalesEuro" value={form.targetSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Euro)" />
//           {errors.targetSalesEuro && <small className="error">{errors.targetSalesEuro}</small>}

//           <label>No. of Target Customers</label>
//           <input name="targetCustomers" value={form.targetCustomers} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Number of Target Customers" />
//           {errors.targetCustomers && <small className="error">{errors.targetCustomers}</small>}

//           <label>New Customer Sales (Rs.)</label>
//           <input name="newCustomerSalesRs" value={form.newCustomerSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Rs.)" />
//           {errors.newCustomerSalesRs && <small className="error">{errors.newCustomerSalesRs}</small>}

//           <label>New Customer Sales (Euro)</label>
//           <input name="newCustomerSalesEuro" value={form.newCustomerSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Euro)" />
//           {errors.newCustomerSalesEuro && <small className="error">{errors.newCustomerSalesEuro}</small>}
//         </div>
//       </div>

//       <button className="save-btn" onClick={handleSubmit}>
//         {editData ? "Update" : "Save"}
//       </button>
//     </div>
//   );
// }








import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SalesmanForm.css";
import { Button } from "@mui/material";

export default function SalesmanMaster({ editData, onBack, onSave,isView=false }) {
  const emptyForm = {
    salesmanName: "",
    address: "",
    city: "",
    phone: "",
    mobile: "",
    email: "",
    designation: "",
    localAddress: "",
    levelId: "",
    branchId: "",
    regionId: "",
    managerId: "",
    targetSalesRs: "",
    targetSalesEuro: "",
    newCustomerSalesRs: "",
    newCustomerSalesEuro: "",
    targetCustomers: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Dropdown data
  const [levels, setLevels] = useState([]);
  const [branches, setBranches] = useState([]);
  const [managers, setManagers] = useState([]);
  const [regions, setRegions] = useState([]);

  // Load edit data
  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  // Fetch dropdown data
  useEffect(() => {
    fetchLevels();
    fetchBranches();
    fetchRegions();
    fetchManagers();
  }, []);

  const fetchLevels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/levels");
      setLevels(res.data);
    } catch (err) {
      console.error("Error fetching levels:", err);
    }
  };

  const fetchBranches = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/branches");
      setBranches(res.data);
    } catch (err) {
      console.error("Error fetching branches:", err);
    }
  };

  const fetchRegions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/regions");
      setRegions(res.data);
    } catch (err) {
      console.error("Error fetching regions:", err);
    }
  };

  const fetchManagers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/managers");
      setManagers(res.data);
    } catch (err) {
      console.error("Error fetching managers:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Live validation
    let error = validateField(name, value);

    // Phone / Mobile: limit length to 12 digits
    if (["phone", "mobile"].includes(name)) {
      if (!/^\d*$/.test(value)) return; // block non-numbers
      if (value.length > 12) {
        setErrors({ ...errors, [name]: "Must be 10 or 12 digits only" });
        return; // stop updating value
      }
    }

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: error });
  };

  const validateField = (name, value) => {
    let error = "";

    if (["salesmanName"].includes(name) && (!value || value.trim() === ""))
      error = "This field is required";

    if (["salesmanName", "city", "designation"].includes(name) && value && !/^[a-zA-Z\s]*$/.test(value))
      error = "Only characters allowed";

    if (["address", "localAddress"].includes(name) && value && !/^[a-zA-Z0-9\s,.-]*$/.test(value))
      error = "Invalid characters in address";

    if (name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      error = "Invalid email format";

    if (["phone", "mobile"].includes(name) && value) {
      if (!/^\d+$/.test(value)) error = "Only numbers allowed";
      else if (value.length !== 10 && value.length !== 12) error = "Must be 10 or 12 digits";
    }

    if (
      ["targetSalesRs", "targetSalesEuro", "newCustomerSalesRs", "newCustomerSalesEuro", "targetCustomers"].includes(name) &&
      value &&
      !/^\d+$/.test(value)
    )
      error = "Only numbers allowed";

    return error;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const sanitizePostData = (data) => ({
    salesmanName: data.salesmanName || null,
    address: data.address || null,
    city: data.city || null,
    phone: data.phone || null,
    mobile: data.mobile || null,
    email: data.email || null,
    designation: data.designation || null,
    localAddress: data.localAddress || null,
    levelId: data.levelId ? parseInt(data.levelId) : null,
    branchId: data.branchId ? parseInt(data.branchId) : null,
    regionId: data.regionId ? parseInt(data.regionId) : null,
    managerId: data.managerId ? parseInt(data.managerId) : null,
    targetSalesRs: data.targetSalesRs ? parseFloat(data.targetSalesRs) : null,
    targetSalesEuro: data.targetSalesEuro ? parseFloat(data.targetSalesEuro) : null,
    newCustomerSalesRs: data.newCustomerSalesRs ? parseFloat(data.newCustomerSalesRs) : null,
    newCustomerSalesEuro: data.newCustomerSalesEuro ? parseFloat(data.newCustomerSalesEuro) : null,
    targetCustomers: data.targetCustomers ? parseInt(data.targetCustomers) : null
  });

  const handleSubmit = async () => {
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (!form[key] || form[key].toString().trim() === "") newErrors[key] = "This field is required";
      else if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert("Please fill all required fields correctly!");
      return;
    }

    try {
      const postData = sanitizePostData(form);
      if (editData && editData.id)
        await axios.put(`http://localhost:5000/api/salesman/${editData.id}`, postData);
      else
        await axios.post("http://localhost:5000/api/salesman", postData);

      alert(editData ? "Salesman Updated!" : "Salesman Added!");
      if (onSave) onSave();
      setForm(emptyForm);
      setErrors({});
    } catch (err) {
      console.error("Save error:", err.response?.data || err.message);
      alert("Error while saving form!");
    }
  };

  return (
    <div className="page-container">
      <div className="header">
<h2>
  {isView
    ? "View Salesman"
    : editData
    ? "Edit Salesman"
    : "Add New Salesman"}
</h2>

        {/* 🔹 BACK TO LIST BUTTON – TOP RIGHT */}
        <Button variant="outlined" size="small" onClick={onBack}>
          Back to List
        </Button>
      </div>

      {/* Basic Details */}
      <div className="card basic-card">
        <h3>Basic Details</h3>
        <div className="form-grid">
          <label>Salesman Name</label>
          <input name="salesmanName" value={form.salesmanName} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Name" disabled={isView} />
          {errors.salesmanName && <small className="error">{errors.salesmanName}</small>}

          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Address" disabled={isView} />
          {errors.address && <small className="error">{errors.address}</small>}

          <label>City</label>
          <input name="city" value={form.city} onChange={handleChange} onBlur={handleBlur} placeholder="Enter City" disabled={isView} />
          {errors.city && <small className="error">{errors.city}</small>}

          <label>Phone</label>
          <input name="phone" maxLength={12} value={form.phone} onChange={handleChange} placeholder="Enter Phone" disabled={isView}/>
          {errors.phone && <small className="error">{errors.phone}</small>}

          <label>Mobile</label>
          <input name="mobile" maxLength={12} value={form.mobile} onChange={handleChange} placeholder="Enter Mobile" disabled={isView}/>
          {errors.mobile && <small className="error">{errors.mobile}</small>}

          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Email" disabled={isView}/>
          {errors.email && <small className="error">{errors.email}</small>}

          <label>Designation</label>
          <input name="designation" value={form.designation} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Designation" disabled={isView}/>
          {errors.designation && <small className="error">{errors.designation}</small>}

          <label>Local Address</label>
          <input name="localAddress" value={form.localAddress} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Local Address" disabled={isView}/>
          {errors.localAddress && <small className="error">{errors.localAddress}</small>}

          {/* Level Dropdown */}
          <label>Level</label>
          <select name="levelId" value={form.levelId} onChange={handleChange} disabled={isView}>
            <option value="">Select Level</option>
            {levels.map((lvl) => <option key={lvl.id} value={lvl.id}>{lvl.levelName}</option>)}
          </select>

          {/* Branch Dropdown */}
          <label>Branch</label>
          <select name="branchId" value={form.branchId} onChange={handleChange} disabled={isView}>
            <option value="">Select Branch</option>
            {branches.map((b) => (
              <option key={b.branchId} value={b.branchId}>
                {b.branchName}
              </option>
            ))}
          </select>

          {/* Region Dropdown */}
          <label>Region</label>
          <select name="regionId" value={form.regionId} onChange={handleChange} disabled={isView}>
            <option value="">Select Region</option>
            {regions.map((r) => <option key={r.id} value={r.id}>{r.regionName}</option>)}
          </select>

          {/* Manager Dropdown */}
          <label>Manager</label>
          <select name="managerId" value={form.managerId} onChange={handleChange} disabled={isView}>
            <option value="">Select Manager</option>
            {managers.map(m => (
              <option key={m.managerId} value={m.managerId}>{m.managerName}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Sales Targets */}
      <div className="card target-card">
        <h3>Sales Targets</h3>
        <div className="target-grid">
          <label>Target Sales (Rs.)</label>
          <input name="targetSalesRs" value={form.targetSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Rs.)"  disabled={isView}/>
          {errors.targetSalesRs && <small className="error">{errors.targetSalesRs}</small>}

          <label>Target Sales (Euro)</label>
          <input name="targetSalesEuro" value={form.targetSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Target Sales (Euro)"  disabled={isView}/>
          {errors.targetSalesEuro && <small className="error">{errors.targetSalesEuro}</small>}

          <label>No. of Target Customers</label>
          <input name="targetCustomers" value={form.targetCustomers} onChange={handleChange} onBlur={handleBlur} placeholder="Enter Number of Target Customers" disabled={isView}/>
          {errors.targetCustomers && <small className="error">{errors.targetCustomers}</small>}

          <label>New Customer Sales (Rs.)</label>
          <input name="newCustomerSalesRs" value={form.newCustomerSalesRs} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Rs.)" disabled={isView}/>
          {errors.newCustomerSalesRs && <small className="error">{errors.newCustomerSalesRs}</small>}

          <label>New Customer Sales (Euro)</label>
          <input name="newCustomerSalesEuro" value={form.newCustomerSalesEuro} onChange={handleChange} onBlur={handleBlur} placeholder="Enter New Customer Sales (Euro)" disabled={isView}/>
          {errors.newCustomerSalesEuro && <small className="error">{errors.newCustomerSalesEuro}</small>}
        </div>
      </div>

    {!isView && (
  <button className="save-btn" onClick={handleSubmit}>
    {editData ? "Update" : "Save"}
  </button>
)}

    
    </div>
  );
}

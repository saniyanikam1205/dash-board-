

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./FollowupForm.css";

// export default function FollowupForm() {
//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",           // empty by default
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",      // empty by default
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     // Fetch accounts
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error("Accounts fetch error:", err));

//     // Fetch next followup number
//     axios.get("http://localhost:5000/api/followups/next")
//       .then(res => setFollowupNo(res.data.next_no))
//       .catch(err => console.error("Next followup fetch error:", err));
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value
//     }));
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
//     if (!formData.account_id) newErrors.account_id = "Please select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validate()) return; // Stop submission if validation fails

//     const dataToSubmit = { ...formData }; // send only filled dates

//     axios.post("http://localhost:5000/api/followups", dataToSubmit)
//       .then(res => alert(res.data.message))
//       .catch(err => {
//         console.error("Submit error:", err);
//         alert(err.response?.data?.message || "Server error");
//       });
//   };

//   return (
//     <div className="dashboard-card">
//       <h2 className="card-header">Followup Form</h2>
//       <form onSubmit={handleSubmit}>
//         {/* Followup No */}
//         <div className="form-group">
//           <label>Followup No</label>
//           <input type="text" value={followupNo} readOnly className="readonly-input" />
//         </div>

//         {/* Two-column Dates */}
//         <div className="grid-two">
//           <div className="form-group">
//             <label>Followup Date</label>
//             <input
//               type="date"
//               name="followup_date"
//               value={formData.followup_date}
//               onChange={handleChange}
//               placeholder="Select followup date"
//             />
//             {errors.followup_date && <span className="error">{errors.followup_date}</span>}
//           </div>
//           <div className="form-group">
//             <label>Next Followup Date</label>
//             <input
//               type="date"
//               name="next_followup_date"
//               value={formData.next_followup_date}
//               onChange={handleChange}
//               placeholder="Select next followup date"
//             />
//             {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         {/* Account Dropdown */}
//         <div className="form-group">
//           <label>Account Name</label>
//           <select
//             name="account_id"
//             value={formData.account_id}
//             onChange={handleChange}
//           >
//             <option value="">Select Account</option>
//             {accounts.map(a => (
//               <option key={a.account_id} value={a.account_id}>{a.account_name}</option>
//             ))}
//           </select>
//           {errors.account_id && <span className="error">{errors.account_id}</span>}
//         </div>

//         {/* Attn */}
//         <div className="form-group">
//           <label>Attn</label>
//           <input
//             type="text"
//             name="attn"
//             value={formData.attn}
//             onChange={handleChange}
//             placeholder="Enter attention name"
//           />
//         </div>

//         {/* Notes */}
//         <div className="form-group">
//           <label>Notes</label>
//           <textarea
//             name="notes"
//             value={formData.notes}
//             onChange={handleChange}
//             placeholder="Add notes here..."
//           />
//           {errors.notes && <span className="error">{errors.notes}</span>}
//         </div>

//         {/* Checkbox */}
//         <div className="form-group flex items-center space-x-2">
//           <input
//             type="checkbox"
//             name="no_followup_required"
//             checked={formData.no_followup_required}
//             onChange={handleChange}
//           />
//           <label>No Followup Required</label>
//         </div>

//         {/* Submit */}
//         <div className="form-group">
//           <button type="submit">Save Followup</button>
//         </div>
//       </form>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./FollowupForm.css";

// export default function FollowupForm() {
//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error("Accounts fetch error:", err));

//     axios.get("http://localhost:5000/api/followups/next")
//       .then(res => setFollowupNo(res.data.next_no))
//       .catch(err => console.error("Next followup fetch error:", err));
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value
//     }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
//     if (!formData.account_id) newErrors.account_id = "Please select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const dataToSubmit = { ...formData };

//     axios.post("http://localhost:5000/api/followups", dataToSubmit)
//       .then(res => alert(res.data.message))
//       .catch(err => alert(err.response?.data?.message || "Server error"));
//   };

//   return (
//     <div className="mnc-card">
//       <h2 className="mnc-header">Followup Form</h2>
//       <form onSubmit={handleSubmit}>
//         {/* Followup No */}
//         <div className="form-group">
//           <label>Followup No</label>
//           <input type="text" value={followupNo} readOnly className="readonly-input" />
//         </div>

//         {/* Dates Grid */}
//         <div className="grid-two">
//           <div className="form-group">
//             <label>Followup Date</label>
//             <input
//               type="date"
//               name="followup_date"
//               value={formData.followup_date}
//               onChange={handleChange}
//               className={errors.followup_date ? "input-error" : ""}
//             />
//             {errors.followup_date && <span className="error">{errors.followup_date}</span>}
//           </div>
//           <div className="form-group">
//             <label>Next Followup Date</label>
//             <input
//               type="date"
//               name="next_followup_date"
//               value={formData.next_followup_date}
//               onChange={handleChange}
//               className={errors.next_followup_date ? "input-error" : ""}
//             />
//             {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         {/* Account Dropdown */}
//         <div className="form-group">
//           <label>Account Name</label>
//           <select
//             name="account_id"
//             value={formData.account_id}
//             onChange={handleChange}
//             className={errors.account_id ? "input-error" : ""}
//           >
//             <option value="">Select Account</option>
//             {accounts.map(a => (
//               <option key={a.account_id} value={a.account_id}>{a.account_name}</option>
//             ))}
//           </select>
//           {errors.account_id && <span className="error">{errors.account_id}</span>}
//         </div>

//         {/* Attn */}
//         <div className="form-group">
//           <label>Attn</label>
//           <input
//             type="text"
//             name="attn"
//             value={formData.attn}
//             onChange={handleChange}
//             placeholder="Enter attention name"
//           />
//         </div>

//         {/* Notes */}
//         <div className="form-group">
//           <label>Notes</label>
//           <textarea
//             name="notes"
//             value={formData.notes}
//             onChange={handleChange}
//             placeholder="Add notes here..."
//             className={errors.notes ? "input-error" : ""}
//           />
//           {errors.notes && <span className="error">{errors.notes}</span>}
//         </div>

//         {/* Checkbox */}
//         <div className="form-group flex items-center space-x-2">
//           <input
//             type="checkbox"
//             name="no_followup_required"
//             checked={formData.no_followup_required}
//             onChange={handleChange}
//           />
//           <label>No Followup Required</label>
//         </div>

//         {/* Submit */}
//         <div className="form-group">
//           <button type="submit" className="mnc-btn">Save Followup</button>
//         </div>
//       </form>
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// export default function FollowupForm() {
//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error("Accounts fetch error:", err));

//     axios.get("http://localhost:5000/api/followups/next")
//       .then(res => setFollowupNo(res.data.next_no))
//       .catch(err => console.error("Next followup fetch error:", err));
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value
//     }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
//     if (!formData.account_id) newErrors.account_id = "Please select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const dataToSubmit = { ...formData };

//     axios.post("http://localhost:5000/api/followups", dataToSubmit)
//       .then(res => alert(res.data.message))
//       .catch(err => alert(err.response?.data?.message || "Server error"));
//   };

//   return (
//     <div style={{
//       minHeight: "100vh",
//       padding: "50px 70px",
//       background: "#f7f7f9",
//       fontFamily: "'Segoe UI', Inter, sans-serif"
//     }}>
//       {/* Header */}
//       <div style={{ marginBottom: "35px" }}>
//         <button
//           onClick={() => window.history.back()}
//           style={{
//             background: "transparent",
//             color: "#6F2C91",
//             border: "1px solid #6F2C91",
//             borderRadius: "6px",
//             padding: "6px 16px",
//             fontSize: "14px",
//             cursor: "pointer",
//             marginBottom: "18px"
//           }}
//         >
//           ← Back
//         </button>
//         <h1 style={{ fontSize: "34px", color: "#1a1a1a", marginBottom: "8px" }}>Followup Form</h1>
//         <p style={{ fontSize: "16px", color: "#666" }}>Add new followup and schedule next action</p>
//       </div>

//       {/* Card */}
//       <div style={{
//         background: "#ffffff",
//         padding: "40px",
//         borderRadius: "10px",
//         borderLeft: "6px solid #6F2C91",
//         boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
//         maxWidth: "900px"
//       }}>
//         {/* Followup No */}
//         <div style={{ marginBottom: "25px" }}>
//           <label style={{ fontSize: "15px", fontWeight: "600", color: "#333", display: "block", marginBottom: "8px" }}>Followup No</label>
//           <input type="text" value={followupNo} readOnly style={{
//             width: "100%",
//             padding: "14px",
//             fontSize: "15px",
//             borderRadius: "6px",
//             border: "1px solid #dcdcdc",
//             backgroundColor: "#f5f5f5",
//             cursor: "not-allowed"
//           }}/>
//         </div>

//         {/* Two-column Dates */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "25px" }}>
//           <div>
//             <label style={{ fontSize: "15px", fontWeight: "600", color: "#333", display: "block", marginBottom: "8px" }}>Followup Date</label>
//             <input type="date" name="followup_date" value={formData.followup_date} onChange={handleChange}
//               style={{
//                 width: "100%",
//                 padding: "14px",
//                 fontSize: "15px",
//                 borderRadius: "6px",
//                 border: errors.followup_date ? "1px solid #e74c3c" : "1px solid #dcdcdc",
//                 outline: "none"
//               }}
//               onFocus={(e) => e.target.style.borderColor = "#6F2C91"}
//               onBlur={(e) => e.target.style.borderColor = errors.followup_date ? "#e74c3c" : "#dcdcdc"}
//             />
//             {errors.followup_date && <span style={{ color: "#e74c3c", fontSize: "12px" }}>{errors.followup_date}</span>}
//           </div>
//           <div>
//             <label style={{ fontSize: "15px", fontWeight: "600", color: "#333", display: "block", marginBottom: "8px" }}>Next Followup Date</label>
//             <input type="date" name="next_followup_date" value={formData.next_followup_date} onChange={handleChange}
//               style={{
//                 width: "100%",
//                 padding: "14px",
//                 fontSize: "15px",
//                 borderRadius: "6px",
//                 border: errors.next_followup_date ? "1px solid #e74c3c" : "1px solid #dcdcdc",
//                 outline: "none"
//               }}
//               onFocus={(e) => e.target.style.borderColor = "#6F2C91"}
//               onBlur={(e) => e.target.style.borderColor = errors.next_followup_date ? "#e74c3c" : "#dcdcdc"}
//             />
//             {errors.next_followup_date && <span style={{ color: "#e74c3c", fontSize: "12px" }}>{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         {/* Account Dropdown */}
//         <div style={{ marginBottom: "25px" }}>
//           <label style={{ fontSize: "15px", fontWeight: "600", color: "#333", display: "block", marginBottom: "8px" }}>Account Name</label>
//           <select name="account_id" value={formData.account_id} onChange={handleChange}
//             style={{
//               width: "100%",
//               padding: "14px",
//               fontSize: "15px",
//               borderRadius: "6px",
//               border: errors.account_id ? "1px solid #e74c3c" : "1px solid #dcdcdc",
//               outline: "none"
//             }}
//             onFocus={(e) => e.target.style.borderColor = "#6F2C91"}
//             onBlur={(e) => e.target.style.borderColor = errors.account_id ? "#e74c3c" : "#dcdcdc"}
//           >
//             <option value="">Select Account</option>
//             {accounts.map(a => <option key={a.account_id} value={a.account_id}>{a.account_name}</option>)}
//           </select>
//           {errors.account_id && <span style={{ color: "#e74c3c", fontSize: "12px" }}>{errors.account_id}</span>}
//         </div>

//         {/* Attn */}
//         <div style={{ marginBottom: "25px" }}>
//           <label style={{ fontSize: "15px", fontWeight: "600", color: "#333", display: "block", marginBottom: "8px" }}>Attn</label>
//           <input type="text" name="attn" value={formData.attn} onChange={handleChange}
//             placeholder="Enter attention name"
//             style={{
//               width: "100%",
//               padding: "14px",
//               fontSize: "15px",
//               borderRadius: "6px",
//               border: "1px solid #dcdcdc",
//               outline: "none"
//             }}
//             onFocus={(e) => e.target.style.borderColor = "#6F2C91"}
//             onBlur={(e) => e.target.style.borderColor = "#dcdcdc"}
//           />
//         </div>

//         {/* Notes */}
//         <div style={{ marginBottom: "25px" }}>
//           <label style={{ fontSize: "15px", fontWeight: "600", color: "#333", display: "block", marginBottom: "8px" }}>Notes</label>
//           <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Add notes here..."
//             style={{
//               width: "100%",
//               padding: "14px",
//               fontSize: "15px",
//               borderRadius: "6px",
//               border: errors.notes ? "1px solid #e74c3c" : "1px solid #dcdcdc",
//               outline: "none",
//               minHeight: "100px"
//             }}
//             onFocus={(e) => e.target.style.borderColor = "#6F2C91"}
//             onBlur={(e) => e.target.style.borderColor = errors.notes ? "#e74c3c" : "#dcdcdc"}
//           />
//           {errors.notes && <span style={{ color: "#e74c3c", fontSize: "12px" }}>{errors.notes}</span>}
//         </div>

//         {/* Checkbox */}
//         <div style={{ marginBottom: "30px", display: "flex", alignItems: "center", gap: "10px" }}>
//           <input type="checkbox" name="no_followup_required" checked={formData.no_followup_required} onChange={handleChange}
//             style={{ width: "18px", height: "18px", accentColor: "#6F2C91" }} />
//           <label style={{ fontSize: "15px", color: "#444" }}>No Followup Required</label>
//         </div>

//         {/* Submit Button */}
//         <button onClick={handleSubmit} style={{
//           padding: "14px 34px",
//           fontSize: "15px",
//           background: "#6F2C91",
//           color: "#fff",
//           border: "none",
//           borderRadius: "6px",
//           cursor: "pointer",
//           fontWeight: "500"
//         }}
//         onMouseEnter={(e) => e.target.style.background = "#5a2375"}
//         onMouseLeave={(e) => e.target.style.background = "#6F2C91"}>
//           Save Followup
//         </button>
//       </div>
//     </div>
//   );
// }




//These is correct as i want

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./FollowupForm.css";



// export default function FollowupForm() {
//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error("Accounts fetch error:", err));

//     axios.get("http://localhost:5000/api/followups/next")
//       .then(res => setFollowupNo(res.data.next_no))
//       .catch(err => console.error("Next followup fetch error:", err));
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value
//     }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
//     if (!formData.account_id) newErrors.account_id = "Please select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     axios.post("http://localhost:5000/api/followups", formData)
//       .then(res => alert(res.data.message))
//       .catch(err => alert(err.response?.data?.message || "Server error"));
//   };

//   return (
//     <div className="mnc-form-page">
//       {/* <div className="form-header">
//         <button className="back-btn" onClick={() => window.history.back()}>← Back  To Table</button>
//         <h1>Payment Followup Form</h1>
//         <p>Add new followup and schedule next action</p>
//       </div> */}
// <div className="form-header">
//   <div>
//     <h1>Payment Followup Form</h1>
//     <p>Add new followup and schedule next action</p>
//   </div>

//   <button className="back-btn" onClick={() => window.history.back()}>
//     ← Back To Table
//   </button>
// </div>


    
//       <div className="mnc-card">
//         {/* Followup No */}
//         <div className="form-group">
//           <label>Followup No</label>
//           <input type="text" value={followupNo} readOnly className="readonly-input" />
//         </div>

//         {/* Dates Grid */}
//         <div className="grid-two">
//           <div className="form-group">
//             <label>Followup Date</label>
//             <input
//               type="date"
//               name="followup_date"
//               value={formData.followup_date}
//               onChange={handleChange}
//               className={errors.followup_date ? "input-error" : ""}
//             />
//             {errors.followup_date && <span className="error">{errors.followup_date}</span>}
//           </div>
//           <div className="form-group">
//             <label>Next Followup Date</label>
//             <input
//               type="date"
//               name="next_followup_date"
//               value={formData.next_followup_date}
//               onChange={handleChange}
//               className={errors.next_followup_date ? "input-error" : ""}
//             />
//             {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         {/* Account Dropdown */}
//         <div className="form-group">
//           <label>Account Name</label>
//           <select
//             name="account_id"
//             value={formData.account_id}
//             onChange={handleChange}
//             className={errors.account_id ? "input-error" : ""}
//           >
//             <option value="">Select Account</option>
//             {accounts.map(a => (
//               <option key={a.account_id} value={a.account_id}>{a.account_name}</option>
//             ))}
//           </select>
//           {errors.account_id && <span className="error">{errors.account_id}</span>}
//         </div>

//         {/* Attn */}
//         <div className="form-group">
//           <label>Attn</label>
//           <input
//             type="text"
//             name="attn"
//             value={formData.attn}
//             onChange={handleChange}
//             placeholder="Enter attention name"
//           />
//         </div>

//         {/* Notes */}
//         <div className="form-group">
//           <label>Notes</label>
//           <textarea
//             name="notes"
//             value={formData.notes}
//             onChange={handleChange}
//             placeholder="Add notes here..."
//             className={errors.notes ? "input-error" : ""}
//           />
//           {errors.notes && <span className="error">{errors.notes}</span>}
//         </div>

//         {/* Checkbox */}
//         <div className="form-group checkbox-group">
//           <input
//             type="checkbox"
//             name="no_followup_required"
//             checked={formData.no_followup_required}
//             onChange={handleChange}
//           />
//           <label>No Followup Required</label>
//         </div>

//         {/* Submit Button */}
//         {/* Submit Button */}
// <div className="form-actions">
//   <button onClick={handleSubmit} className="mnc-btn">
//     Save Followup
//   </button>
// </div>

//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";
// import "./FollowupForm.css";

// export default function FollowupForm() {
//   const { id } = useParams();   // followup id for edit
//   const navigate = useNavigate();

//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   // Fetch accounts
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   // Fetch next followup number or existing data if editing
//   useEffect(() => {
//     if (id) {
//       axios.get(`http://localhost:5000/api/followups/${id}`)
//         .then(res => setFormData({
//           followup_date: res.data.followup_date || "",
//           account_id: res.data.account_id || "",
//           attn: res.data.attn || "",
//           notes: res.data.notes || "",
//           next_followup_date: res.data.next_followup_date || "",
//           no_followup_required: res.data.no_followup_required || false
//         }))
//         .catch(err => console.error(err));
//       setFollowupNo(id); // optional, display id
//     } else {
//       axios.get("http://localhost:5000/api/followups/next")
//         .then(res => setFollowupNo(res.data.nextFollowupNo))
//         .catch(err => console.error(err));
//     }
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
//     if (!formData.account_id) newErrors.account_id = "Please select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

// const handleSubmit = (e) => {
//   e.preventDefault();
//   if (!validate()) return;

//   if (id) {
//     // Update existing followup
//     axios.put(`http://localhost:5000/api/followups/${id}`, formData)
//       .then(res => {
//         alert(res.data.message);
//         navigate("/sales/payment-followup"); // back to table
//       })
//       .catch(err => alert(err.response?.data?.message || "Server error"));
//   } else {
//     // Create new followup
//     axios.post("http://localhost:5000/api/followups", formData)
//       .then(res => {
//         alert(res.data.message);
//         navigate("/sales/payment-followup"); // back to table
//       })
//       .catch(err => alert(err.response?.data?.message || "Server error"));
//   }
// };

//   return (
//     <div className="mnc-form-page">
//       <div className="form-header">
//         <div>
//           <h1>Payment Followup Form</h1>
//           <p>{id ? "Edit Followup" : "Add New Followup"}</p>
//         </div>
//         <button className="back-btn" onClick={() => navigate("/sales/payment-followup")}>
//           ← Back To Table
//         </button>
//       </div>

//       <div className="mnc-card">
//         <div className="form-group">
//           <label>Followup No</label>
//           <input type="text" value={followupNo} readOnly className="readonly-input" />
//         </div>

//         <div className="grid-two">
//           <div className="form-group">
//             <label>Followup Date</label>
//             <input type="date" name="followup_date" value={formData.followup_date || ""} onChange={handleChange} className={errors.followup_date ? "input-error" : ""} />
//             {errors.followup_date && <span className="error">{errors.followup_date}</span>}
//           </div>
//           <div className="form-group">
//             <label>Next Followup Date</label>
//             <input type="date" name="next_followup_date" value={formData.next_followup_date || ""} onChange={handleChange} className={errors.next_followup_date ? "input-error" : ""} />
//             {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         <div className="form-group">
//           <label>Account Name</label>
//           <select name="account_id" value={formData.account_id || ""} onChange={handleChange} className={errors.account_id ? "input-error" : ""}>
//             <option value="">Select Account</option>
//             {accounts.map(a => <option key={a.account_id} value={a.account_id}>{a.account_name}</option>)}
//           </select>
//           {errors.account_id && <span className="error">{errors.account_id}</span>}
//         </div>

//         <div className="form-group">
//           <label>Attn</label>
//           <input type="text" name="attn" value={formData.attn || ""} onChange={handleChange} placeholder="Enter attention name" />
//         </div>

//         <div className="form-group">
//           <label>Notes</label>
//           <textarea name="notes" value={formData.notes || ""} onChange={handleChange} placeholder="Add notes here..." className={errors.notes ? "input-error" : ""} />
//           {errors.notes && <span className="error">{errors.notes}</span>}
//         </div>

//         <div className="form-group checkbox-group">
//           <input type="checkbox" name="no_followup_required" checked={formData.no_followup_required || false} onChange={handleChange} />
//           <label>No Followup Required</label>
//         </div>

//         <div className="form-actions">
//           <button onClick={handleSubmit} className="mnc-btn">{id ? "Update Followup" : "Save Followup"}</button>
//         </div>
//       </div>
//     </div>
//   );
// }



// //these is correct

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";
// import "./FollowupForm.css";

// export default function FollowupForm() {
//   const { id } = useParams();   // edit ID
//   const navigate = useNavigate();

//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   // Accounts
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   // Fetch next followup number or existing data
//   useEffect(() => {
//     if (id && id !== "new") {
//       axios.get(`http://localhost:5000/api/followups/${id}`)
//         .then(res => {
//           setFormData({
//             followup_date: res.data.followup_date || "",
//             account_id: res.data.account_id || "",
//             attn: res.data.attn || "",
//             notes: res.data.notes || "",
//             next_followup_date: res.data.next_followup_date || "",
//             no_followup_required: res.data.no_followup_required || false
//           });
//           setFollowupNo(res.data.followup_id);
//         })
//         .catch(err => console.error(err));
//     } else {
//       axios.get("http://localhost:5000/api/followups/next")
//         .then(res => setFollowupNo(res.data.nextFollowupNo))
//         .catch(err => console.error(err));
//     }
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.followup_date) newErrors.followup_date = "Followup date required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date required";
//     if (!formData.account_id) newErrors.account_id = "Select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     if (id && id !== "new") {
//       axios.put(`http://localhost:5000/api/followups/${id}`, formData)
//         .then(res => { alert(res.data.message); navigate("/sales/payment-followup"); })
//         .catch(err => alert(err.response?.data?.message || "Server error"));
//     } else {
//       axios.post("http://localhost:5000/api/followups", formData)
//         .then(res => { alert(res.data.message); navigate("/sales/payment-followup"); })
//         .catch(err => alert(err.response?.data?.message || "Server error"));
//     }
//   };

//   return (
//     <div className="mnc-form-page">
//       <div className="form-header">
//         <div>
//           <h1>Payment Followup Form</h1>
//           <p>{id && id !== "new" ? "Edit Followup" : "Add New Followup"}</p>
//         </div>
//         <button className="back-btn" onClick={() => navigate("/sales/payment-followup")}>← Back To Table</button>
//       </div>

//       <div className="mnc-card">
//         <div className="form-group">
//           <label>Followup No</label>
//           <input type="text" value={followupNo} readOnly className="readonly-input" />
//         </div>

//         <div className="grid-two">
//           <div className="form-group">
//             <label>Followup Date</label>
//             <input type="date" name="followup_date" value={formData.followup_date || ""} onChange={handleChange} className={errors.followup_date ? "input-error" : ""} />
//             {errors.followup_date && <span className="error">{errors.followup_date}</span>}
//           </div>
//           <div className="form-group">
//             <label>Next Followup Date</label>
//             <input type="date" name="next_followup_date" value={formData.next_followup_date || ""} onChange={handleChange} className={errors.next_followup_date ? "input-error" : ""} />
//             {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         <div className="form-group">
//           <label>Account Name</label>
//           <select name="account_id" value={formData.account_id || ""} onChange={handleChange} className={errors.account_id ? "input-error" : ""}>
//             <option value="">Select Account</option>
//             {accounts.map(a => <option key={a.account_id} value={a.account_id}>{a.account_name}</option>)}
//           </select>
//           {errors.account_id && <span className="error">{errors.account_id}</span>}
//         </div>

//         <div className="form-group">
//           <label>Attn</label>
//           <input type="text" name="attn" value={formData.attn || ""} onChange={handleChange} placeholder="Enter attention name" />
//         </div>

//         <div className="form-group">
//           <label>Notes</label>
//           <textarea name="notes" value={formData.notes || ""} onChange={handleChange} placeholder="Add notes here..." className={errors.notes ? "input-error" : ""} />
//           {errors.notes && <span className="error">{errors.notes}</span>}
//         </div>

//         <div className="form-group checkbox-group">
//           <input type="checkbox" name="no_followup_required" checked={formData.no_followup_required || false} onChange={handleChange} />
//           <label>No Followup Required</label>
//         </div>

//         <div className="form-actions">
//           <button onClick={handleSubmit} className="mnc-btn">{id && id !== "new" ? "Update Followup" : "Save Followup"}</button>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./FollowupForm.css";
// import { useParams } from "react-router-dom"; // <-- for Edit/View

// export default function FollowupForm() {
//   const { id } = useParams(); // get id from URL if Edit/View
//   const [accounts, setAccounts] = useState([]);
//   const [followupNo, setFollowupNo] = useState("NEW");
//   const [formData, setFormData] = useState({
//     followup_date: "",
//     account_id: "",
//     attn: "",
//     notes: "",
//     next_followup_date: "",
//     no_followup_required: false
//   });
//   const [errors, setErrors] = useState({});

//   // Fetch accounts and next followup number
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/followups/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(err => console.error("Accounts fetch error:", err));

//     if (!id) { // Only fetch next number for new record
//       axios.get("http://localhost:5000/api/followups/next")
//         .then(res => setFollowupNo(res.data.next_no))
//         .catch(err => console.error("Next followup fetch error:", err));
//     }
//   }, [id]);

//   // Fetch followup data if editing/viewing
//   useEffect(() => {
//     if (id) {
//       axios.get(`http://localhost:5000/api/followups/${id}`)
//         .then(res => {
//           const data = res.data;
//           setFormData({
//             followup_date: data.followup_date || "",
//             account_id: data.account_id || "",
//             attn: data.attn || "",
//             notes: data.notes || "",
//             next_followup_date: data.next_followup_date || "",
//             no_followup_required: data.no_followup_required || false
//           });
//           setFollowupNo(data.FollowupNo || ""); // show existing Followup No
//         })
//         .catch(err => console.error("Failed to fetch followup:", err));
//     }
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value
//     }));
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
//     if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
//     if (!formData.account_id) newErrors.account_id = "Please select an account";
//     if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     if (id) {
//       // Update existing followup
//       axios.put(`http://localhost:5000/api/followups/${id}`, formData)
//         .then(res => alert(res.data.message))
//         .catch(err => alert(err.response?.data?.message || "Server error"));
//     } else {
//       // Create new followup
//       axios.post("http://localhost:5000/api/followups", formData)
//         .then(res => alert(res.data.message))
//         .catch(err => alert(err.response?.data?.message || "Server error"));
//     }
//   };

//   return (
//     <div className="mnc-form-page">
//       <div className="form-header">
//         <div>
//           <h1>Payment Followup Form</h1>
//           <p>Add new followup and schedule next action</p>
//         </div>
//         <button className="back-btn" onClick={() => window.history.back()}>
//           ← Back To Table
//         </button>
//       </div>

//       <div className="mnc-card">
//         <div className="form-group">
//           <label>Followup No</label>
//           <input type="text" value={followupNo} readOnly className="readonly-input" />
//         </div>

//         <div className="grid-two">
//           <div className="form-group">
//             <label>Followup Date</label>
//             <input
//               type="date"
//               name="followup_date"
//               value={formData.followup_date}
//               onChange={handleChange}
//               className={errors.followup_date ? "input-error" : ""}
//             />
//             {errors.followup_date && <span className="error">{errors.followup_date}</span>}
//           </div>
//           <div className="form-group">
//             <label>Next Followup Date</label>
//             <input
//               type="date"
//               name="next_followup_date"
//               value={formData.next_followup_date}
//               onChange={handleChange}
//               className={errors.next_followup_date ? "input-error" : ""}
//             />
//             {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
//           </div>
//         </div>

//         <div className="form-group">
//           <label>Account Name</label>
//           <select
//             name="account_id"
//             value={formData.account_id}
//             onChange={handleChange}
//             className={errors.account_id ? "input-error" : ""}
//           >
//             <option value="">Select Account</option>
//             {accounts.map(a => (
//               <option key={a.account_id} value={a.account_id}>{a.account_name}</option>
//             ))}
//           </select>
//           {errors.account_id && <span className="error">{errors.account_id}</span>}
//         </div>

//         <div className="form-group">
//           <label>Attn</label>
//           <input
//             type="text"
//             name="attn"
//             value={formData.attn}
//             onChange={handleChange}
//             placeholder="Enter attention name"
//           />
//         </div>

//         <div className="form-group">
//           <label>Notes</label>
//           <textarea
//             name="notes"
//             value={formData.notes}
//             onChange={handleChange}
//             placeholder="Add notes here..."
//             className={errors.notes ? "input-error" : ""}
//           />
//           {errors.notes && <span className="error">{errors.notes}</span>}
//         </div>

//         <div className="form-group checkbox-group">
//           <input
//             type="checkbox"
//             name="no_followup_required"
//             checked={formData.no_followup_required}
//             onChange={handleChange}
//           />
//           <label>No Followup Required</label>
//         </div>

//         <div className="form-actions">
//           <button onClick={handleSubmit} className="mnc-btn">
//             {id ? "Update Followup" : "Save Followup"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


//these is correct

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./FollowupForm.css";
import { useParams, useLocation } from "react-router-dom"; // <-- added useLocation

export default function FollowupForm() {
  const { id } = useParams(); // get id from URL if Edit/View
  const location = useLocation();
  const isViewMode = location.pathname.includes("/view/"); // determine if View mode

  const [accounts, setAccounts] = useState([]);
  const [followupNo, setFollowupNo] = useState("NEW");
  const [formData, setFormData] = useState({
    followup_date: "",
    account_id: "",
    attn: "",
    notes: "",
    next_followup_date: "",
    no_followup_required: false
  });
  const [errors, setErrors] = useState({});

  // Fetch accounts and next followup number
  useEffect(() => {
    axios.get("http://localhost:5000/api/followups/accounts")
      .then(res => setAccounts(res.data))
      .catch(err => console.error("Accounts fetch error:", err));

    if (!id) { // Only fetch next number for new record
      axios.get("http://localhost:5000/api/followups/next")
        .then(res => setFollowupNo(res.data.next_no))
        .catch(err => console.error("Next followup fetch error:", err));
    }
  }, [id]);

  // Fetch followup data if editing/viewing
  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/followups/${id}`)
        .then(res => {
          const data = res.data;
          setFormData({
            followup_date: data.followup_date || "",
            account_id: data.account_id || "",
            attn: data.attn || "",
            notes: data.notes || "",
            next_followup_date: data.next_followup_date || "",
            no_followup_required: data.no_followup_required || false
          });
          setFollowupNo(data.FollowupNo || ""); // show existing Followup No
        })
        .catch(err => console.error("Failed to fetch followup:", err));
    }
  }, [id]);

  const handleChange = (e) => {
    if (isViewMode) return; // prevent changes in view mode
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.followup_date) newErrors.followup_date = "Followup date is required";
    if (!formData.next_followup_date) newErrors.next_followup_date = "Next followup date is required";
    if (!formData.account_id) newErrors.account_id = "Please select an account";
    if (!formData.notes.trim()) newErrors.notes = "Notes cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isViewMode) return; // disable submit in view mode
    if (!validate()) return;

    if (id) {
      // Update existing followup
      axios.put(`http://localhost:5000/api/followups/${id}`, formData)
        .then(res => alert(res.data.message))
        .catch(err => alert(err.response?.data?.message || "Server error"));
    } else {
      // Create new followup
      axios.post("http://localhost:5000/api/followups", formData)
        .then(res => alert(res.data.message))
        .catch(err => alert(err.response?.data?.message || "Server error"));
    }
  };

  return (
    <div className="mnc-form-page">
      <div className="form-header">
        <div>
          <h1>Payment Followup Form</h1>
          <p>Add new followup and schedule next action</p>
        </div>
        <button className="back-btn" onClick={() => window.history.back()}>
          ← Back To Table
        </button>
      </div>

      <div className="mnc-card">
        <div className="form-group">
          <label>Followup No</label>
          <input type="text" value={followupNo} readOnly className="readonly-input" />
        </div>

        <div className="grid-two">
          <div className="form-group">
            <label>Followup Date</label>
            <input
              type="date"
              name="followup_date"
              value={formData.followup_date}
              onChange={handleChange}
              className={errors.followup_date ? "input-error" : ""}
              disabled={isViewMode}
            />
            {errors.followup_date && <span className="error">{errors.followup_date}</span>}
          </div>
          <div className="form-group">
            <label>Next Followup Date</label>
            <input
              type="date"
              name="next_followup_date"
              value={formData.next_followup_date}
              onChange={handleChange}
              className={errors.next_followup_date ? "input-error" : ""}
              disabled={isViewMode}
            />
            {errors.next_followup_date && <span className="error">{errors.next_followup_date}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Account Name</label>
          <select
            name="account_id"
            value={formData.account_id}
            onChange={handleChange}
            className={errors.account_id ? "input-error" : ""}
            disabled={isViewMode}
          >
            <option value="">Select Account</option>
            {accounts.map(a => (
              <option key={a.account_id} value={a.account_id}>{a.account_name}</option>
            ))}
          </select>
          {errors.account_id && <span className="error">{errors.account_id}</span>}
        </div>

        <div className="form-group">
          <label>Attn</label>
          <input
            type="text"
            name="attn"
            value={formData.attn}
            onChange={handleChange}
            placeholder="Enter attention name"
            disabled={isViewMode}
          />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add notes here..."
            className={errors.notes ? "input-error" : ""}
            disabled={isViewMode}
          />
          {errors.notes && <span className="error">{errors.notes}</span>}
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            name="no_followup_required"
            checked={formData.no_followup_required}
            onChange={handleChange}
            disabled={isViewMode}
          />
          <label>No Followup Required</label>
        </div>

        {!isViewMode && (
          <div className="form-actions">
            <button onClick={handleSubmit} className="mnc-btn">
              {id ? "Update Followup" : "Save Followup"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


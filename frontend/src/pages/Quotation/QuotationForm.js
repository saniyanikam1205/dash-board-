
// //these is correct code

// import React, { useState, useEffect } from "react";
// import "./Quotation.css";

// export default function QuotationForm() {
//   const [formData, setFormData] = useState({
//     customerId: "",
//     attnId: "",
//     quotationNo: "",
//     date: "",
//     currency: "Rs.",
//     enquiry: "",
//     ref: "",
//     phone: "",
//     projectNumber: "",
//     email: "",
//     designation: "",
//     items: [
//       {
//         srNo: "",
//         orderNo: "",
//         itemName: "",
//         hsnCode: "",
//         details: "",
//         quantity: "",
//         realisticQuantity: "",
//         rate: "",
//         netPrice: "",
//         amount: "",
//         cgst: "",
//         sgst: "",
//         igst: ""
//       }
//     ],
//     terms: "",
//     totalNetPrice: "",
//     total: "",
//     packing: "",
//     cfr: "",
//     fob: "",
//     cif: "",
//     remark: "",
//     followupNo: "",
//     noFollowup: false
//   });

//   const [customers, setCustomers] = useState([]);
//   const [attnList, setAttnList] = useState([]);
// // Fetch all customers
// useEffect(() => {
//   fetch("/api/customers")   // no trailing slash
//     .then(res => {
//       if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//       return res.json();
//     })
//     .then(data => setCustomers(data))
//     .catch(err => console.error("Failed to fetch customers:", err));
// }, []);



// // Fetch attns by customerId
// useEffect(() => {
//   if (!formData.customerId) return;

//   fetch(`/api/customers/attns/${formData.customerId}`) // use path param
//     .then(res => {
//       if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//       return res.json();
//     })
//     .then(data => setAttnList(data))
//     .catch(err => console.error("Failed to fetch attns:", err));
// }, [formData.customerId]);



//   // Update email & designation when attn changes
//   useEffect(() => {
//     if (!formData.attnId) {
//       setFormData(prev => ({ ...prev, email: "", designation: "" }));
//       return;
//     }
//     const attn = attnList.find(a => a.AttnID === parseInt(formData.attnId));
//     if (attn) {
//       setFormData(prev => ({
//         ...prev,
//         email: attn.Email || "",
//         designation: attn.Designation || ""
//       }));
//     }
//   }, [formData.attnId, attnList]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

//   const handleItemChange = (index, e) => {
//     const { name, value } = e.target;
//     const items = [...formData.items];
//     items[index][name] = value;
//     setFormData({ ...formData, items });
//   };

//   const addItem = () => {
//     setFormData({
//       ...formData,
//       items: [
//         ...formData.items,
//         {
//           srNo: "",
//           orderNo: "",
//           itemName: "",
//           hsnCode: "",
//           details: "",
//           quantity: "",
//           realisticQuantity: "",
//           rate: "",
//           netPrice: "",
//           amount: "",
//           cgst: "",
//           sgst: "",
//           igst: ""
//         }
//       ]
//     });
//   };

//   return (
//     <div className="quotation-container">
//       <h2 className="form-title">Quotation Details</h2>

//       {/* TOP SECTION */}
//       <div className="form-grid">
//         <div>
//           <label>Quotation No</label>
//           <input name="quotationNo" value={formData.quotationNo} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Date</label>
//           <input type="date" name="date" value={formData.date} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Currency</label>
//           <select name="currency" value={formData.currency} onChange={handleChange}>
//             <option>Rs.</option>
//             <option>$</option>
//           </select>
//         </div>
//         <div>
//           <label>Enquiry</label>
//           <input name="enquiry" value={formData.enquiry} onChange={handleChange} />
//         </div>
//       </div>

//       {/* CUSTOMER INFO */}
//       <div className="form-grid">
//         <div>
//           <label>Ref</label>
//           <input name="ref" value={formData.ref} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Customer</label>
//           <select
//             name="customerId"
//             value={formData.customerId}
//             onChange={handleChange}
//           >
//             <option value="">Select Customer</option>
//             {customers.map(c => (
//               <option key={c.CustomerID} value={c.CustomerID}>
//                 {c.Name}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Phone</label>
//           <input name="phone" value={formData.phone} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Project Number</label>
//           <input name="projectNumber" value={formData.projectNumber} onChange={handleChange} />
//         </div>
//       </div>

//       {/* ATTENTION */}
//       <div className="form-grid">
//         <div>
//           <label>Attn</label>
//           <select
//             name="attnId"
//             value={formData.attnId}
//             onChange={handleChange}
//           >
//             <option value="">Select Attn</option>
//             {attnList.map(a => (
//               <option key={a.AttnID} value={a.AttnID}>
//                 {a.AttnName}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Email</label>
//           <input name="email" value={formData.email} onChange={handleChange} readOnly />
//         </div>
//         <div>
//           <label>Designation</label>
//           <input name="designation" value={formData.designation} onChange={handleChange} readOnly />
//         </div>
//       </div>

//       {/* ITEM ENTRY TABLE */}
//       <div className="items-table">
//         <table>
//           <thead>
//             <tr>
//               <th>Sr</th>
//               <th>Item No</th>
//               <th>Item Name</th>
//               <th>HSN</th>
//               <th>Details</th>
//               <th>Qty</th>
//               <th>Real Qty</th>
//               <th>Rate</th>
//               <th>Net</th>
//               <th>Amount</th>
//               <th>CGST %</th>
//               <th>SGST %</th>
//               <th>IGST %</th>
//             </tr>
//           </thead>
//           <tbody>
//             {formData.items.map((item, idx) => (
//               <tr key={idx}>
//                 {[
//                   "srNo",
//                   "orderNo",
//                   "itemName",
//                   "hsnCode",
//                   "details",
//                   "quantity",
//                   "realisticQuantity",
//                   "rate",
//                   "netPrice",
//                   "amount",
//                   "cgst",
//                   "sgst",
//                   "igst"
//                 ].map((field) => (
//                   <td key={field}>
//                     <input
//                       name={field}
//                       value={item[field]}
//                       onChange={(e) => handleItemChange(idx, e)}
//                     />
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <button type="button" onClick={addItem} className="add-item-btn">
//           + Add Item
//         </button>
//       </div>

//       {/* TERMS & TOTAL */}
//       <div className="card">
//         <label>Terms</label>
//         <textarea name="terms" value={formData.terms} onChange={handleChange} />

//         <div className="form-grid">
//           <div>
//             <label>Total (Net)</label>
//             <input name="totalNetPrice" value={formData.totalNetPrice} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Total</label>
//             <input name="total" value={formData.total} onChange={handleChange} />
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM FIELDS */}
//       <div className="form-grid">
//         <div>
//           <label>Packing %</label>
//           <input className="small-input" name="packing" value={formData.packing} onChange={handleChange} />
//         </div>
//         <div>
//           <label>CFR</label>
//           <input className="small-input" name="cfr" value={formData.cfr} onChange={handleChange} />
//         </div>
//         <div>
//           <label>FOB</label>
//           <input className="small-input" name="fob" value={formData.fob} onChange={handleChange} />
//         </div>
//         <div>
//           <label>CIF</label>
//           <input className="small-input" name="cif" value={formData.cif} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Remark</label>
//           <input className="small-input" name="remark" value={formData.remark} onChange={handleChange} />
//         </div>
//       </div>

//       {/* FOLLOWUP */}
//       <div className="followup-bar">
//         <div>
//           <label>Followup No</label>
//           <input
//             className="small-input"
//             name="followupNo"
//             value={formData.followupNo}
//             onChange={handleChange}
//           />
//         </div>

//         <div className="checkbox-inline">
//           <input
//             type="checkbox"
//             name="noFollowup"
//             checked={formData.noFollowup}
//             onChange={handleChange}
//           />
//           <label>No Followup Required</label>
//         </div>

//         <button type="button" className="new-change-btn">
//           New / Change
//         </button>
//       </div>

//       {/* ACTION BUTTONS */}
//       <div className="buttons">
//         <button className="save-btn">Save</button>
//         <button className="cancel-btn">Cancel</button>
//       </div>
//     </div>
//   );
// }







// //these is correct code

// import React, { useState, useEffect, } from "react";
// import "./Quotation.css";
// import { useNavigate } from "react-router-dom";


// export default function QuotationForm() {
//   const [formData, setFormData] = useState({
//     customerId: "",
//     attnId: "",
//     quotationNo: "",
//     date: "",
//     currency: "Rs.",
//     enquiry: "",
//     ref: "",
//     phone: "",
//     projectNumber: "",
//     email: "",
//     designation: "",
//     items: [],
//     terms: "",
//     totalNetPrice: "",
//     total: "",
//     packing: "",
//     cfr: "",
//     fob: "",
//     cif: "",
//     remark: "",
//     followupNo: "",
//     noFollowup: false
//   });
// const navigate = useNavigate();

//   const [customers, setCustomers] = useState([]);
//   const [attnList, setAttnList] = useState([]);
// // Fetch all customers
// useEffect(() => {
//     fetch("/api/customers")
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then(data => setCustomers(data))
//       .catch(err => console.error("Failed to fetch customers:", err));
//   }, []);



// // Fetch attns by customerId
// useEffect(() => {
//   if (!formData.customerId) return;

//   //fetch(`/api/customers/attns/${formData.customerId}`) // 
//   fetch(`/api/customers/attns?customerId=${formData.customerId}`)

//     .then(res => {
//       if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//       return res.json();
//     })
//     .then(data => setAttnList(data))
//     .catch(err => console.error("Failed to fetch attns:", err));
// }, [formData.customerId]);



//   // Update email & designation when attn changes
//   useEffect(() => {
//     if (!formData.attnId) {
//       setFormData(prev => ({ ...prev, email: "", designation: "" }));
//       return;
//     }
//     const attn = attnList.find(a => a.AttnID === parseInt(formData.attnId));
//     if (attn) {
//       setFormData(prev => ({
//         ...prev,
//         email: attn.Email || "",
//         designation: attn.Designation || ""
//       }));
//     }
//   }, [formData.attnId, attnList]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

//   const handleItemChange = (index, e) => {
//     const { name, value } = e.target;
//     const items = [...formData.items];
//     items[index][name] = value;
//     setFormData({ ...formData, items });
//   };

// const addItem = () => {
//   // basic validation (optional)
//   if (!currentItem.itemName || !currentItem.quantity) {
//     alert("Please enter Item Name and Quantity");
//     return;
//   }

//   setFormData(prev => ({
//     ...prev,
//     items: [...prev.items, currentItem]
//   }));

//   // reset entry fields
//   setCurrentItem(emptyItem);
// };
// const handleSave = async () => {
//   try {
//     // Convert numeric fields before sending
//     const payload = {
//       ...formData,
//       totalNetPrice: parseFloat(formData.totalNetPrice) || 0,
//       total: parseFloat(formData.total) || 0,
//       packing: parseFloat(formData.packing) || 0,
//       cfr: parseFloat(formData.cfr) || 0,
//       fob: parseFloat(formData.fob) || 0,
//       cif: parseFloat(formData.cif) || 0,
//       items: formData.items.map(item => ({
//         ...item,
//         srNo: parseInt(item.srNo) || 0,
//         quantity: parseInt(item.quantity) || 0,
//         realisticQuantity: parseInt(item.realisticQuantity) || 0,
//         rate: parseFloat(item.rate) || 0,
//         netPrice: parseFloat(item.netPrice) || 0,
//         amount: parseFloat(item.amount) || 0,
//         cgst: parseFloat(item.cgst) || 0,
//         sgst: parseFloat(item.sgst) || 0,
//         igst: parseFloat(item.igst) || 0
//       }))
//     };

//     const res = await fetch("/api/quotations", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload)
//     });

//     if (!res.ok) throw new Error("Save failed");

//     alert("Quotation saved successfully");
//     // optionally reset form here
//   } catch (err) {
//     console.error(err);
//     alert("Error saving quotation");
//   }
// };


// const handleCurrentItemChange = (e) => {
//   const { name, value } = e.target;
//   setCurrentItem(prev => ({
//     ...prev,
//     [name]: value
//   }));
// };


// const emptyItem = {
//   srNo: "",
//   itemNo: "",
//   itemName: "",
//   hsnCode: "",
//   details: "",
//   quantity: "",
//   realisticQuantity: "",
//   rate: "",
//   netPrice: "",
//   amount: "",
//   cgst: "",
//   sgst: "",
//   igst: ""
// };

// const [currentItem, setCurrentItem] = useState(emptyItem);


//   return (
//     <div className="quotation-container">

//   <button
//     type="button"
//     className="back-btn"
//     style={{ marginBottom: "20px" }}
//     onClick={() => navigate("/sales/quotation")}
//   >
//     ← Back to Table
//   </button>

//       <h2 className="form-title">Quotation Details</h2>

//       {/* TOP SECTION */}
//       <div className="form-grid">
//         <div>
//           <label>Quotation No</label>
//           <input name="quotationNo" value={formData.quotationNo} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Date</label>
//           <input type="date" name="date" value={formData.date} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Currency</label>
//           <select name="currency" value={formData.currency} onChange={handleChange}>
//             <option>Rs.</option>
//             <option>$</option>
//           </select>
//         </div>
//         <div>
//           <label>Enquiry</label>
//           <input name="enquiry" value={formData.enquiry} onChange={handleChange}/>
//         </div>
//       </div>

//       {/* CUSTOMER INFO */}
//       <div className="form-grid">
//         <div>
//           <label>Ref</label>
//           <input name="ref" value={formData.ref} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Customer</label>
//           <select
//             name="customerId"
//             value={formData.customerId}
//             onChange={handleChange}
          
//           >
//             <option value="">Select Customer</option>
//             {customers.map(c => (
//               <option key={c.CustomerID} value={c.CustomerID}>
//                 {c.Name}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Phone</label>
//           <input name="phone" value={formData.phone} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Project Number</label>
//           <input name="projectNumber" value={formData.projectNumber} onChange={handleChange} />
//         </div>
//       </div>

//       {/* ATTENTION */}
//       <div className="form-grid">
//         <div>
//           <label>Attn</label>
//           <select
//             name="attnId"
//             value={formData.attnId}
//             onChange={handleChange}
           
//           >
//             <option value="">Select Attn</option>
//             {attnList.map(a => (
//               <option key={a.AttnID} value={a.AttnID}>
//                 {a.AttnName}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Email</label>
//           <input name="email" value={formData.email} onChange={handleChange} readOnly />
//         </div>
//         <div>
//           <label>Designation</label>
//           <input name="designation" value={formData.designation} onChange={handleChange} readOnly />
//         </div>
//       </div>

// {/* NEW ITEM ENTRY SECTION */}
// <div className="form-grid">
//   <div>
//     <label>Sr. No</label>
//     <input name="srNo" value={currentItem.srNo} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Item No</label>
//     <input name="itemNo" value={currentItem.itemNo} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Item Name</label>
//     <input name="itemName" value={currentItem.itemName} onChange={handleCurrentItemChange}/>
//   </div>

//   <div>
//     <label>HSN</label>
//     <input name="hsnCode" value={currentItem.hsnCode} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Details</label>
//     <input name="details" value={currentItem.details} onChange={handleCurrentItemChange}/>
//   </div>

//   <div>
//     <label>Quantity</label>
//     <input name="quantity" value={currentItem.quantity} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Realistic Qty</label>
//     <input
//       name="realisticQuantity"
//       value={currentItem.realisticQuantity}
//       onChange={handleCurrentItemChange}
      
//     />
//   </div>

//   <div>
//     <label>Rate</label>
//     <input name="rate" value={currentItem.rate} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Net Price</label>
//     <input name="netPrice" value={currentItem.netPrice} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Amount</label>
//     <input name="amount" value={currentItem.amount} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>CGST %</label>
//     <input name="cgst" value={currentItem.cgst} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>SGST %</label>
//     <input name="sgst" value={currentItem.sgst} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>IGST %</label>
//     <input name="igst" value={currentItem.igst} onChange={handleCurrentItemChange} />
//   </div>
// </div>




//  <button
//     type="button"
//     className="add-item-btn"
//     onClick={addItem}
//   >
//     + Add Item
//   </button>

// {/* ITEM ENTRY TABLE */}
// <div
//   className="items-table-container"
//   style={{
//     maxHeight: "400px",          // vertical scroll limit
//     overflowY: "auto",           // vertical scroll
//     overflowX: "auto",           // horizontal scroll if table is wide
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//     padding: "5px",
//     backgroundColor: "#fafafa",
//   }}
// >
//   <table
//     className="items-table"
//     style={{
//       width: "100%",
//       borderCollapse: "collapse",
//       minWidth: "900px",        // ensures horizontal scroll if needed
//     }}
//   >
//     <thead>
//       <tr>
//         <th>Sr</th>
//         <th>Item No</th>
//         <th>Item Name</th>
//         <th>HSN</th>
//         <th>Details</th>
//         <th>Qty</th>
//         <th>Real Qty</th>
//         <th>Rate</th>
//         <th>Net</th>
//         <th>Amount</th>
//         <th>CGST %</th>
//         <th>SGST %</th>
//         <th>IGST %</th>
//       </tr>
//     </thead>
//     <tbody>
//       {formData.items.map((item, idx) => (
//         <tr key={idx}>
//           {[
//             "srNo",
//             "itemNo",
//             "itemName",
//             "hsnCode",
//             "details",
//             "quantity",
//             "realisticQuantity",
//             "rate",
//             "netPrice",
//             "amount",
//             "cgst",
//             "sgst",
//             "igst"
//           ].map((field) => (
//             <td key={field}>
//               <input
//                 name={field}
//                 value={item[field]}
//                 onChange={(e) => handleItemChange(idx, e)}
//                 style={{ width: "100%", boxSizing: "border-box", padding: "4px 6px" }}
//               />
//             </td>
//           ))}
//         </tr>
//       ))}
//     </tbody>
//   </table>
// </div>


//       {/* TERMS & TOTAL */}
//       <div className="card">
//         <label>Terms</label>
//         <textarea name="terms" value={formData.terms} onChange={handleChange} />

//         <div className="form-grid">
//           <div>
//             <label>Total (Net)</label>
//             <input name="totalNetPrice" value={formData.totalNetPrice} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Total</label>
//             <input name="total" value={formData.total} onChange={handleChange} />
//           </div>
//         </div>
//       </div>

// <div className="bottom-fields">
//   <div className="small-field">
//     <label>Packing %</label>
//     <input name="packing" value={formData.packing} onChange={handleChange} />
//   </div>
//   <div className="small-field">
//     <label>CFR</label>
//     <input name="cfr" value={formData.cfr} onChange={handleChange} />
//   </div>
//   <div className="small-field">
//     <label>FOB</label>
//     <input name="fob" value={formData.fob} onChange={handleChange} />
//   </div>
//   <div className="small-field">
//     <label>CIF</label>
//     <input name="cif" value={formData.cif} onChange={handleChange} />
//   </div>
//   <div className="remark-container">
//     <label>Remark</label>
//     <textarea name="remark" value={formData.remark} onChange={handleChange} />
//   </div>

//   {/* FOLLOWUP moved here */}
//   <div className="followup-bar" style={{ marginTop: "10px" }}>
//     <div>
//       <label>Followup No</label>
//       <input
//         className="small-input"
//         name="followupNo"
//         value={formData.followupNo}
//         onChange={handleChange}
//       />
//     </div>

//     <div className="checkbox-inline">
//       <input
//         type="checkbox"
//         name="noFollowup"
//         checked={formData.noFollowup}
//         onChange={handleChange}
//       />
//       <label>No Followup Required</label>
//     </div>

//     <button type="button" className="new-change-btn">
//       New / Change
//     </button>
//   </div>
// </div>


// {/* ACTION BUTTONS */}
// <div className="buttons" style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
// <button className="save-btn" type="button" onClick={handleSave}>
//   Save
// </button>

// <button
//   className="cancel-btn"
//   type="button"
//   onClick={() => navigate("/sales/quotation")}
// >
//   Cancel
// </button>


// </div>
//     </div>
//   );
// }





// import React, { useState, useEffect } from "react";
// import "./Quotation.css";
// import { useNavigate, useParams } from "react-router-dom";

// export default function QuotationForm() {
//   const [formData, setFormData] = useState({
//     customerId: "",
//     attnId: "",
//     quotationNo: "",
//     date: "",
//     currency: "Rs.",
//     enquiry: "",
//     ref: "",
//     phone: "",
//     projectNumber: "",
//     email: "",
//     designation: "",
//     items: [],
//     terms: "",
//     totalNetPrice: "",
//     total: "",
//     packing: "",
//     cfr: "",
//     fob: "",
//     cif: "",
//     remark: "",
//     followupNo: "",
//     noFollowup: false
//   });
//   const navigate = useNavigate();
//   const { id } = useParams(); // for edit/view

//   const [customers, setCustomers] = useState([]);
//   const [attnList, setAttnList] = useState([]);
//   const emptyItem = {
//     srNo: "",
//     itemNo: "",
//     itemName: "",
//     hsnCode: "",
//     details: "",
//     quantity: "",
//     realisticQuantity: "",
//     rate: "",
//     netPrice: "",
//     amount: "",
//     cgst: "",
//     sgst: "",
//     igst: ""
//   };
//   const [currentItem, setCurrentItem] = useState(emptyItem);

//   // Fetch all customers
//   useEffect(() => {
//     fetch("/api/customers")
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then(data => setCustomers(data))
//       .catch(err => console.error("Failed to fetch customers:", err));
//   }, []);

//   // Fetch attns by customerId
//   useEffect(() => {
//     if (!formData.customerId) return;
//     fetch(`/api/customers/attns?customerId=${formData.customerId}`)
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then(data => setAttnList(data))
//       .catch(err => console.error("Failed to fetch attns:", err));
//   }, [formData.customerId]);

//   // Update email & designation when attn changes
//   useEffect(() => {
//     if (!formData.attnId) {
//       setFormData(prev => ({ ...prev, email: "", designation: "" }));
//       return;
//     }
//     const attn = attnList.find(a => a.AttnID === parseInt(formData.attnId));
//     if (attn) {
//       setFormData(prev => ({
//         ...prev,
//         email: attn.Email || "",
//         designation: attn.Designation || ""
//       }));
//     }
//   }, [formData.attnId, attnList]);

//   // Fetch quotation if editing
//   useEffect(() => {
//     if (!id) return;
//     fetch(`/api/quotations/${id}`)
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then(data => setFormData(data))
//       .catch(err => console.error("Failed to fetch quotation:", err));
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

//   const handleItemChange = (index, e) => {
//     const { name, value } = e.target;
//     const items = [...formData.items];
//     items[index][name] = value;
//     setFormData({ ...formData, items });
//   };

//   const handleCurrentItemChange = (e) => {
//     const { name, value } = e.target;
//     setCurrentItem(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const addItem = () => {
//     if (!currentItem.itemName || !currentItem.quantity) {
//       alert("Please enter Item Name and Quantity");
//       return;
//     }
//     setFormData(prev => ({
//       ...prev,
//       items: [...prev.items, currentItem]
//     }));
//     setCurrentItem(emptyItem);
//   };

//   const handleSave = async () => {
//     try {
//       const payload = {
//         ...formData,
//         totalNetPrice: parseFloat(formData.totalNetPrice) || 0,
//         total: parseFloat(formData.total) || 0,
//         packing: parseFloat(formData.packing) || 0,
//         cfr: parseFloat(formData.cfr) || 0,
//         fob: parseFloat(formData.fob) || 0,
//         cif: parseFloat(formData.cif) || 0,
//         items: formData.items.map(item => ({
//           ...item,
//           srNo: parseInt(item.srNo) || 0,
//           quantity: parseInt(item.quantity) || 0,
//           realisticQuantity: parseInt(item.realisticQuantity) || 0,
//           rate: parseFloat(item.rate) || 0,
//           netPrice: parseFloat(item.netPrice) || 0,
//           amount: parseFloat(item.amount) || 0,
//           cgst: parseFloat(item.cgst) || 0,
//           sgst: parseFloat(item.sgst) || 0,
//           igst: parseFloat(item.igst) || 0
//         }))
//       };
//       const res = await fetch("/api/quotations", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       if (!res.ok) throw new Error("Save failed");
//       alert("Quotation saved successfully");
//     } catch (err) {
//       console.error(err);
//       alert("Error saving quotation");
//     }
//   };



//   return (
//     <div className="quotation-container">

//   <button
//     type="button"
//     className="back-btn"
//     style={{ marginBottom: "20px" }}
//     onClick={() => navigate("/sales/quotation")}
//   >
//     ← Back to Table
//   </button>

//       <h2 className="form-title">Quotation Details</h2>

//       {/* TOP SECTION */}
//       <div className="form-grid">
//         <div>
//           <label>Quotation No</label>
//           <input name="quotationNo" value={formData.quotationNo} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Date</label>
//           <input type="date" name="date" value={formData.date} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Currency</label>
//           <select name="currency" value={formData.currency} onChange={handleChange}>
//             <option>Rs.</option>
//             <option>$</option>
//           </select>
//         </div>
//         <div>
//           <label>Enquiry</label>
//           <input name="enquiry" value={formData.enquiry} onChange={handleChange}/>
//         </div>
//       </div>

//       {/* CUSTOMER INFO */}
//       <div className="form-grid">
//         <div>
//           <label>Ref</label>
//           <input name="ref" value={formData.ref} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Customer</label>
//           <select
//             name="customerId"
//             value={formData.customerId}
//             onChange={handleChange}
          
//           >
//             <option value="">Select Customer</option>
//             {customers.map(c => (
//               <option key={c.CustomerID} value={c.CustomerID}>
//                 {c.Name}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Phone</label>
//           <input name="phone" value={formData.phone} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Project Number</label>
//           <input name="projectNumber" value={formData.projectNumber} onChange={handleChange} />
//         </div>
//       </div>

//       {/* ATTENTION */}
//       <div className="form-grid">
//         <div>
//           <label>Attn</label>
//           <select
//             name="attnId"
//             value={formData.attnId}
//             onChange={handleChange}
           
//           >
//             <option value="">Select Attn</option>
//             {attnList.map(a => (
//               <option key={a.AttnID} value={a.AttnID}>
//                 {a.AttnName}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Email</label>
//           <input name="email" value={formData.email} onChange={handleChange} readOnly />
//         </div>
//         <div>
//           <label>Designation</label>
//           <input name="designation" value={formData.designation} onChange={handleChange} readOnly />
//         </div>
//       </div>

// {/* NEW ITEM ENTRY SECTION */}
// <div className="form-grid">
//   <div>
//     <label>Sr. No</label>
//     <input name="srNo" value={currentItem.srNo} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Item No</label>
//     <input name="itemNo" value={currentItem.itemNo} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Item Name</label>
//     <input name="itemName" value={currentItem.itemName} onChange={handleCurrentItemChange}/>
//   </div>

//   <div>
//     <label>HSN</label>
//     <input name="hsnCode" value={currentItem.hsnCode} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Details</label>
//     <input name="details" value={currentItem.details} onChange={handleCurrentItemChange}/>
//   </div>

//   <div>
//     <label>Quantity</label>
//     <input name="quantity" value={currentItem.quantity} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Realistic Qty</label>
//     <input
//       name="realisticQuantity"
//       value={currentItem.realisticQuantity}
//       onChange={handleCurrentItemChange}
      
//     />
//   </div>

//   <div>
//     <label>Rate</label>
//     <input name="rate" value={currentItem.rate} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Net Price</label>
//     <input name="netPrice" value={currentItem.netPrice} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>Amount</label>
//     <input name="amount" value={currentItem.amount} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>CGST %</label>
//     <input name="cgst" value={currentItem.cgst} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>SGST %</label>
//     <input name="sgst" value={currentItem.sgst} onChange={handleCurrentItemChange} />
//   </div>

//   <div>
//     <label>IGST %</label>
//     <input name="igst" value={currentItem.igst} onChange={handleCurrentItemChange} />
//   </div>
// </div>




//  <button
//     type="button"
//     className="add-item-btn"
//     onClick={addItem}
//   >
//     + Add Item
//   </button>

// {/* ITEM ENTRY TABLE */}
// <div
//   className="items-table-container"
//   style={{
//     maxHeight: "400px",          // vertical scroll limit
//     overflowY: "auto",           // vertical scroll
//     overflowX: "auto",           // horizontal scroll if table is wide
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//     padding: "5px",
//     backgroundColor: "#fafafa",
//   }}
// >
//   <table
//     className="items-table"
//     style={{
//       width: "100%",
//       borderCollapse: "collapse",
//       minWidth: "900px",        // ensures horizontal scroll if needed
//     }}
//   >
//     <thead>
//       <tr>
//         <th>Sr</th>
//         <th>Item No</th>
//         <th>Item Name</th>
//         <th>HSN</th>
//         <th>Details</th>
//         <th>Qty</th>
//         <th>Real Qty</th>
//         <th>Rate</th>
//         <th>Net</th>
//         <th>Amount</th>
//         <th>CGST %</th>
//         <th>SGST %</th>
//         <th>IGST %</th>
//       </tr>
//     </thead>
//     <tbody>
//       {formData.items.map((item, idx) => (
//         <tr key={idx}>
//           {[
//             "srNo",
//             "itemNo",
//             "itemName",
//             "hsnCode",
//             "details",
//             "quantity",
//             "realisticQuantity",
//             "rate",
//             "netPrice",
//             "amount",
//             "cgst",
//             "sgst",
//             "igst"
//           ].map((field) => (
//             <td key={field}>
//               <input
//                 name={field}
//                 value={item[field]}
//                 onChange={(e) => handleItemChange(idx, e)}
//                 style={{ width: "100%", boxSizing: "border-box", padding: "4px 6px" }}
//               />
//             </td>
//           ))}
//         </tr>
//       ))}
//     </tbody>
//   </table>
// </div>


//       {/* TERMS & TOTAL */}
//       <div className="card">
//         <label>Terms</label>
//         <textarea name="terms" value={formData.terms} onChange={handleChange} />

//         <div className="form-grid">
//           <div>
//             <label>Total (Net)</label>
//             <input name="totalNetPrice" value={formData.totalNetPrice} onChange={handleChange} />
//           </div>
//           <div>
//             <label>Total</label>
//             <input name="total" value={formData.total} onChange={handleChange} />
//           </div>
//         </div>
//       </div>

// <div className="bottom-fields">
//   <div className="small-field">
//     <label>Packing %</label>
//     <input name="packing" value={formData.packing} onChange={handleChange} />
//   </div>
//   <div className="small-field">
//     <label>CFR</label>
//     <input name="cfr" value={formData.cfr} onChange={handleChange} />
//   </div>
//   <div className="small-field">
//     <label>FOB</label>
//     <input name="fob" value={formData.fob} onChange={handleChange} />
//   </div>
//   <div className="small-field">
//     <label>CIF</label>
//     <input name="cif" value={formData.cif} onChange={handleChange} />
//   </div>
//   <div className="remark-container">
//     <label>Remark</label>
//     <textarea name="remark" value={formData.remark} onChange={handleChange} />
//   </div>

//   {/* FOLLOWUP moved here */}
//   <div className="followup-bar" style={{ marginTop: "10px" }}>
//     <div>
//       <label>Followup No</label>
//       <input
//         className="small-input"
//         name="followupNo"
//         value={formData.followupNo}
//         onChange={handleChange}
//       />
//     </div>

//     <div className="checkbox-inline">
//       <input
//         type="checkbox"
//         name="noFollowup"
//         checked={formData.noFollowup}
//         onChange={handleChange}
//       />
//       <label>No Followup Required</label>
//     </div>

//     <button type="button" className="new-change-btn">
//       New / Change
//     </button>
//   </div>
// </div>


// {/* ACTION BUTTONS */}
// <div className="buttons" style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
// <button className="save-btn" type="button" onClick={handleSave}>
//   Save
// </button>

// <button
//   className="cancel-btn"
//   type="button"
//   onClick={() => navigate("/sales/quotation")}
// >
//   Cancel
// </button>


// </div>
//     </div>
//   );
// }







//these is correct 

// import React, { useState, useEffect } from "react";
// import "./Quotation.css";
// import { useNavigate, useParams, useLocation  } from "react-router-dom";

// export default function QuotationForm() {
//   const [formData, setFormData] = useState({
//     customerId: "",
//     attnId: "",
//     quotationNo: "",
//     date: "",
//     currency: "Rs.",
//     enquiry: "",
//     ref: "",
//     phone: "",
//     projectNumber: "",
//     email: "",
//     designation: "",
//     items: [],
//     terms: "",
//     totalNetPrice: "",
//     total: "",
//     packing: "",
//     cfr: "",
//     fob: "",
//     cif: "",
//     remark: "",
//     followupNo: "",
//     noFollowup: false
//   });
//   const navigate = useNavigate();
//   const { id } = useParams(); // for edit/view

//   const [customers, setCustomers] = useState([]);
//   const [attnList, setAttnList] = useState([]);
//   const emptyItem = {
//     srNo: "",
//     itemNo: "",
//     itemName: "",
//     hsnCode: "",
//     details: "",
//     quantity: "",
//     realisticQuantity: "",
//     rate: "",
//     netPrice: "",
//     amount: "",
//     cgst: "",
//     sgst: "",
//     igst: ""
//   };
//   const [currentItem, setCurrentItem] = useState(emptyItem);

// const location = useLocation();
// const isViewMode = location.pathname.includes("/view/");


//   // Fetch all customers
//   useEffect(() => {
//     fetch("/api/customers")
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then(data => setCustomers(data))
//       .catch(err => console.error("Failed to fetch customers:", err));
//   }, []);

//   // Fetch attns by customerId
//   useEffect(() => {
//     if (!formData.customerId) return;
//     fetch(`/api/customers/attns?customerId=${formData.customerId}`)
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         return res.json();
//       })
//       .then(data => setAttnList(data))
//       .catch(err => console.error("Failed to fetch attns:", err));
//   }, [formData.customerId]);

//   // Update email & designation when attn changes
//   useEffect(() => {
//     if (!formData.attnId) {
//       setFormData(prev => ({ ...prev, email: "", designation: "" }));
//       return;
//     }
//     const attn = attnList.find(a => a.AttnID === parseInt(formData.attnId));
//     if (attn) {
//       setFormData(prev => ({
//         ...prev,
//         email: attn.Email || "",
//         designation: attn.Designation || ""
//       }));
//     }
//   }, [formData.attnId, attnList]);

 
// // Fetch quotation if editing / viewing
// useEffect(() => {
//   if (!id) return;

//   fetch(`/api/quotations/${id}`)
//     .then(res => {
//       if (!res.ok) throw new Error("Server error");
//       return res.json();
//     })
//     .then(data => {
//       setFormData({
//         quotationNo: data.QuotationNo || "",
//         date: data.Date ? data.Date.split("T")[0] : "",
//         currency: data.Currency || "Rs.",
//         enquiry: data.Enquiry || "",
//         ref: data.Ref || "",
//         projectNumber: data.ProjectNumber || "",
//         customerId: data.Customer || "",
//         attnId: data.Attn || "",
//         email: data.AttnEmail || "",
//         designation: data.Designation || "",
//         items: Array.isArray(data.items)
//           ? data.items
//           : [],
//       });
//     })
//     .catch(err => console.error(err));
// }, [id]);


//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

// const handleItemChange = (index, e) => {
//   const { name, value } = e.target;

//   setFormData(prev => {
//     const items = [...prev.items];
//     items[index] = {
//       ...items[index],
//       [name]: value ?? "",
//     };
//     return { ...prev, items };
//   });
// };

//   const handleCurrentItemChange = (e) => {
//     const { name, value } = e.target;
//     setCurrentItem(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const addItem = () => {
//     if (!currentItem.itemName || !currentItem.quantity) {
//       alert("Please enter Item Name and Quantity");
//       return;
//     }
//     setFormData(prev => ({
//       ...prev,
//       items: [...prev.items, currentItem]
//     }));
//     setCurrentItem(emptyItem);
//   };

 
// const handleSave = async () => {
//   try {
//     const payload = {
//       ...formData,
//       items: formData.items.map(item => ({
//         ...item,
//         srNo: Number(item.srNo) || 0,
//         quantity: Number(item.quantity) || 0,
//         rate: Number(item.rate) || 0,
//         amount: Number(item.amount) || 0,
//       }))
//     };

//     const url = id
//       ? `/api/quotations/${id}`
//       : "/api/quotations";

//     const method = id ? "PUT" : "POST";

//     const res = await fetch(url, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload)
//     });

//     if (!res.ok) throw new Error("Save failed");

//     alert(id ? "Quotation updated" : "Quotation saved");
//     navigate("/sales/quotation");
//   } catch (err) {
//     console.error(err);
//     alert("Error saving quotation");
//   }
// };



//   return (
//     <div className="quotation-container">

//   <button
//     type="button"
//     className="back-btn"
//     style={{ marginBottom: "20px" }}
//     onClick={() => navigate("/sales/quotation")}
//   >
//     ← Back to Table
//   </button>

//       <h2 className="form-title">Quotation Details</h2>

//       {/* TOP SECTION */}
//       <div className="form-grid">
//         <div>
//           <label>Quotation No</label>
//           <input name="quotationNo" value={formData.quotationNo} onChange={handleChange}disabled={isViewMode} />
//         </div>
//         <div>
//           <label>Date</label>
//           <input type="date" name="date" value={formData.date} onChange={handleChange}disabled={isViewMode} />
//         </div>
//         <div>
//           <label>Currency</label>
//           <select name="currency" value={formData.currency} onChange={handleChange}disabled={isViewMode}>
//             <option>Rs.</option>
//             <option>$</option>
//           </select>
//         </div>
//         <div>
//           <label>Enquiry</label>
//           <input name="enquiry" value={formData.enquiry} onChange={handleChange}disabled={isViewMode}/>
//         </div>
//       </div>

//       {/* CUSTOMER INFO */}
//       <div className="form-grid">
//         <div>
//           <label>Ref</label>
//           <input name="ref" value={formData.ref} onChange={handleChange} disabled={isViewMode}/>
//         </div>
//         <div>
//           <label>Customer</label>
//           <select
//             name="customerId"
//             value={formData.customerId}
//             onChange={handleChange}
//             disabled={isViewMode}
          
//           >
//             <option value="">Select Customer</option>
//             {customers.map(c => (
//               <option key={c.CustomerID} value={c.CustomerID}>
//                 {c.Name}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Phone</label>
//           <input name="phone" value={formData.phone} onChange={handleChange}disabled={isViewMode} />
//         </div>
//         <div>
//           <label>Project Number</label>
//           <input name="projectNumber" value={formData.projectNumber} onChange={handleChange} disabled={isViewMode}/>
//         </div>
//       </div>

//       {/* ATTENTION */}
//       <div className="form-grid">
//         <div>
//           <label>Attn</label>
//           <select
//             name="attnId"
//             value={formData.attnId}
//             onChange={handleChange}
//             disabled={isViewMode}
           
//           >
//             <option value="">Select Attn</option>
//             {attnList.map(a => (
//               <option key={a.AttnID} value={a.AttnID}>
//                 {a.AttnName}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label>Email</label>
//           <input name="email" value={formData.email} onChange={handleChange} readOnly />
//         </div>
//         <div>
//           <label>Designation</label>
//           <input name="designation" value={formData.designation} onChange={handleChange} readOnly />
//         </div>
//       </div>

// {/* NEW ITEM ENTRY SECTION */}
// <div className="form-grid">
//   <div>
//     <label>Sr. No</label>
//     <input name="srNo" value={currentItem.srNo} onChange={handleCurrentItemChange} disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>Item No</label>
//     <input name="itemNo" value={currentItem.itemNo} onChange={handleCurrentItemChange} disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>Item Name</label>
//     <input name="itemName" value={currentItem.itemName} onChange={handleCurrentItemChange}disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>HSN</label>
//     <input name="hsnCode" value={currentItem.hsnCode} onChange={handleCurrentItemChange} disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>Details</label>
//     <input name="details" value={currentItem.details} onChange={handleCurrentItemChange}disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>Quantity</label>
//     <input name="quantity" value={currentItem.quantity} onChange={handleCurrentItemChange}disabled={isViewMode} />
//   </div>

//   <div>
//     <label>Realistic Qty</label>
//     <input
//       name="realisticQuantity"
//       value={currentItem.realisticQuantity}
//       onChange={handleCurrentItemChange}
//       disabled={isViewMode}
//     />
//   </div>

//   <div>
//     <label>Rate</label>
//     <input name="rate" value={currentItem.rate} onChange={handleCurrentItemChange}disabled={isViewMode} />
//   </div>

//   <div>
//     <label>Net Price</label>
//     <input name="netPrice" value={currentItem.netPrice} onChange={handleCurrentItemChange} disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>Amount</label>
//     <input name="amount" value={currentItem.amount} onChange={handleCurrentItemChange}disabled={isViewMode} />
//   </div>

//   <div>
//     <label>CGST %</label>
//     <input name="cgst" value={currentItem.cgst} onChange={handleCurrentItemChange} disabled={isViewMode}/>
//   </div>

//   <div>
//     <label>SGST %</label>
//     <input name="sgst" value={currentItem.sgst} onChange={handleCurrentItemChange}disabled={isViewMode} />
//   </div>

//   <div>
//     <label>IGST %</label>
//     <input name="igst" value={currentItem.igst} onChange={handleCurrentItemChange}disabled={isViewMode} />
//   </div>
// </div>



// {!isViewMode && (
//   <button
//     type="button"
//     className="add-item-btn"
//     onClick={addItem}
//   >
//     + Add Item
//   </button>
// )}

 
// {/* ITEM ENTRY TABLE */}
// <div
//   className="items-table-container"
//   style={{
//     maxHeight: "400px",
//     overflowY: "auto",
//     overflowX: "auto",
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//     padding: "5px",
//     backgroundColor: "#fafafa",
//   }}
// >
//   <table
//     className="items-table"
//     style={{
//       width: "100%",
//       borderCollapse: "collapse",
//       minWidth: "900px",
//     }}
//   >
//     <thead>
//       <tr>
//         <th>Sr</th>
//         <th>Item No</th>
//         <th>Item Name</th>
//         <th>HSN</th>
//         <th>Details</th>
//         <th>Qty</th>
//         <th>Real Qty</th>
//         <th>Rate</th>
//         <th>Net</th>
//         <th>Amount</th>
//         <th>CGST %</th>
//         <th>SGST %</th>
//         <th>IGST %</th>
//       </tr>
//     </thead>

//     <tbody>
//       {formData.items.length > 0 ? (
//         formData.items.map((item, idx) => (
//           <tr key={idx}>
//             {[
//               "srNo",
//               "itemNo",
//               "itemName",
//               "hsnCode",
//               "details",
//               "quantity",
//               "realisticQuantity",
//               "rate",
//               "netPrice",
//               "amount",
//               "cgst",
//               "sgst",
//               "igst",
//             ].map((field) => (
//               <td key={field}>
//                 <input
//                   name={field}
//                   value={item[field] ?? ""}
//                   onChange={(e) => handleItemChange(idx, e)}
                 
//                   style={{
//                     width: "100%",
//                     boxSizing: "border-box",
//                     padding: "4px 6px",
//                     backgroundColor: isViewMode ? "#f2f2f2" : "white",
//                     border: isViewMode ? "1px solid #ddd" : "1px solid #ccc",
//                   }}
//                 />
//               </td>
//             ))}
//           </tr>
//         ))
//       ) : (
//         <tr>
//           <td colSpan={13} style={{ textAlign: "center", padding: "10px" }}>
//             No items added
//           </td>
//         </tr>
//       )}
//     </tbody>
//   </table>
// </div>


//       {/* TERMS & TOTAL */}
//       <div className="card">
//         <label>Terms</label>
//         <textarea name="terms" value={formData.terms} onChange={handleChange}disabled={isViewMode} />

//         <div className="form-grid">
//           <div>
//             <label>Total (Net)</label>
//             <input name="totalNetPrice" value={formData.totalNetPrice} onChange={handleChange}disabled={isViewMode} />
//           </div>
//           <div>
//             <label>Total</label>
//             <input name="total" value={formData.total} onChange={handleChange}disabled={isViewMode} />
//           </div>
//         </div>
//       </div>

// <div className="bottom-fields">
//   <div className="small-field">
//     <label>Packing %</label>
//     <input name="packing" value={formData.packing} onChange={handleChange}disabled={isViewMode} />
//   </div>
//   <div className="small-field">
//     <label>CFR</label>
//     <input name="cfr" value={formData.cfr} onChange={handleChange}disabled={isViewMode} />
//   </div>
//   <div className="small-field">
//     <label>FOB</label>
//     <input name="fob" value={formData.fob} onChange={handleChange}disabled={isViewMode} />
//   </div>
//   <div className="small-field">
//     <label>CIF</label>
//     <input name="cif" value={formData.cif} onChange={handleChange} disabled={isViewMode}/>
//   </div>
//   <div className="remark-container">
//     <label>Remark</label>
//     <textarea name="remark" value={formData.remark} onChange={handleChange}disabled={isViewMode} />
//   </div>

//   {/* FOLLOWUP moved here */}
//   <div className="followup-bar" style={{ marginTop: "10px" }}>
//     <div>
//       <label>Followup No</label>
//       <input
//         className="small-input"
//         name="followupNo"
//         value={formData.followupNo}
//         onChange={handleChange}
//         disabled={isViewMode}
//       />
//     </div>

//     <div className="checkbox-inline">
//       <input
//         type="checkbox"
//         name="noFollowup"
//         checked={formData.noFollowup}
//         onChange={handleChange}
//         disabled={isViewMode}
//       />
//       <label>No Followup Required</label>
//     </div>

//     <button type="button" className="new-change-btn">
//       New / Change
//     </button>
//   </div>
// </div>


// {/* ACTION BUTTONS */}
// <div className="buttons" style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
// {!isViewMode && (
//   <button className="save-btn" onClick={handleSave}>
//     {id ? "Update" : "Save"}
//   </button>
// )}


// <button
//   className="cancel-btn"
//   type="button"
//   onClick={() => navigate("/sales/quotation")}
// >
//   Cancel
// </button>


// </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import "./Quotation.css";
import { useNavigate, useParams, useLocation  } from "react-router-dom";

export default function QuotationForm() {
  const [formData, setFormData] = useState({
    customerId: "",
    attnId: "",
    quotationNo: "",
    date: "",
    currency: "Rs.",
    enquiry: "",
    ref: "",
    phone: "",
    projectNumber: "",
    email: "",
    designation: "",
    items: [],
    terms: "",
    totalNetPrice: "",
    total: "",
    packing: "",
    cfr: "",
    fob: "",
    cif: "",
    remark: "",
    followupNo: "",
    noFollowup: false
  });
  const navigate = useNavigate();
  const { id } = useParams(); // for edit/view

  const [customers, setCustomers] = useState([]);
  const [attnList, setAttnList] = useState([]);
  const emptyItem = {
    srNo: "",
    itemNo: "",
    itemName: "",
    hsnCode: "",
    details: "",
    quantity: "",
    realisticQuantity: "",
    rate: "",
    netPrice: "",
    amount: "",
    cgst: "",
    sgst: "",
    igst: ""
  };
  const [currentItem, setCurrentItem] = useState(emptyItem);

const location = useLocation();
const isViewMode = location.pathname.includes("/view/");


  // Fetch all customers
  useEffect(() => {
    fetch("/api/customers")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => setCustomers(data))
      .catch(err => console.error("Failed to fetch customers:", err));
  }, []);

  // Fetch attns by customerId
  useEffect(() => {
    if (!formData.customerId) return;
    fetch(`/api/customers/attns?customerId=${formData.customerId}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => setAttnList(data))
      .catch(err => console.error("Failed to fetch attns:", err));
  }, [formData.customerId]);

  // Update email & designation when attn changes
  useEffect(() => {
    if (!formData.attnId) {
      setFormData(prev => ({ ...prev, email: "", designation: "" }));
      return;
    }
    const attn = attnList.find(a => a.AttnID === parseInt(formData.attnId));
    if (attn) {
      setFormData(prev => ({
        ...prev,
        email: attn.Email || "",
        designation: attn.Designation || ""
      }));
    }
  }, [formData.attnId, attnList]);

 
// Fetch quotation if editing / viewing
useEffect(() => {
  if (!id) return;

  fetch(`/api/quotations/${id}`)
    .then(res => {
      if (!res.ok) throw new Error("Server error");
      return res.json();
    })
    .then(data => {
      setFormData({
        quotationNo: data.QuotationNo || "",
        date: data.Date ? data.Date.split("T")[0] : "",
        currency: data.Currency || "Rs.",
        enquiry: data.Enquiry || "",
        ref: data.Ref || "",
        projectNumber: data.ProjectNumber || "",
        customerId: data.Customer || "",
        attnId: data.Attn || "",
        email: data.AttnEmail || "",
        designation: data.Designation || "",
        items: Array.isArray(data.items)
          ? data.items
          : [],
      });
    })
    .catch(err => console.error(err));
}, [id]);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

const handleItemChange = (index, e) => {
  const { name, value } = e.target;

  setFormData(prev => {
    const items = [...prev.items];

    items[index] = {
      ...items[index],
      [name]: value
    };

    const qty = Number(items[index].quantity) || 0;
    const net = Number(items[index].netPrice) || 0;

    items[index].amount = qty * net;

    return { ...prev, items };
  });
};


  const handleCurrentItemChange = (e) => {
  const { name, value } = e.target;

  setCurrentItem(prev => {
    const updated = { ...prev, [name]: value };

    const qty = Number(updated.quantity) || 0;
    const net = Number(updated.netPrice) || 0;

    updated.amount = qty * net;

    return updated;
  });
};


  const addItem = () => {
    if (!currentItem.itemName || !currentItem.quantity) {
      alert("Please enter Item Name and Quantity");
      return;
    }
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, currentItem]
    }));
    setCurrentItem(emptyItem);
  };

 
const handleSave = async () => {
  try {
    const payload = {
      ...formData,
      items: formData.items.map(item => ({
        ...item,
        srNo: Number(item.srNo) || 0,
        quantity: Number(item.quantity) || 0,
        rate: Number(item.rate) || 0,
        amount: Number(item.amount) || 0,
      }))
    };

    const url = id
      ? `/api/quotations/${id}`
      : "/api/quotations";

    const method = id ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error("Save failed");

    alert(id ? "Quotation updated" : "Quotation saved");
    navigate("/sales/quotation");
  } catch (err) {
    console.error(err);
    alert("Error saving quotation");
  }
};



  return (
    <div className="quotation-container">

  <button
    type="button"
    className="back-btn"
    style={{ marginBottom: "20px" }}
    onClick={() => navigate("/sales/quotation")}
  >
    ← Back to Table
  </button>

      <h2 className="form-title">Quotation Details</h2>

      {/* TOP SECTION */}
      <div className="form-grid">
        <div>
          <label>Quotation No</label>
          <input name="quotationNo" value={formData.quotationNo} onChange={handleChange}disabled={isViewMode} />
        </div>
        <div>
          <label>Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange}disabled={isViewMode} />
        </div>
        <div>
          <label>Currency</label>
          <select name="currency" value={formData.currency} onChange={handleChange}disabled={isViewMode}>
            <option>Rs.</option>
            <option>$</option>
          </select>
        </div>
        <div>
          <label>Enquiry</label>
          <input name="enquiry" value={formData.enquiry} onChange={handleChange}disabled={isViewMode}/>
        </div>
      </div>

      {/* CUSTOMER INFO */}
      <div className="form-grid">
        <div>
          <label>Ref</label>
          <input name="ref" value={formData.ref} onChange={handleChange} disabled={isViewMode}/>
        </div>
        <div>
          <label>Customer</label>
          <select
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            disabled={isViewMode}
          
          >
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.CustomerID} value={c.CustomerID}>
                {c.Name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Phone</label>
          <input name="phone" value={formData.phone} onChange={handleChange}disabled={isViewMode} />
        </div>
        <div>
          <label>Project Number</label>
          <input name="projectNumber" value={formData.projectNumber} onChange={handleChange} disabled={isViewMode}/>
        </div>
      </div>

      {/* ATTENTION */}
      <div className="form-grid">
        <div>
          <label>Attn</label>
          <select
            name="attnId"
            value={formData.attnId}
            onChange={handleChange}
            disabled={isViewMode}
           
          >
            <option value="">Select Attn</option>
            {attnList.map(a => (
              <option key={a.AttnID} value={a.AttnID}>
                {a.AttnName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Email</label>
          <input name="email" value={formData.email} onChange={handleChange} readOnly />
        </div>
        <div>
          <label>Designation</label>
          <input name="designation" value={formData.designation} onChange={handleChange} readOnly />
        </div>
      </div>

{/* NEW ITEM ENTRY SECTION */}
<div className="form-grid">
  <div>
    <label>Sr. No</label>
    <input name="srNo" value={currentItem.srNo} onChange={handleCurrentItemChange} disabled={isViewMode}/>
  </div>

  <div>
    <label>Item No</label>
    <input name="itemNo" value={currentItem.itemNo} onChange={handleCurrentItemChange} disabled={isViewMode}/>
  </div>

  <div>
    <label>Item Name</label>
    <input name="itemName" value={currentItem.itemName} onChange={handleCurrentItemChange}disabled={isViewMode}/>
  </div>

  <div>
    <label>HSN</label>
    <input name="hsnCode" value={currentItem.hsnCode} onChange={handleCurrentItemChange} disabled={isViewMode}/>
  </div>

  <div>
    <label>Details</label>
    <input name="details" value={currentItem.details} onChange={handleCurrentItemChange}disabled={isViewMode}/>
  </div>

  <div>
    <label>Quantity</label>
    <input name="quantity" value={currentItem.quantity} onChange={handleCurrentItemChange}disabled={isViewMode} />
  </div>

  <div>
    <label>Realistic Qty</label>
    <input
      name="realisticQuantity"
      value={currentItem.realisticQuantity}
      onChange={handleCurrentItemChange}
      disabled={isViewMode}
    />
  </div>

  <div>
    <label>Rate</label>
    <input name="rate" value={currentItem.rate} onChange={handleCurrentItemChange}disabled={isViewMode} />
  </div>

  <div>
    <label>Net Price</label>
    <input name="netPrice" value={currentItem.netPrice} onChange={handleCurrentItemChange} disabled={isViewMode}/>
  </div>

  <div>
    <label>Amount</label>
    <input name="amount" value={currentItem.amount}  readOnly disabled={isViewMode} />
  </div>

  <div>
    <label>CGST %</label>
    <input name="cgst" value={currentItem.cgst} onChange={handleCurrentItemChange} disabled={isViewMode}/>
  </div>

  <div>
    <label>SGST %</label>
    <input name="sgst" value={currentItem.sgst} onChange={handleCurrentItemChange}disabled={isViewMode} />
  </div>

  <div>
    <label>IGST %</label>
    <input name="igst" value={currentItem.igst} onChange={handleCurrentItemChange}disabled={isViewMode} />
  </div>
</div>



{!isViewMode && (
  <button
    type="button"
    className="add-item-btn"
    onClick={addItem}
  >
    + Add Item
  </button>
)}

 
{/* ITEM ENTRY TABLE */}
<div
  className="items-table-container"
  style={{
    maxHeight: "400px",
    overflowY: "auto",
    overflowX: "auto",
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "5px",
    backgroundColor: "#fafafa",
  }}
>
  <table
    className="items-table"
    style={{
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "900px",
    }}
  >
    <thead>
      <tr>
        <th>Sr</th>
        <th>Item No</th>
        <th>Item Name</th>
        <th>HSN</th>
        <th>Details</th>
        <th>Qty</th>
        <th>Real Qty</th>
        <th>Rate</th>
        <th>Net</th>
        <th>Amount</th>
        <th>CGST %</th>
        <th>SGST %</th>
        <th>IGST %</th>
      </tr>
    </thead>

    <tbody>
      {formData.items.length > 0 ? (
        formData.items.map((item, idx) => (
          <tr key={idx}>
            {[
              "srNo",
              "itemNo",
              "itemName",
              "hsnCode",
              "details",
              "quantity",
              "realisticQuantity",
              "rate",
              "netPrice",
              "amount",
              "cgst",
              "sgst",
              "igst",
            ].map((field) => (
              <td key={field}>
                <input
                  name={field}
                  value={item[field] ?? ""}
                  onChange={(e) => handleItemChange(idx, e)}
                   readOnly={field === "amount"}
                 
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "4px 6px",
                    backgroundColor: isViewMode ? "#f2f2f2" : "white",
                    border: isViewMode ? "1px solid #ddd" : "1px solid #ccc",
                  }}
                />
              </td>
            ))}
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={13} style={{ textAlign: "center", padding: "10px" }}>
            No items added
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>


      {/* TERMS & TOTAL */}
      <div className="card">
        <label>Terms</label>
        <textarea name="terms" value={formData.terms} onChange={handleChange}disabled={isViewMode} />

        <div className="form-grid">
          <div>
            <label>Total (Net)</label>
            <input name="totalNetPrice" value={formData.totalNetPrice} onChange={handleChange}disabled={isViewMode} />
          </div>
          <div>
            <label>Total</label>
            <input name="total" value={formData.total} onChange={handleChange}disabled={isViewMode} />
          </div>
        </div>
      </div>

<div className="bottom-fields">
  <div className="small-field">
    <label>Packing %</label>
    <input name="packing" value={formData.packing} onChange={handleChange}disabled={isViewMode} />
  </div>
  <div className="small-field">
    <label>CFR</label>
    <input name="cfr" value={formData.cfr} onChange={handleChange}disabled={isViewMode} />
  </div>
  <div className="small-field">
    <label>FOB</label>
    <input name="fob" value={formData.fob} onChange={handleChange}disabled={isViewMode} />
  </div>
  <div className="small-field">
    <label>CIF</label>
    <input name="cif" value={formData.cif} onChange={handleChange} disabled={isViewMode}/>
  </div>
  <div className="remark-container">
    <label>Remark</label>
    <textarea name="remark" value={formData.remark} onChange={handleChange}disabled={isViewMode} />
  </div>

  {/* FOLLOWUP moved here */}
  <div className="followup-bar" style={{ marginTop: "10px" }}>
    <div>
      <label>Followup No</label>
      <input
        className="small-input"
        name="followupNo"
        value={formData.followupNo}
        onChange={handleChange}
        disabled={isViewMode}
      />
    </div>

    <div className="checkbox-inline">
      <input
        type="checkbox"
        name="noFollowup"
        checked={formData.noFollowup}
        onChange={handleChange}
        disabled={isViewMode}
      />
      <label>No Followup Required</label>
    </div>

    <button type="button" className="new-change-btn">
      New / Change
    </button>
  </div>
</div>


{/* ACTION BUTTONS */}
 <div className="buttons" style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
{!isViewMode && (
  <button className="save-btn" onClick={handleSave}>
    {id ? "Update" : "Save"}
  </button>
)}

{/* 
<button
  className="cancel-btn"
  type="button"
  onClick={() => navigate("/sales/quotation")}
>
  Cancel
</button> */}
  </div>

    </div>
  );
}




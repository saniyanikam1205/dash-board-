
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







//these is correct code

import React, { useState, useEffect } from "react";
import "./Quotation.css";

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

  const [customers, setCustomers] = useState([]);
  const [attnList, setAttnList] = useState([]);
// Fetch all customers
useEffect(() => {
  fetch("/api/customers")   // no trailing slash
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

  //fetch(`/api/customers/attns/${formData.customerId}`) // 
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const items = [...formData.items];
    items[index][name] = value;
    setFormData({ ...formData, items });
  };

  // const addItem = () => {
  //   setFormData({
  //     ...formData,
  //     items: [
  //       ...formData.items,
  //       {
  //         srNo: "",
  //         itemNo: "",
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
  //     ]
  //   });
  // };

const addItem = () => {
  // basic validation (optional)
  if (!currentItem.itemName || !currentItem.quantity) {
    alert("Please enter Item Name and Quantity");
    return;
  }

  setFormData(prev => ({
    ...prev,
    items: [...prev.items, currentItem]
  }));

  // reset entry fields
  setCurrentItem(emptyItem);
};



const handleCurrentItemChange = (e) => {
  const { name, value } = e.target;
  setCurrentItem(prev => ({
    ...prev,
    [name]: value
  }));
};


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



  return (
    <div className="quotation-container">
      <h2 className="form-title">Quotation Details</h2>

      {/* TOP SECTION */}
      <div className="form-grid">
        <div>
          <label>Quotation No</label>
          <input name="quotationNo" value={formData.quotationNo} onChange={handleChange} />
        </div>
        <div>
          <label>Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} />
        </div>
        <div>
          <label>Currency</label>
          <select name="currency" value={formData.currency} onChange={handleChange}>
            <option>Rs.</option>
            <option>$</option>
          </select>
        </div>
        <div>
          <label>Enquiry</label>
          <input name="enquiry" value={formData.enquiry} onChange={handleChange} />
        </div>
      </div>

      {/* CUSTOMER INFO */}
      <div className="form-grid">
        <div>
          <label>Ref</label>
          <input name="ref" value={formData.ref} onChange={handleChange} />
        </div>
        <div>
          <label>Customer</label>
          <select
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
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
          <input name="phone" value={formData.phone} onChange={handleChange} />
        </div>
        <div>
          <label>Project Number</label>
          <input name="projectNumber" value={formData.projectNumber} onChange={handleChange} />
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
{/* <div className="form-grid">
  <div>
    <label>Sr. No</label>
    <input
      name="srNo"
      value={formData.items[0].srNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Item No</label>
    <input
      name="Item No"
      value={formData.items[0].orderNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>

<div>
    <label>Item Name</label>
    <input
      name="Item Name"
      value={formData.items[0].orderNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
<div>
    <label>HSN</label>
    <input
      name="HSN"
      value={formData.items[0].orderNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Details</label>
    <input
      name="details"
      value={formData.items[0].details}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Quantity</label>
    <input
      name="quantity"
      value={formData.items[0].quantity}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Realistic Qty</label>
    <input
      name="realisticQuantity"
      value={formData.items[0].realisticQuantity}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Rate</label>
    <input
      name="rate"
      value={formData.items[0].rate}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Net Price</label>
    <input
      name="netPrice"
      value={formData.items[0].netPrice}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
  <div>
    <label>Amount</label>
    <input
      name="amount"
      value={formData.items[0].amount}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>


<div>
    <label>CGST%</label>
    <input
      name="CGST%"
      value={formData.items[0].orderNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>


<div>
    <label>SGST%</label>
    <input
      name="SGST%"
      value={formData.items[0].orderNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>


<div>
    <label>IGST%</label>
    <input
      name="IST%"
      value={formData.items[0].orderNo}
      onChange={(e) => handleItemChange(0, e)}
    />
  </div>
</div> */}

{/* NEW ITEM ENTRY SECTION */}
<div className="form-grid">
  <div>
    <label>Sr. No</label>
    <input name="srNo" value={currentItem.srNo} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Item No</label>
    <input name="itemNo" value={currentItem.itemNo} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Item Name</label>
    <input name="itemName" value={currentItem.itemName} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>HSN</label>
    <input name="hsnCode" value={currentItem.hsnCode} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Details</label>
    <input name="details" value={currentItem.details} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Quantity</label>
    <input name="quantity" value={currentItem.quantity} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Realistic Qty</label>
    <input
      name="realisticQuantity"
      value={currentItem.realisticQuantity}
      onChange={handleCurrentItemChange}
    />
  </div>

  <div>
    <label>Rate</label>
    <input name="rate" value={currentItem.rate} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Net Price</label>
    <input name="netPrice" value={currentItem.netPrice} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>Amount</label>
    <input name="amount" value={currentItem.amount} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>CGST %</label>
    <input name="cgst" value={currentItem.cgst} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>SGST %</label>
    <input name="sgst" value={currentItem.sgst} onChange={handleCurrentItemChange} />
  </div>

  <div>
    <label>IGST %</label>
    <input name="igst" value={currentItem.igst} onChange={handleCurrentItemChange} />
  </div>
</div>


<div className="add-item-container">
  <button type="button" onClick={addItem} className="add-item-btn">
    + Add Item
  </button>
</div>



{/* ITEM ENTRY TABLE */}
<div
  className="items-table-container"
  style={{
    maxHeight: "400px",          // vertical scroll limit
    overflowY: "auto",           // vertical scroll
    overflowX: "auto",           // horizontal scroll if table is wide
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
      minWidth: "900px",        // ensures horizontal scroll if needed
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
      {formData.items.map((item, idx) => (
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
            "igst"
          ].map((field) => (
            <td key={field}>
              <input
                name={field}
                value={item[field]}
                onChange={(e) => handleItemChange(idx, e)}
                style={{ width: "100%", boxSizing: "border-box", padding: "4px 6px" }}
              />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
</div>


      {/* TERMS & TOTAL */}
      <div className="card">
        <label>Terms</label>
        <textarea name="terms" value={formData.terms} onChange={handleChange} />

        <div className="form-grid">
          <div>
            <label>Total (Net)</label>
            <input name="totalNetPrice" value={formData.totalNetPrice} onChange={handleChange} />
          </div>
          <div>
            <label>Total</label>
            <input name="total" value={formData.total} onChange={handleChange} />
          </div>
        </div>
      </div>

<div className="bottom-fields">
  <div className="small-field">
    <label>Packing %</label>
    <input name="packing" value={formData.packing} onChange={handleChange} />
  </div>
  <div className="small-field">
    <label>CFR</label>
    <input name="cfr" value={formData.cfr} onChange={handleChange} />
  </div>
  <div className="small-field">
    <label>FOB</label>
    <input name="fob" value={formData.fob} onChange={handleChange} />
  </div>
  <div className="small-field">
    <label>CIF</label>
    <input name="cif" value={formData.cif} onChange={handleChange} />
  </div>
  <div className="remark-container">
    <label>Remark</label>
    <textarea name="remark" value={formData.remark} onChange={handleChange} />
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
      />
    </div>

    <div className="checkbox-inline">
      <input
        type="checkbox"
        name="noFollowup"
        checked={formData.noFollowup}
        onChange={handleChange}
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
  <button className="save-btn">Save</button>
  <button className="cancel-btn">Cancel</button>
</div>


    </div>
  );
}




//these is correct

// const { poolPromise, sql } = require("../models/db");

// // ===============================
// // GET all quotations
// // ===============================
// exports.getAllQuotations = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query(`
//       SELECT q.Id, q.QuotationNo, q.Date, q.Currency, q.Enquiry, q.Ref, q.ProjectNumber,
//              q.Customer, q.Phone, q.Attn, q.Email, q.Designation, q.Terms,
//              q.TotalNetPrice, q.Total, q.Packing, q.CFR, q.FOB, q.CIF, q.Remark,
//              q.FollowupNo, q.NewChange, q.NoFollowupRequired
//       FROM Quotations q
//       ORDER BY q.Id DESC
//     `);
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


// // ===============================
// // GET quotation by ID
// // ===============================
// exports.getQuotationById = async (req, res) => {
//   try {
//     const pool = await poolPromise;

//     const quotationResult = await pool.request()
//       .input("id", sql.Int, req.params.id)
//       .query(`
//         SELECT q.*, 
//                c.Name AS CustomerName, c.Phone, c.Email,
//                a.AttnName, a.Designation, a.Email AS AttnEmail
//         FROM Quotations q
//         LEFT JOIN Customers c ON q.CustomerID = c.CustomerID
//         LEFT JOIN Attns a ON q.AttnID = a.AttnID
//         WHERE q.QuotationID = @id
//       `);

//     if (!quotationResult.recordset.length) {
//       return res.status(404).json({ message: "Quotation not found" });
//     }

//     const itemsResult = await pool.request()
//       .input("quotationId", sql.Int, req.params.id)
//       .query(`
//         SELECT * FROM QuotationItems 
//         WHERE QuotationID = @quotationId 
//         ORDER BY SrNo
//       `);

//     const quotation = quotationResult.recordset[0];
//     quotation.items = itemsResult.recordset;

//     res.json(quotation);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };



// // ===============================
// // CREATE quotation  ✅ FIXED
// // ===============================
// exports.createQuotation = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const { items, ...q } = req.body;

//     const result = await pool.request()
//       .input("QuotationNo", sql.NVarChar, q.quotationNo)
//       .input("Date", sql.Date, q.date || null)
//       .input("Currency", sql.NVarChar, q.currency)
//       .input("Enquiry", sql.NVarChar, q.enquiry)
//       .input("Ref", sql.NVarChar, q.ref)
//       .input("ProjectNumber", sql.NVarChar, q.projectNumber)
//       .input("CustomerID", sql.Int, q.customerId)
//       .input("AttnID", sql.Int, q.attnId || null)
//       .input("Terms", sql.NVarChar, q.terms)
//       .input("TotalNetPrice", sql.Decimal(18,2), parseFloat(q.totalNetPrice) || 0)
//       .input("Total", sql.Decimal(18,2), parseFloat(q.total) || 0)
//       .input("Packing", sql.Decimal(18,2), parseFloat(q.packing) || 0)
//       .input("CFR", sql.Decimal(18,2), parseFloat(q.cfr) || 0)
//       .input("FOB", sql.Decimal(18,2), parseFloat(q.fob) || 0)
//       .input("CIF", sql.Decimal(18,2), parseFloat(q.cif) || 0)
//       .input("Remark", sql.NVarChar, q.remark)
//       .input("FollowupNo", sql.NVarChar, q.followupNo)
//       .input("NewChange", sql.Bit, q.newChange || 0)
//       .input("NoFollowupRequired", sql.Bit, q.noFollowup || 0)
//       .query(`
//         INSERT INTO Quotations
//         (QuotationNo, Date, Currency, Enquiry, Ref, ProjectNumber, Customer, Attn,
//          Terms, TotalNetPrice, Total, Packing, CFR, FOB, CIF, Remark,
//          FollowupNo, NewChange, NoFollowupRequired)
//         OUTPUT INSERTED.Id
//         VALUES
//         (@QuotationNo,@Date,@Currency,@Enquiry,@Ref,@ProjectNumber,@CustomerID,@AttnID,
//          @Terms,@TotalNetPrice,@Total,@Packing,@CFR,@FOB,@CIF,@Remark,
//          @FollowupNo,@NewChange,@NoFollowupRequired)
//       `);

//     const quotationId = result.recordset[0].Id;  // make sure your table has column 'Id'

//     for (let item of items) {
//       await pool.request()
//         .input("QuotationId", sql.Int, quotationId)
//         .input("SrNo", sql.Int, item.srNo)
//         .input("OrderNo", sql.NVarChar, item.itemNo)
//         .input("Details", sql.NVarChar, item.details)
//         .input("Quantity", sql.Int, item.quantity)
//         .input("RealisticQty", sql.Int, item.realisticQuantity || 0)
//         .input("Rate", sql.Decimal(18,2), item.rate)
//         .input("NetPrice", sql.Decimal(18,2), item.netPrice)
//         .input("Amount", sql.Decimal(18,2), item.amount || 0)
//         .input("CGST", sql.Decimal(5,2), item.cgst || 0)
//         .input("SGST", sql.Decimal(5,2), item.sgst || 0)
//         .input("IGST", sql.Decimal(5,2), item.igst || 0)
//         .query(`
//           INSERT INTO QuotationItems
//           (QuotationId, SrNo, OrderNo, Details, Quantity, RealisticQty, Rate, NetPrice, Amount, CGST, SGST, IGST)
//           VALUES
//           (@QuotationId,@SrNo,@OrderNo,@Details,@Quantity,@RealisticQty,@Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
//         `);
//     }

//     res.status(201).json({ message: "Quotation saved successfully" });
//   } catch (err) {
//     console.error("SAVE ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // ===============================
// // GET all customers
// // ===============================
// exports.getAllCustomers = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request()
//       .query("SELECT CustomerID, Name FROM Customers ORDER BY Name");
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // ===============================
// // GET attns by customer ID
// // ===============================
// exports.getAllAttns = async (req, res) => {
//   try {
//     const customerId = req.query.customerId;
//     const pool = await poolPromise;

//     let query = "SELECT AttnID, AttnName, Email, Designation, CustomerID FROM Attns";
//     if (customerId) query += " WHERE CustomerID = @customerId";

//     const request = pool.request();
//     if (customerId) request.input("customerId", sql.Int, customerId);

//     const result = await request.query(query);
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };





const { poolPromise, sql } = require("../models/db");

/* ===============================
   GET all quotations
================================ */
exports.getAllQuotations = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT 
        q.Id,
        q.QuotationNo,
        q.Date,
        q.Currency,
        q.Enquiry,
        q.Ref,
        q.ProjectNumber,
        q.Customer,
        q.Attn,
        q.TotalNetPrice,
        q.Total,
        q.[FollowupNo]
      FROM Quotations q
      ORDER BY q.Id DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   GET quotation by ID
================================ */
exports.getQuotationById = async (req, res) => {
  try {
    const pool = await poolPromise;

    const quotationResult = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT q.*,
               c.Name AS CustomerName,
               c.Phone AS CustomerPhone,
               c.Email AS CustomerEmail,
               a.AttnName,
               a.Designation,
               a.Email AS AttnEmail
        FROM Quotations q
        LEFT JOIN Customers c ON q.Customer = c.CustomerID
        LEFT JOIN Attns a ON q.Attn = a.AttnID
        WHERE q.Id = @id
      `);

    if (!quotationResult.recordset.length) {
      return res.status(404).json({ message: "Quotation not found" });
    }

    const itemsResult = await pool.request()
      .input("quotationId", sql.Int, req.params.id)
      .query(`
        SELECT *
        FROM QuotationItems
        WHERE QuotationId = @quotationId
        ORDER BY SrNo
      `);

    const quotation = quotationResult.recordset[0];
    quotation.items = itemsResult.recordset || [];

    res.json(quotation);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   CREATE quotation
================================ */
exports.createQuotation = async (req, res) => {
  try {
    const pool = await poolPromise;
    const { items = [], ...q } = req.body;

    const result = await pool.request()
      .input("QuotationNo", sql.NVarChar, q.quotationNo)
      .input("Date", sql.Date, q.date || null)
      .input("Currency", sql.NVarChar, q.currency)
      .input("Enquiry", sql.NVarChar, q.enquiry)
      .input("Ref", sql.NVarChar, q.ref)
      .input("ProjectNumber", sql.NVarChar, q.projectNumber)
      .input("Customer", sql.Int, q.customerId)
      .input("Attn", sql.Int, q.attnId || null)
      .input("Terms", sql.NVarChar, q.terms)
      .input("TotalNetPrice", sql.Decimal(18, 2), q.totalNetPrice || 0)
      .input("Total", sql.Decimal(18, 2), q.total || 0)
      .input("Packing", sql.Decimal(18, 2), q.packing || 0)
      .input("CFR", sql.Decimal(18, 2), q.cfr || 0)
      .input("FOB", sql.Decimal(18, 2), q.fob || 0)
      .input("CIF", sql.Decimal(18, 2), q.cif || 0)
      .input("Remark", sql.NVarChar, q.remark)
      .input("FollowupNo", sql.NVarChar, q.followupNo)
      .input("NewChange", sql.Bit, q.newChange ? 1 : 0)
      .input("NoFollowupRequired", sql.Bit, q.noFollowup ? 1 : 0)
      .query(`
        INSERT INTO Quotations
        (QuotationNo, Date, Currency, Enquiry, Ref, ProjectNumber, Customer, Attn,
         Terms, TotalNetPrice, Total, Packing, CFR, FOB, CIF, Remark,
         FollowupNo, NewChange, NoFollowupRequired)
        OUTPUT INSERTED.Id
        VALUES
        (@QuotationNo,@Date,@Currency,@Enquiry,@Ref,@ProjectNumber,@Customer,@Attn,
         @Terms,@TotalNetPrice,@Total,@Packing,@CFR,@FOB,@CIF,@Remark,
         @FollowupNo,@NewChange,@NoFollowupRequired)
      `);

    const quotationId = result.recordset[0].Id;

    for (const item of items) {
      await pool.request()
        .input("QuotationId", sql.Int, quotationId)
        .input("SrNo", sql.Int, item.srNo || 0)
        .input("OrderNo", sql.NVarChar, item.itemNo || "")
        .input("Details", sql.NVarChar, item.details || "")
        .input("Quantity", sql.Int, item.quantity || 0)
        .input("RealisticQty", sql.Int, item.realisticQuantity || 0)
        .input("Rate", sql.Decimal(18, 2), item.rate || 0)
        .input("NetPrice", sql.Decimal(18, 2), item.netPrice || 0)
        .input("Amount", sql.Decimal(18, 2), item.amount || 0)
        .input("CGST", sql.Decimal(5, 2), item.cgst || 0)
        .input("SGST", sql.Decimal(5, 2), item.sgst || 0)
        .input("IGST", sql.Decimal(5, 2), item.igst || 0)
        .query(`
          INSERT INTO QuotationItems
          (QuotationId, SrNo, OrderNo, Details, Quantity, RealisticQty,
           Rate, NetPrice, Amount, CGST, SGST, IGST)
          VALUES
          (@QuotationId,@SrNo,@OrderNo,@Details,@Quantity,@RealisticQty,
           @Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
        `);
    }

    res.status(201).json({ message: "Quotation saved successfully" });
  } catch (err) {
    console.error("SAVE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   UPDATE quotation
================================ */
exports.updateQuotation = async (req, res) => {
  try {
    const pool = await poolPromise;
    const { items = [], ...q } = req.body;
    const quotationId = parseInt(req.params.id);

    // Update main quotation
    await pool.request()
      .input("Id", sql.Int, quotationId)
      .input("QuotationNo", sql.NVarChar, q.quotationNo)
      .input("Date", sql.Date, q.date || null)
      .input("Currency", sql.NVarChar, q.currency)
      .input("Enquiry", sql.NVarChar, q.enquiry)
      .input("Ref", sql.NVarChar, q.ref)
      .input("ProjectNumber", sql.NVarChar, q.projectNumber)
      .input("Customer", sql.Int, q.customerId)
      .input("Attn", sql.Int, q.attnId || null)
      .input("Terms", sql.NVarChar, q.terms)
      .input("TotalNetPrice", sql.Decimal(18,2), q.totalNetPrice || 0)
      .input("Total", sql.Decimal(18,2), q.total || 0)
      .input("Packing", sql.Decimal(18,2), q.packing || 0)
      .input("CFR", sql.Decimal(18,2), q.cfr || 0)
      .input("FOB", sql.Decimal(18,2), q.fob || 0)
      .input("CIF", sql.Decimal(18,2), q.cif || 0)
      .input("Remark", sql.NVarChar, q.remark)
      .input("FollowupNo", sql.NVarChar, q.followupNo)
      .input("NewChange", sql.Bit, q.newChange ? 1 : 0)
      .input("NoFollowupRequired", sql.Bit, q.noFollowup ? 1 : 0)
      .query(`
        UPDATE Quotations
        SET QuotationNo=@QuotationNo, Date=@Date, Currency=@Currency, Enquiry=@Enquiry,
            Ref=@Ref, ProjectNumber=@ProjectNumber, Customer=@Customer, Attn=@Attn,
            Terms=@Terms, TotalNetPrice=@TotalNetPrice, Total=@Total, Packing=@Packing,
            CFR=@CFR, FOB=@FOB, CIF=@CIF, Remark=@Remark,
            FollowupNo=@FollowupNo, NewChange=@NewChange, NoFollowupRequired=@NoFollowupRequired
        WHERE Id=@Id
      `);

    // Delete existing items
    await pool.request()
      .input("QuotationId", sql.Int, quotationId)
      .query(`DELETE FROM QuotationItems WHERE QuotationId=@QuotationId`);

    // Insert new items
    for (const item of items) {
      await pool.request()
        .input("QuotationId", sql.Int, quotationId)
        .input("SrNo", sql.Int, item.srNo || 0)
        .input("OrderNo", sql.NVarChar, item.itemNo || "")
        .input("Details", sql.NVarChar, item.details || "")
        .input("Quantity", sql.Int, item.quantity || 0)
        .input("RealisticQty", sql.Int, item.realisticQuantity || 0)
        .input("Rate", sql.Decimal(18,2), item.rate || 0)
        .input("NetPrice", sql.Decimal(18,2), item.netPrice || 0)
        .input("Amount", sql.Decimal(18,2), item.amount || 0)
        .input("CGST", sql.Decimal(5,2), item.cgst || 0)
        .input("SGST", sql.Decimal(5,2), item.sgst || 0)
        .input("IGST", sql.Decimal(5,2), item.igst || 0)
        .query(`
          INSERT INTO QuotationItems
          (QuotationId, SrNo, OrderNo, Details, Quantity, RealisticQty,
           Rate, NetPrice, Amount, CGST, SGST, IGST)
          VALUES
          (@QuotationId,@SrNo,@OrderNo,@Details,@Quantity,@RealisticQty,
           @Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
        `);
    }

    res.json({ message: "Quotation updated successfully" });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   DELETE quotation
================================ */
exports.deleteQuotation = async (req, res) => {
  try {
    const pool = await poolPromise;
    const quotationId = parseInt(req.params.id);

    // Delete items first
    await pool.request()
      .input("QuotationId", sql.Int, quotationId)
      .query(`DELETE FROM QuotationItems WHERE QuotationId=@QuotationId`);

    // Delete main quotation
    await pool.request()
      .input("Id", sql.Int, quotationId)
      .query(`DELETE FROM Quotations WHERE Id=@Id`);

    res.json({ message: "Quotation deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   GET all customers
================================ */
exports.getAllCustomers = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT CustomerID, Name FROM Customers ORDER BY Name");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   GET attns by customer ID
================================ */
exports.getAllAttns = async (req, res) => {
  try {
    const customerId = req.query.customerId;
    const pool = await poolPromise;

    let query = "SELECT AttnID, AttnName, Email, Designation, CustomerID FROM Attns";
    if (customerId) query += " WHERE CustomerID = @customerId";

    const request = pool.request();
    if (customerId) request.input("customerId", sql.Int, customerId);

    const result = await request.query(query);
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


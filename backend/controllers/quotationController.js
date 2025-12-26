


// const { poolPromise, sql } = require("../models/db");

// // GET: all quotations
// exports.getAllQuotations = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query("SELECT * FROM Quotations ORDER BY Id DESC");
//     res.json(result.recordset);
//   } catch (err) {
//     console.error("Error fetching quotations:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // GET: single quotation by ID with items
// exports.getQuotationById = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const quotationResult = await pool.request()
//       .input("id", sql.Int, req.params.id)
//       .query("SELECT * FROM Quotations WHERE Id = @id");

//     if (!quotationResult.recordset[0])
//       return res.status(404).json({ message: "Quotation not found" });

//     const itemsResult = await pool.request()
//       .input("quotationId", sql.Int, req.params.id)
//       .query("SELECT * FROM QuotationItems WHERE QuotationId = @quotationId ORDER BY SrNo");

//     const quotation = quotationResult.recordset[0];
//     quotation.items = itemsResult.recordset;

//     res.json(quotation);
//   } catch (err) {
//     console.error("Error fetching quotation by ID:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // POST: create new quotation with items
// exports.createQuotation = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const { items, ...quotationData } = req.body;

//     // Insert into Quotations table
//     const result = await pool.request()
//       .input("QuotationNo", sql.NVarChar, quotationData.quotationNo)
//       //.input("Date", sql.Date, quotationData.date)

//       .input(
//   "Date",
//   sql.Date,
//   quotationData.date ? new Date(quotationData.date) : null
// )


//       .input("Currency", sql.NVarChar, quotationData.currency)
//       .input("Enquiry", sql.NVarChar, quotationData.enquiry)
//       .input("Ref", sql.NVarChar, quotationData.ref)
//       .input("ProjectNumber", sql.NVarChar, quotationData.projectNumber)
//       .input("Customer", sql.NVarChar, quotationData.customer)
//       .input("Phone", sql.NVarChar, quotationData.phone)
//       .input("Attn", sql.NVarChar, quotationData.attn)
//       .input("Email", sql.NVarChar, quotationData.email)
//       .input("Designation", sql.NVarChar, quotationData.designation)
//       .input("Terms", sql.NVarChar, quotationData.terms)
//       .input("TotalNetPrice", sql.Decimal(18, 2), quotationData.totalNetPrice)
//       .input("Total", sql.Decimal(18, 2), quotationData.total)
//       .input("Packing", sql.Decimal(18, 2), quotationData.packing)
//       .input("CFR", sql.Decimal(18, 2), quotationData.cfr)
//       .input("FOB", sql.Decimal(18, 2), quotationData.fob)
//       .input("CIF", sql.Decimal(18, 2), quotationData.cif)
//       .input("Remark", sql.NVarChar, quotationData.remark)
//       .input("FollowupNo", sql.NVarChar, quotationData.followupNo)
//       .input("NewChange", sql.Bit, quotationData.newChange || 0)
//       .input("NoFollowupRequired", sql.Bit, quotationData.noFollowupRequired || 0)
//       .query(`
//         INSERT INTO Quotations
//         (QuotationNo, Date, Currency, Enquiry, Ref, ProjectNumber, Customer, Phone, Attn, Email, Designation, Terms, TotalNetPrice, Total, Packing, CFR, FOB, CIF, Remark, FollowupNo, NewChange, NoFollowupRequired)
//         OUTPUT INSERTED.Id
//         VALUES
//         (@QuotationNo,@Date,@Currency,@Enquiry,@Ref,@ProjectNumber,@Customer,@Phone,@Attn,@Email,@Designation,@Terms,@TotalNetPrice,@Total,@Packing,@CFR,@FOB,@CIF,@Remark,@FollowupNo,@NewChange,@NoFollowupRequired)
//       `);

//     const quotationId = result.recordset[0].Id;
//     console.log("Inserted Quotation ID:", quotationId);

//     // Insert each item
//     for (let item of items) {
//       await pool.request()
//         .input("QuotationId", sql.Int, quotationId)
//         .input("SrNo", sql.Int, item.srNo)
//         .input("OrderNo", sql.NVarChar, item.orderNo)
//         .input("ItemName", sql.NVarChar, item.itemName)
//         .input("HSNCode", sql.NVarChar, item.hsnCode)
//         .input("Details", sql.NVarChar, item.details)
//         .input("Quantity", sql.Int, item.quantity)
//         .input("RealisticQty", sql.Int, item.realisticQty || 0)
//         .input("Rate", sql.Decimal(18, 2), item.rate)
//         .input("NetPrice", sql.Decimal(18, 2), item.netPrice)
//         .input("Amount", sql.Decimal(18, 2), item.amount || 0)
//         .input("CGST", sql.Decimal(5, 2), item.cgst || 0)
//         .input("SGST", sql.Decimal(5, 2), item.sgst || 0)
//         .input("IGST", sql.Decimal(5, 2), item.igst || 0)
//         .query(`
//           INSERT INTO QuotationItems
//           (QuotationId, SrNo, OrderNo, ItemName, HSNCode, Details, Quantity, RealisticQty, Rate, NetPrice, Amount, CGST, SGST, IGST)
//           VALUES
//           (@QuotationId,@SrNo,@OrderNo,@ItemName,@HSNCode,@Details,@Quantity,@RealisticQty,@Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
//         `);
//     }

//     res.status(201).json({ message: "Quotation saved successfully", quotationId });
//   } catch (err) {
//     console.error("Error saving quotation:", err);
//     res.status(500).json({ error: err.message });
//   }
// };




// const { poolPromise, sql } = require("../models/db");

// // GET: all quotations
// exports.getAllQuotations = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query(`
//       SELECT q.*, c.Name AS CustomerName, a.AttnName AS AttnName
//       FROM Quotations q
//       LEFT JOIN Customers c ON q.CustomerID = c.CustomerID
//       LEFT JOIN Attns a ON q.AttnID = a.AttnID
//       ORDER BY q.QuotationID DESC
//     `);
//     res.json(result.recordset);
//   } catch (err) {
//     console.error("Error fetching quotations:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // GET: single quotation by ID with items
// exports.getQuotationById = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const quotationResult = await pool.request()
//       .input("id", sql.Int, req.params.id)
//       .query(`
//         SELECT q.*, c.Name AS CustomerName, c.Phone AS CustomerPhone, c.Email AS CustomerEmail,
//                a.AttnName, a.Designation AS AttnDesignation, a.Email AS AttnEmail
//         FROM Quotations q
//         LEFT JOIN Customers c ON q.CustomerID = c.CustomerID
//         LEFT JOIN Attns a ON q.AttnID = a.AttnID
//         WHERE q.QuotationID = @id
//       `);

//     if (!quotationResult.recordset[0])
//       return res.status(404).json({ message: "Quotation not found" });

//     const itemsResult = await pool.request()
//       .input("quotationId", sql.Int, req.params.id)
//       .query("SELECT * FROM QuotationItems WHERE QuotationID = @quotationId ORDER BY SrNo");

//     const quotation = quotationResult.recordset[0];
//     quotation.items = itemsResult.recordset;

//     res.json(quotation);
//   } catch (err) {
//     console.error("Error fetching quotation by ID:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // POST: create new quotation with items
// exports.createQuotation = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const { items, ...quotationData } = req.body;

//     // Insert into Quotations table using CustomerID and AttnID
//     const result = await pool.request()
//       .input("QuotationNo", sql.NVarChar, quotationData.quotationNo)
//       .input("Date", sql.Date, quotationData.date ? new Date(quotationData.date) : null)
//       .input("Currency", sql.NVarChar, quotationData.currency)
//       .input("Enquiry", sql.NVarChar, quotationData.enquiry)
//       .input("Ref", sql.NVarChar, quotationData.ref)
//       .input("ProjectNumber", sql.NVarChar, quotationData.projectNumber)
//       .input("CustomerID", sql.Int, quotationData.customerId)   // save CustomerID
//       .input("AttnID", sql.Int, quotationData.attnId || null)  // save AttnID
//       .input("Terms", sql.NVarChar, quotationData.terms)
//       .input("TotalNetPrice", sql.Decimal(18, 2), quotationData.totalNetPrice)
//       .input("Total", sql.Decimal(18, 2), quotationData.total)
//       .input("Packing", sql.Decimal(18, 2), quotationData.packing)
//       .input("CFR", sql.Decimal(18, 2), quotationData.cfr)
//       .input("FOB", sql.Decimal(18, 2), quotationData.fob)
//       .input("CIF", sql.Decimal(18, 2), quotationData.cif)
//       .input("Remark", sql.NVarChar, quotationData.remark)
//       .input("FollowupNo", sql.NVarChar, quotationData.followupNo)
//       .input("NewChange", sql.Bit, quotationData.newChange || 0)
//       .input("NoFollowupRequired", sql.Bit, quotationData.noFollowupRequired || 0)
//       .query(`
//         INSERT INTO Quotations
//         (QuotationNo, Date, Currency, Enquiry, Ref, ProjectNumber, CustomerID, AttnID, Terms, TotalNetPrice, Total, Packing, CFR, FOB, CIF, Remark, FollowupNo, NewChange, NoFollowupRequired)
//         OUTPUT INSERTED.QuotationID
//         VALUES
//         (@QuotationNo,@Date,@Currency,@Enquiry,@Ref,@ProjectNumber,@CustomerID,@AttnID,@Terms,@TotalNetPrice,@Total,@Packing,@CFR,@FOB,@CIF,@Remark,@FollowupNo,@NewChange,@NoFollowupRequired)
//       `);

//     const quotationId = result.recordset[0].QuotationID;

//     // Insert each item
//     for (let item of items) {
//       await pool.request()
//         .input("QuotationID", sql.Int, quotationId)
//         .input("SrNo", sql.Int, item.srNo)
//         .input("OrderNo", sql.NVarChar, item.orderNo)
//         .input("ItemName", sql.NVarChar, item.itemName)
//         .input("HSNCode", sql.NVarChar, item.hsnCode)
//         .input("Details", sql.NVarChar, item.details)
//         .input("Quantity", sql.Int, item.quantity)
//         .input("RealisticQty", sql.Int, item.realisticQty || 0)
//         .input("Rate", sql.Decimal(18, 2), item.rate)
//         .input("NetPrice", sql.Decimal(18, 2), item.netPrice)
//         .input("Amount", sql.Decimal(18, 2), item.amount || 0)
//         .input("CGST", sql.Decimal(5, 2), item.cgst || 0)
//         .input("SGST", sql.Decimal(5, 2), item.sgst || 0)
//         .input("IGST", sql.Decimal(5, 2), item.igst || 0)
//         .query(`
//           INSERT INTO QuotationItems
//           (QuotationID, SrNo, OrderNo, ItemName, HSNCode, Details, Quantity, RealisticQty, Rate, NetPrice, Amount, CGST, SGST, IGST)
//           VALUES
//           (@QuotationID,@SrNo,@OrderNo,@ItemName,@HSNCode,@Details,@Quantity,@RealisticQty,@Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
//         `);
//     }

//     res.status(201).json({ message: "Quotation saved successfully", quotationId });
//   } catch (err) {
//     console.error("Error saving quotation:", err);
//     res.status(500).json({ error: err.message });
  
//   }


//   // GET all customers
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

// // GET all Attns
// exports.getAllAttns = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request()
//       .query("SELECT AttnID, CustomerID, AttnName, Designation, Email FROM Attns ORDER BY AttnName");
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// };




// const { poolPromise, sql } = require("../models/db");

// // ===============================
// // GET all quotations
// // ===============================
// exports.getAllQuotations = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query(`
//       SELECT q.*, c.Name AS CustomerName, a.AttnName
//       FROM Quotations q
//       LEFT JOIN Customers c ON q.CustomerID = c.CustomerID
//       LEFT JOIN Attns a ON q.AttnID = a.AttnID
//       ORDER BY q.QuotationID DESC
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

//     if (!quotationResult.recordset.length)
//       return res.status(404).json({ message: "Quotation not found" });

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
// // CREATE quotation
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
//       .input("TotalNetPrice", sql.Decimal(18,2), q.totalNetPrice)
//       .input("Total", sql.Decimal(18,2), q.total)
//       .input("Packing", sql.Decimal(18,2), q.packing)
//       .input("CFR", sql.Decimal(18,2), q.cfr)
//       .input("FOB", sql.Decimal(18,2), q.fob)
//       .input("CIF", sql.Decimal(18,2), q.cif)
//       .input("Remark", sql.NVarChar, q.remark)
//       .input("FollowupNo", sql.NVarChar, q.followupNo)
//       .input("NewChange", sql.Bit, q.newChange || 0)
//       .input("NoFollowupRequired", sql.Bit, q.noFollowup || 0)
//       .query(`
//         INSERT INTO Quotations
//         (QuotationNo, Date, Currency, Enquiry, Ref, ProjectNumber, CustomerID, AttnID,
//          Terms, TotalNetPrice, Total, Packing, CFR, FOB, CIF, Remark,
//          FollowupNo, NewChange, NoFollowupRequired)
//         OUTPUT INSERTED.QuotationID
//         VALUES
//         (@QuotationNo,@Date,@Currency,@Enquiry,@Ref,@ProjectNumber,@CustomerID,@AttnID,
//          @Terms,@TotalNetPrice,@Total,@Packing,@CFR,@FOB,@CIF,@Remark,
//          @FollowupNo,@NewChange,@NoFollowupRequired)
//       `);

//     const quotationId = result.recordset[0].QuotationID;

//     for (let item of items) {
//       await pool.request()
//         .input("QuotationID", sql.Int, quotationId)
//         .input("SrNo", sql.Int, item.srNo)
//         .input("OrderNo", sql.NVarChar, item.orderNo)
//         .input("ItemName", sql.NVarChar, item.itemName)
//         .input("HSNCode", sql.NVarChar, item.hsnCode)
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
//           VALUES
//           (@QuotationID,@SrNo,@OrderNo,@ItemName,@HSNCode,@Details,
//            @Quantity,@RealisticQty,@Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
//         `);
//     }

//     res.status(201).json({ message: "Quotation saved successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };



// // GET Customers (combo box)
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

// // GET Attns (combo box)
// exports.getAllAttns = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request()
//       .query("SELECT AttnID, CustomerID, AttnName FROM Attns ORDER BY AttnName");
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


// router.get("/attns/:customerId", async (req, res) => {
//   try {
//     const customerId = parseInt(req.params.customerId);
//     console.log("Fetching attns for customerID:", customerId); // 🔥
    
//     if (isNaN(customerId)) {
//       return res.status(400).json({ error: "Invalid customerId" });
//     }

//     const pool = await poolPromise;
//     const result = await pool.request()
//       .input("customerId", sql.Int, customerId)
//       .query("SELECT AttnID, AttnName, Email, Designation FROM Attns WHERE CustomerID = @customerId");
    
//     console.log(result.recordset); // 🔥
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });



const { poolPromise, sql } = require("../models/db");

// ===============================
// GET all quotations
// ===============================
exports.getAllQuotations = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT q.*, c.Name AS CustomerName, a.AttnName
      FROM Quotations q
      LEFT JOIN Customers c ON q.CustomerID = c.CustomerID
      LEFT JOIN Attns a ON q.AttnID = a.AttnID
      ORDER BY q.QuotationID DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// GET quotation by ID
// ===============================
exports.getQuotationById = async (req, res) => {
  try {
    const pool = await poolPromise;

    const quotationResult = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT q.*, 
               c.Name AS CustomerName, c.Phone, c.Email,
               a.AttnName, a.Designation, a.Email AS AttnEmail
        FROM Quotations q
        LEFT JOIN Customers c ON q.CustomerID = c.CustomerID
        LEFT JOIN Attns a ON q.AttnID = a.AttnID
        WHERE q.QuotationID = @id
      `);

    if (!quotationResult.recordset.length)
      return res.status(404).json({ message: "Quotation not found" });

    const itemsResult = await pool.request()
      .input("quotationId", sql.Int, req.params.id)
      .query(`
        SELECT * FROM QuotationItems 
        WHERE QuotationID = @quotationId 
        ORDER BY SrNo
      `);

    const quotation = quotationResult.recordset[0];
    quotation.items = itemsResult.recordset;

    res.json(quotation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// CREATE quotation
// ===============================
exports.createQuotation = async (req, res) => {
  try {
    const pool = await poolPromise;
    const { items, ...q } = req.body;

    const result = await pool.request()
      .input("QuotationNo", sql.NVarChar, q.quotationNo)
      .input("Date", sql.Date, q.date || null)
      .input("Currency", sql.NVarChar, q.currency)
      .input("Enquiry", sql.NVarChar, q.enquiry)
      .input("Ref", sql.NVarChar, q.ref)
      .input("ProjectNumber", sql.NVarChar, q.projectNumber)
      .input("CustomerID", sql.Int, q.customerId)
      .input("AttnID", sql.Int, q.attnId || null)
      .input("Terms", sql.NVarChar, q.terms)
      .input("TotalNetPrice", sql.Decimal(18,2), q.totalNetPrice)
      .input("Total", sql.Decimal(18,2), q.total)
      .input("Packing", sql.Decimal(18,2), q.packing)
      .input("CFR", sql.Decimal(18,2), q.cfr)
      .input("FOB", sql.Decimal(18,2), q.fob)
      .input("CIF", sql.Decimal(18,2), q.cif)
      .input("Remark", sql.NVarChar, q.remark)
      .input("FollowupNo", sql.NVarChar, q.followupNo)
      .input("NewChange", sql.Bit, q.newChange || 0)
      .input("NoFollowupRequired", sql.Bit, q.noFollowup || 0)
      .query(`
        INSERT INTO Quotations
        (QuotationNo, Date, Currency, Enquiry, Ref, ProjectNumber, CustomerID, AttnID,
         Terms, TotalNetPrice, Total, Packing, CFR, FOB, CIF, Remark,
         FollowupNo, NewChange, NoFollowupRequired)
        OUTPUT INSERTED.QuotationID
        VALUES
        (@QuotationNo,@Date,@Currency,@Enquiry,@Ref,@ProjectNumber,@CustomerID,@AttnID,
         @Terms,@TotalNetPrice,@Total,@Packing,@CFR,@FOB,@CIF,@Remark,
         @FollowupNo,@NewChange,@NoFollowupRequired)
      `);

    const quotationId = result.recordset[0].QuotationID;

    for (let item of items) {
      await pool.request()
        .input("QuotationID", sql.Int, quotationId)
        .input("SrNo", sql.Int, item.srNo)
        .input("OrderNo", sql.NVarChar, item.orderNo)
        .input("ItemName", sql.NVarChar, item.itemName)
        .input("HSNCode", sql.NVarChar, item.hsnCode)
        .input("Details", sql.NVarChar, item.details)
        .input("Quantity", sql.Int, item.quantity)
        .input("RealisticQty", sql.Int, item.realisticQuantity || 0)
        .input("Rate", sql.Decimal(18,2), item.rate)
        .input("NetPrice", sql.Decimal(18,2), item.netPrice)
        .input("Amount", sql.Decimal(18,2), item.amount || 0)
        .input("CGST", sql.Decimal(5,2), item.cgst || 0)
        .input("SGST", sql.Decimal(5,2), item.sgst || 0)
        .input("IGST", sql.Decimal(5,2), item.igst || 0)
        .query(`
          INSERT INTO QuotationItems
          VALUES
          (@QuotationID,@SrNo,@OrderNo,@ItemName,@HSNCode,@Details,
           @Quantity,@RealisticQty,@Rate,@NetPrice,@Amount,@CGST,@SGST,@IGST)
        `);
    }

    res.status(201).json({ message: "Quotation saved successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// GET all customers
// ===============================
exports.getAllCustomers = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT CustomerID, Name FROM Customers ORDER BY Name");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// GET attns by customer ID
// ===============================
exports.getAllAttns = async (req, res) => {
  try {
    const customerId = req.query.customerId; // pass as query param
    const pool = await poolPromise;

    let query = "SELECT AttnID, AttnName, Email, Designation, CustomerID FROM Attns";
    if (customerId) {
      query += " WHERE CustomerID = @customerId";
    }

    const request = pool.request();
    if (customerId) request.input("customerId", sql.Int, customerId);

    const result = await request.query(query);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

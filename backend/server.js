
// //these is correct as i want

// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Routes
// const salesmanRoutes = require("./routes/salesmanRoutes");
// const menuRoutes = require("./routes/menuRoutes");

// // API endpoints
// app.use("/api/salesman", salesmanRoutes);
// app.use("/api/salesmaster", salesmanRoutes); // optional alias
// app.use("/api/menu", menuRoutes);

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));


//these is correct for dropdown menu

// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Existing routes
// const salesmanRoutes = require("./routes/salesmanRoutes");
// const menuRoutes = require("./routes/menuRoutes");

// // ⭐ NEW ROUTES
// const commonRoutes = require("./routes/CommonRoutes");

// // Apply Routes
// app.use("/api/salesman", salesmanRoutes);
// app.use("/api/salesmaster", salesmanRoutes);
// app.use("/api/menu", menuRoutes);

// // ⭐ REGISTER LEVEL / BRANCH / MANAGER APIs
// app.use("/api", commonRoutes);



// // Start Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));



// // server.js
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Routes
// const salesmanRouter = require("./routes/salesmanRoutes");  // matches your file
// const menuRouter = require("./routes/menuRoutes");          // matches your file
// const levelsRouter = require("./routes/levels");            // matches your file

// app.use("/api/salesman", salesmanRouter);
// app.use("/api/menu", menuRouter);
// app.use("/api/levels", levelsRouter);

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// // server.js
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Routes
// const salesmanRouter = require("./routes/salesmanRoutes");
// const menuRouter = require("./routes/menuRoutes");
// const levelsRouter = require("./routes/levels");
// const CommonRoutes = require("./routes/CommonRoutes"); // ✅ ADD THIS

// const quotationRoutes = require("./routes/quotationRoutes");


// app.use("/api/salesman", salesmanRouter);
// app.use("/api/menu", menuRouter);
// app.use("/api/levels", levelsRouter);
// app.use("/api", CommonRoutes); // ✅ ADD THIS

// app.use("/api/quotations", quotationRoutes);

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Routes
// const salesmanRouter = require("./routes/salesmanRoutes");
// const menuRouter = require("./routes/menuRoutes");
// const levelsRouter = require("./routes/levels");
// const CommonRoutes = require("./routes/CommonRoutes");
// const quotationRoutes = require("./routes/quotationRoutes");
// const followupRoutes = require("./routes/followupRoutes"); // ✅ NEW FOLLOWUP ROUTE

// // Use routes
// app.use("/api/salesman", salesmanRouter);
// app.use("/api/menu", menuRouter);
// app.use("/api/levels", levelsRouter);
// app.use("/api", CommonRoutes);
// app.use("/api/quotations", quotationRoutes);
// app.use("/api/followups", followupRoutes); // ✅ FOLLOWUP ROUTES

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // =======================
// // MIDDLEWARES
// // =======================
// app.use(cors());
// app.use(express.json());

// // =======================
// // ROUTES
// // =======================
// const salesmanRouter = require("./routes/salesmanRoutes");
// const menuRouter = require("./routes/menuRoutes");
// const levelsRouter = require("./routes/levels");
// const CommonRoutes = require("./routes/CommonRoutes");
// const quotationRoutes = require("./routes/quotationRoutes");
// const followupRoutes = require("./routes/followupRoutes");
// const commcusattnRoutes = require("./routes/commcusattnRoutes");
// // =======================
// // USE ROUTES                 
// // =======================
// app.use("/api/salesman", salesmanRouter);
// app.use("/api/menu", menuRouter);
// app.use("/api/levels", levelsRouter);
// app.use("/api", CommonRoutes);
// app.use("/api/quotations", quotationRoutes);
// app.use("/api/followups", followupRoutes);
// app.use("/api", commcusattnRoutes); 

// // =======================
// // HEALTH CHECK (OPTIONAL BUT RECOMMENDED)
// // =======================
// app.get("/", (req, res) => {
//   res.send("API is running 🚀");
// });

// // =======================
// // START SERVER
// // =======================
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`✅ Server running on port ${PORT}`)
// );



// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // =======================
// // MIDDLEWARES
// // =======================
// app.use(cors());
// app.use(express.json());

// // =======================
// // ROUTES
// // =======================
// const salesmanRouter = require("./routes/salesmanRoutes");
// const menuRouter = require("./routes/menuRoutes");
// const levelsRouter = require("./routes/levels");
// const CommonRoutes = require("./routes/CommonRoutes");
// const quotationRoutes = require("./routes/quotationRoutes");
// const followupRoutes = require("./routes/followupRoutes");
// const commcusattnRoutes = require("./routes/commcusattnRoutes");

// // =======================
// // USE ROUTES (ORDER MATTERS)
// // =======================please update server.js

// app.use("/api/customers", commcusattnRoutes); // ✅ customers & attns
// app.use("/api/salesman", salesmanRouter);
// app.use("/api/menu", menuRouter);
// app.use("/api/levels", levelsRouter);
// app.use("/api/quotations", quotationRoutes);
// app.use("/api/followups", followupRoutes);

// // ⚠️ keep CommonRoutes LAST
// app.use("/api", CommonRoutes);

// // =======================
// // HEALTH CHECK
// // =======================
// app.get("/", (req, res) => {
//   res.send("API is running 🚀");
// });

// // =======================
// // START SERVER
// // =======================
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`✅ Server running on port ${PORT}`)
// );


const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// =======================
// MIDDLEWARES
// =======================
app.use(cors());
app.use(express.json());

// =======================
// ROUTES
// =======================
const salesmanRouter = require("./routes/salesmanRoutes");
const menuRouter = require("./routes/menuRoutes");
const levelsRouter = require("./routes/levels");
const quotationRoutes = require("./routes/quotationRoutes");
const followupRoutes = require("./routes/followupRoutes");
const commcusattnRoutes = require("./routes/commcusattnRoutes");
const CommonRoutes = require("./routes/CommonRoutes");

// =======================
// USE ROUTES
// =======================

// ✅ Customers & Attns
app.use("/api/customers", commcusattnRoutes);

// ✅ Quotations
app.use("/api/quotations", quotationRoutes);

// ✅ Other modules
app.use("/api/salesman", salesmanRouter);
app.use("/api/menu", menuRouter);
app.use("/api/levels", levelsRouter);
app.use("/api/followups", followupRoutes);

// ⚠️ Common routes must be LAST
app.use("/api", CommonRoutes);

// =======================
// HEALTH CHECK
// =======================
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// =======================
// START SERVER
// =======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

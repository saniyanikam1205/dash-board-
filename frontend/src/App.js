

// // //these is correct
           
// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";

// import SalesmanMaster from "./pages/SalesmanMaster";

// function AppLayout() {
//   const navigate = useNavigate();
//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanMaster />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }




// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel"; // <-- import new form




// function AppLayout() { 
//   const navigate = useNavigate();
//   const handleNavigate = (route) => navigate(route);
      
//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} /> {/* <-- new route */}

//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }



// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel";
// import FollowupFormPage from "./pages/paymentfollowup/FollowupFormPage";
// // ✅ FIXED IMPORT
// import QuotationForm from "./pages/Quotation/QuotationForm";

// function AppLayout() {
//   const navigate = useNavigate();
//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} />
//         <Route path="/sales/quotation" element={<QuotationForm />} />
//        < Route path="/followup-form" element={<FollowupFormPage />} />
//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }



// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel";
//  import QuotationForm from "./pages/Quotation/QuotationForm";

// function AppLayout() {
//   const navigate = useNavigate();

//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} />
//         <Route path="/sales/quotation" element={<QuotationForm />} />

//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }



// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel";
// import QuotationForm from "./pages/Quotation/QuotationForm";
// import FollowupForm from "./pages/paymentfollowup/FollowupForm"; // <-- added

// function AppLayout() {
//   const navigate = useNavigate();

//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} />
//         <Route path="/sales/quotation" element={<QuotationForm />} />
//         <Route path="/followups" element={<FollowupForm />} /> {/* <-- added */}
//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }


//these is correct as i want

// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel";
// import QuotationForm from "./pages/Quotation/QuotationForm";
// import FollowupForm from "./pages/paymentfollowup/FollowupForm"; // Followup form

// import FollowupPage from "./pages/paymentfollowup/FollowupPage";

// function AppLayout() {
//   const navigate = useNavigate();

//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} />
//         <Route path="/sales/quotation" element={<QuotationForm />} />
        
//         {/* Updated route for FollowupForm */}

//  <Route path="/sales/payment-followup" element={<FollowupPage />} />

//         <Route path="/sales/payment-followup" element={<FollowupForm />} />

         

//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }

//these is correct

// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel";
// import QuotationForm from "./pages/Quotation/QuotationForm";
// import FollowupForm from "./pages/paymentfollowup/FollowupForm";
// import FollowupPage from "./pages/paymentfollowup/FollowupPage";

// function AppLayout() {
//   const navigate = useNavigate();

//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} />
//         <Route path="/sales/quotation" element={<QuotationForm />} />

//         {/* Followup Routes */}
//         <Route path="/sales/payment-followup" element={<FollowupPage />} />        {/* Table */}
//         <Route path="/sales/payment-followup/new" element={<FollowupForm />} />    {/* Add Form */}
//         <Route path="/sales/payment-followup/:id" element={<FollowupForm />} /> {/* Edit Form */}
//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }


//these is correct

// import React from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
// import Layout from "./pages/Layout";
// import SalesmanPage from "./pages/SalesmanPage";
// import NewLevel from "./pages/NewLevel";
// import QuotationForm from "./pages/Quotation/QuotationForm";
// import QuotationPage from "./pages/Quotation/QuotationPage";
// import FollowupForm from "./pages/paymentfollowup/FollowupForm";
// import FollowupPage from "./pages/paymentfollowup/FollowupPage";

// function AppLayout() {
//   const navigate = useNavigate();

//   const handleNavigate = (route) => navigate(route);

//   return (
//     <Layout onNavigate={handleNavigate}>
//       <Routes>
//         <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
//         <Route path="/salesman" element={<SalesmanPage />} />
//         <Route path="/sales" element={<h2>Sales Page</h2>} />
//         <Route path="/new-level" element={<NewLevel />} />
        
// <Route path="/sales/quotation" element={<QuotationPage />} />        {/* TABLE */}
// <Route path="/sales/quotation/new" element={<QuotationForm />} />    {/* ADD */}
// <Route path="/sales/quotation/view/:id" element={<QuotationForm />} />{/* VIEW */}
// <Route path="/sales/quotation/edit/:id" element={<QuotationForm />} />    {/* EDIT */}
//         {/* Followup Routes */}
//         <Route path="/sales/payment-followup" element={<FollowupPage />} />        {/* Table */}
//         <Route path="/sales/payment-followup/new" element={<FollowupForm />} />    {/* Add Form */}
//  <Route path="/sales/payment-followup/edit/:id" element={<FollowupForm />} />{/* Edit Form */}
//         <Route path="/sales/payment-followup/view/:id" element={<FollowupForm />} />
//       </Routes>
//     </Layout>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppLayout />
//     </BrowserRouter>
//   );
// }




//these is correct

import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Layout from "./pages/Layout";
import SalesmanPage from "./pages/SalesmanPage";
import NewLevel from "./pages/NewLevel";
import QuotationForm from "./pages/Quotation/QuotationForm";
import QuotationPage from "./pages/Quotation/QuotationPage";
import FollowupForm from "./pages/paymentfollowup/FollowupForm";
import FollowupPage from "./pages/paymentfollowup/FollowupPage";

function AppLayout() {
  const navigate = useNavigate();

  // ✅ STEP 1: Theme state
  const [mode, setMode] = useState("light");

  // ✅ STEP 2: Toggle function
  const toggleTheme = () => {
    setMode(prev => (prev === "light" ? "dark" : "light"));
  };

  const handleNavigate = (route) => navigate(route);

  return (
    // ✅ STEP 3: Pass mode & toggle to Layout
    <Layout
      onNavigate={handleNavigate}
      mode={mode}
      toggleTheme={toggleTheme}
    >
      <Routes>
        <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
        <Route path="/salesman" element={<SalesmanPage />} />
        <Route path="/sales" element={<h2>Sales Page</h2>} />
        <Route path="/new-level" element={<NewLevel />} />

        {/* Quotation */}
        <Route path="/sales/quotation" element={<QuotationPage />} />
        <Route path="/sales/quotation/new" element={<QuotationForm />} />
        <Route path="/sales/quotation/view/:id" element={<QuotationForm />} />
        <Route path="/sales/quotation/edit/:id" element={<QuotationForm />} />

        {/* Followup */}
        <Route path="/sales/payment-followup" element={<FollowupPage />} />
        <Route path="/sales/payment-followup/new" element={<FollowupForm />} />
        <Route path="/sales/payment-followup/edit/:id" element={<FollowupForm />} />
        <Route path="/sales/payment-followup/view/:id" element={<FollowupForm />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}


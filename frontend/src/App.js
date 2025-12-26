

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




import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Layout from "./pages/Layout";
import SalesmanPage from "./pages/SalesmanPage";
import NewLevel from "./pages/NewLevel";
import QuotationForm from "./pages/Quotation/QuotationForm";
import FollowupForm from "./pages/paymentfollowup/FollowupForm"; // Followup form


function AppLayout() {
  const navigate = useNavigate();

  const handleNavigate = (route) => navigate(route);

  return (
    <Layout onNavigate={handleNavigate}>
      <Routes>
        <Route path="/" element={<h2>Welcome to Dashboard</h2>} />
        <Route path="/salesman" element={<SalesmanPage />} />
        <Route path="/sales" element={<h2>Sales Page</h2>} />
        <Route path="/new-level" element={<NewLevel />} />
        <Route path="/sales/quotation" element={<QuotationForm />} />
        
        {/* Updated route for FollowupForm */}
        <Route path="/sales/payment-followup" element={<FollowupForm />} />

         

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




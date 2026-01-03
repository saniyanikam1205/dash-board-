


//these is correct

// import React from "react";
// import Sidebar from "../Sidebar";   // ✅ correct import

// export default function Layout({ children, onNavigate }) {
//   return (
//     <div className="layout" style={{ display: "flex" }}>
//       {/* Sidebar */}
//       <Sidebar onNavigate={onNavigate} />

//       {/* Page Content */}
//       <main className="content" style={{ flex: 1, padding: "20px" }}>
//         {children}
//       </main>
//     </div>
//   );
// }



// these is correct

// import React from "react";
// import Sidebar from "../Sidebar";
// import "./Layout.css";

// export default function Layout({ children, onNavigate }) {
//   return (
//     <div className="dashboard-layout">
//       <Sidebar onNavigate={onNavigate} />

//       <main className="dashboard-content">
//         {children}
//       </main>
//     </div>

    
//   );
// }


//breadcrump

import React from "react";
import Sidebar from "../Sidebar";
import Breadcrumbs from "./Breadcrumbs";
import "./Layout.css";

export default function Layout({ children, onNavigate }) {
  return (
    <div className="dashboard-layout">
      <Sidebar onNavigate={onNavigate} />

      <main className="dashboard-content">
        {/* Breadcrumb here */}
        <Breadcrumbs />

        {/* Page content */}
        {children}
      </main>
    </div>
  );
}

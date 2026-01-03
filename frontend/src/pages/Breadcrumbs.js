// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import "./Breadcrumbs.css";

// export default function Breadcrumbs() {
//   const location = useLocation();
//   const paths = location.pathname.split("/").filter(Boolean);

//   return (
//     <div className="breadcrumbs">
//       <Link to="/" className="breadcrumb-link">Dashboard</Link>

//       {paths.map((path, index) => {
//         const routeTo = "/" + paths.slice(0, index + 1).join("/");
//         const isLast = index === paths.length - 1;

//         return (
//           <span key={index}>
//             <span className="separator"> / </span>
//             {isLast ? (
//               <span className="breadcrumb-active">
//                 {path.replace("-", " ").toUpperCase()}
//               </span>
//             ) : (
//               <Link to={routeTo} className="breadcrumb-link">
//                 {path.replace("-", " ").toUpperCase()}
//               </Link>
//             )}
//           </span>
//         );
//       })}
//     </div>
//   );
// }




// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   FiHome,
//   FiChevronRight,
//   FiGrid,
//   FiUsers,
//   FiSettings,
//   FiFileText,
// } from "react-icons/fi";
// import "./Breadcrumbs.css";

// // Map route names to icons
// const iconMap = {
//   dashboard: <FiGrid />,
//   users: <FiUsers />,
//   settings: <FiSettings />,
//   reports: <FiFileText />,
// };

// export default function Breadcrumbs() {
//   const location = useLocation();
//   const paths = location.pathname.split("/").filter(Boolean);

//   return (
//     <nav className="breadcrumbs">
//       {/* Home / Dashboard */}
//       <Link to="/" className="breadcrumb-link">
//         <FiHome className="breadcrumb-icon" />
//         <span>Dashboard</span>
//       </Link>

//       {paths.map((path, index) => {
//         const routeTo = "/" + paths.slice(0, index + 1).join("/");
//         const isLast = index === paths.length - 1;
//         const label = path.replace("-", " ");

//         return (
//           <span key={index} className="breadcrumb-item">
//             <FiChevronRight className="breadcrumb-separator" />

//             {isLast ? (
//               <span className="breadcrumb-active">
//                 {iconMap[path] && (
//                   <span className="breadcrumb-icon">{iconMap[path]}</span>
//                 )}
//                 {label}
//               </span>
//             ) : (
//               <Link to={routeTo} className="breadcrumb-link">
//                 {iconMap[path] && (
//                   <span className="breadcrumb-icon">{iconMap[path]}</span>
//                 )}
//                 {label}
//               </Link>
//             )}
//           </span>
//         );
//       })}
//     </nav>
//   );
// }



// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   FiHome,
//   FiChevronRight,
//   FiGrid,
//   FiUsers,
//   FiSettings,
//   FiFileText,
// } from "react-icons/fi";
// import "./Breadcrumbs.css";

// // Route → Icon mapping
// const iconMap = {
//   dashboard: <FiGrid />,
//   users: <FiUsers />,
//   settings: <FiSettings />,
//   reports: <FiFileText />,
//   story: <FiFileText />,
// };

// export default function Breadcrumbs() {
//   const location = useLocation();

//   // 🔥 PRIORITY: sidebar click → fallback to URL
//   const paths =
//     location.state?.breadcrumbs ||
//     location.pathname
//       .split("/")
//       .filter(Boolean)
//       .map(decodeURIComponent);

//   return (
//     <nav className="breadcrumbs">
//       {/* Dashboard */}
//       <Link to="/" className="breadcrumb-link">
//         <FiHome className="breadcrumb-icon" />
//         <span>Dashboard</span>
//       </Link>

//       {paths.map((path, index) => {
//         const isLast = index === paths.length - 1;
//         const raw = String(path);

//         const label = raw
//           .replace(/-/g, " ")
//           .replace(/\b\w/g, (c) => c.toUpperCase());

//         const routeTo = "/" + paths.slice(0, index + 1).join("/");

//         return (
//           <span key={index} className="breadcrumb-item">
//             <FiChevronRight className="breadcrumb-separator" />

//             {isLast ? (
//               <span className="breadcrumb-active">
//                 {iconMap[raw] && (
//                   <span className="breadcrumb-icon">{iconMap[raw]}</span>
//                 )}
//                 <span>{label}</span>
//               </span>
//             ) : (
//               <Link to={routeTo} className="breadcrumb-link">
//                 {iconMap[raw] && (
//                   <span className="breadcrumb-icon">{iconMap[raw]}</span>
//                 )}
//                 <span>{label}</span>
//               </Link>
//             )}
//           </span>
//         );
//       })}
//     </nav>
//   );
// }



import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiChevronRight,
  FiGrid,
  FiUsers,
  FiSettings,
  FiFileText,
  FiShoppingCart,
  FiTool,
  FiBox,
  FiBarChart2,
} from "react-icons/fi";
import "./Breadcrumbs.css";

// Map the exact sidebar titles to icons
const iconMap = {
  "Dashboard": <FiGrid />,
  "Users": <FiUsers />,
  "Settings": <FiSettings />,
  "Reports": <FiFileText />,
  "Story": <FiFileText />,
  "Sales Information system": <FiFileText />,
  "Sales": <FiShoppingCart />,
  "Purchase": <FiBox />,
  "Job work": <FiTool />,
  "Store": <FiGrid />,
  "Accounts": <FiUsers />,
  "Faulty/Warranty Units": <FiSettings />,
  "Export (CXML/ASCII)": <FiBarChart2 />,
  "MIS": <FiFileText />,
  "Utility": <FiTool />,
};

export default function Breadcrumbs() {
  const location = useLocation();

  // Get breadcrumbs from sidebar click, fallback to URL
  const paths =
    location.state?.breadcrumbs ||
    location.pathname
      .split("/")
      .filter(Boolean)
      .map(decodeURIComponent);

  return (
    <nav className="breadcrumbs">
      {/* Dashboard */}
      <Link to="/" className="breadcrumb-link">
        <FiHome className="breadcrumb-icon" />
        <span>Dashboard</span>
      </Link>

      {paths.map((path, index) => {
        const isLast = index === paths.length - 1;
        const label = path; // Use original title
        const routeTo = "/" + paths.slice(0, index + 1).join("/");

        return (
          <span key={index} className="breadcrumb-item">
            <FiChevronRight className="breadcrumb-separator" />

            {isLast ? (
              <span className="breadcrumb-active">
                {iconMap[label] && (
                  <span className="breadcrumb-icon">{iconMap[label]}</span>
                )}
                <span>{label}</span>
              </span>
            ) : (
              <Link to={routeTo} className="breadcrumb-link">
                {iconMap[label] && (
                  <span className="breadcrumb-icon">{iconMap[label]}</span>
                )}
                <span>{label}</span>
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

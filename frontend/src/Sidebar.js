
// //these is correct code
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import './Sidebar.css';

// function MenuItem({ node, level = 0, onNavigate }) {
//   const [open, setOpen] = useState(false);
//   const hasChildren = node.children && node.children.length > 0;

//   return (
//     <div className={`menu-item level-${level}`}>
//       <div className="menu-title" onClick={() => {
//         if (hasChildren) setOpen(o => !o);
//         else if (node.route) onNavigate(node.route);
//       }}>
//         {hasChildren && <span className="chev">{open ? '▾' : '▸'}</span>}
//         <span className="title-text">{node.title}</span>
//       </div>

//       {hasChildren && open && (
//         <div className="submenu">
//           {node.children.map(child => (
//             <MenuItem key={child.id} node={child} level={level + 1} onNavigate={onNavigate} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function buildMenuTree(menu) {
//   const map = {};
//   const roots = [];

//   menu.forEach(item => map[item.id] = { ...item, children: [] });
//   menu.forEach(item => {
//     if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
//     else roots.push(map[item.id]);
//   });

//   return roots;
// }

// export default function Sidebar({ onNavigate }) {
//   const [menu, setMenu] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let mounted = true;
//     axios.get('http://localhost:3001/api/menu')
//       .then(resp => {
//         if (!mounted) return;
//         const tree = buildMenuTree(resp.data);
//         setMenu(tree);
//       })
//       .catch(err => console.error('Failed loading menu', err))
//       .finally(() => mounted && setLoading(false));
//     return () => { mounted = false; }
//   }, []);

//   if (loading) return <div className="sidebar">Loading menu...</div>;

//   return (
//     <aside className="sidebar">
//       {menu.map(node => (
//         <MenuItem key={node.id} node={node} onNavigate={onNavigate} />
//       ))}

//       <div className="menu-item" style={{ marginTop: "30px", padding: "10px" }}>
//         <button onClick={() => onNavigate("/salesman")}>
//        Add Salesman
// </button>

//       </div>
//     </aside>
//   );
// }




// //Thses is correct as i want

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Sidebar.css";

// function MenuItem({ node, level = 0, onNavigate }) {
//   const [open, setOpen] = useState(false);
//   const hasChildren = node.children?.length > 0;

//   const handleClick = () => {
//     if (hasChildren) setOpen(!open);
//     else if (node.route) {
//       // Check for 12th submenu (index 11) under any main menu
//       if (node.parent_id && node.indexInParent === 11) {
//         onNavigate("/salesman");
//       } else {
//         onNavigate(node.route);
//       }
//     }
//   };

//   return (
//     <div className={`menu-item level-${level}`}>
//       <div className="menu-title" onClick={handleClick}>
//         {hasChildren && <span className="arrow">{open ? "▼" : "▶"}</span>}
//         <span>{node.title}</span>
//       </div>
//       {hasChildren && open && (
//         <div className="submenu">
//           {node.children.map((child, idx) => (
//             <MenuItem
//               key={child.id}
//               node={{ ...child, indexInParent: idx }}
//               level={level + 1}
//               onNavigate={onNavigate}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function buildMenuTree(menu) {
//   const map = {};
//   const roots = [];
//   menu.forEach((item) => (map[item.id] = { ...item, children: [] }));
//   menu.forEach((item) => {
//     if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
//     else roots.push(map[item.id]);
//   });
//   return roots;
// }

// export default function Sidebar({ onNavigate }) {
//   const [menu, setMenu] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3001/api/menu")
//       .then((resp) => setMenu(buildMenuTree(resp.data)))
//       .catch((err) => console.error("Menu load failed", err));
//   }, []);

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">Samartha ERP</h2>

//       {menu.map((node) => (
//         <MenuItem key={node.id} node={node} onNavigate={onNavigate} />
//       ))}
//     </aside>
//   );
// }

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Sidebar.css";

// function MenuItem({ node, level = 0, onNavigate }) {
//   const [open, setOpen] = useState(false);
//   const hasChildren = node.children?.length > 0;

//   const handleClick = () => {
//     if (hasChildren) {
//       setOpen(!open);
//     } else if (node.route) {
//       // Reliable check for Salesman Master Entry
//       if (node.route === "/sales/salesman-master") {
//         onNavigate("/salesman"); // navigate to your SalesmanMaster page
//       } else {
//         onNavigate(node.route);
//       }
//     }
//   };

//   return (
//     <div className={`menu-item level-${level}`}>
//       <div className="menu-title" onClick={handleClick}>
//         {hasChildren && <span className="arrow">{open ? "▼" : "▶"}</span>}
//         <span>{node.title}</span>
//       </div>
//       {hasChildren && open && (
//         <div className="submenu">
//           {node.children.map((child) => (
//             <MenuItem
//               key={child.id}
//               node={child}
//               level={level + 1}
//               onNavigate={onNavigate}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// // Convert flat menu array from backend into tree structure
// function buildMenuTree(menu) {
//   const map = {};
//   const roots = [];

//   menu.forEach((item) => (map[item.id] = { ...item, children: [] }));
//   menu.forEach((item) => {
//     if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
//     else roots.push(map[item.id]);
//   });

//   return roots;
// }

// export default function Sidebar({ onNavigate }) {
//   const [menu, setMenu] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/menu") // make sure backend port is correct
//       .then((resp) => setMenu(buildMenuTree(resp.data)))
//       .catch((err) => console.error("Menu load failed", err));
//   }, []);

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">Samartha ERP</h2>
//       {menu.map((node) => (
//         <MenuItem key={node.id} node={node} onNavigate={onNavigate} />
//       ))}
//     </aside>
//   );
// }

//these is correct sidebar as i want 

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Sidebar.css";

// function MenuItem({
//   node,
//   level = 0,
//   onNavigate,
//   isFirstMainMenu = false,
//   isSecondMainMenu = false,
//   isThirdMainMenu = false,
//   isFourthMainMenu = false,
//   isFifthMainMenu = false,
//   isSixthMainMenu = false, 
//   isTenthMainMenu = false,
//  // parentId = null, // NEW: index of parent submenu
// }) {
//   const [open, setOpen] = useState(false);
//   const hasChildren = node.children?.length > 0;

//   const handleClick = () => {
//     if (hasChildren) {
//       setOpen(!open);
//     } else if (node.route) {
//       if (node.route === "/sales/salesman-master") {
//         onNavigate("/salesman");
//       } else {
//         onNavigate(node.route);
//       }
//     }
//   };

//   return (
//     <div className={`menu-item level-${level}`}>
//       <div className="menu-title" onClick={handleClick}>
//         {hasChildren && <span className="arrow">{open ? "▼" : "▶"}</span>}
//         <span>{node.title}</span>
//       </div>

//       {hasChildren && open && (
//         <div className="submenu">
//           {node.children.map((child, index) => (
//             <React.Fragment key={child.id}>
//               <MenuItem
//                 node={child}
//                 level={level + 1}
//                 onNavigate={onNavigate}
//                 isFirstMainMenu={false}
//                 isSecondMainMenu={false}
//                 isThirdMainMenu={false}
//                 isFourthMainMenu={false}
//                 isFifthMainMenu={false}
//                 isSixthMainMenu={false}
//                 isTenthMainMenu={false}
//                 //parentId={level === 0 ? index : parentId}
//               />

//               {/* ⭐ FIRST MAIN MENU separators */}
//               {isFirstMainMenu && level === 0 && (
//                 <>
//                   {index === 8 && <hr className="submenu-separator" />}
//                   {index === 13 && <hr className="submenu-separator" />}
//                 </>
//               )}

//               {/* ⭐ SECOND MAIN MENU separator */}
//               {isSecondMainMenu && level === 0 && index === 16 && (
//                 <hr className="submenu-separator" />
//               )}

//               {/* ⭐ THIRD MAIN MENU → separate first 8 */}
//               {isThirdMainMenu && level === 0 && index === 7 && (
//                 <hr className="submenu-separator" />
//               )}

//               {/* ⭐ FOURTH MAIN MENU → separate first 3 */}
//               {isFourthMainMenu && level === 0 && index === 2 && (
//                 <hr className="submenu-separator" />
//               )}

//               {/* ⭐ FIFTH MAIN MENU → separate first 3 */}
//               {isFifthMainMenu && level === 0 && index === 2 && (
//                 <hr className="submenu-separator" />
//               )}

//               {/* ⭐ SIXTH MAIN MENU → 9, 14, 22 separators */}
//               {isSixthMainMenu && level === 0 && (
//                 <>
//                   {index === 8 && <hr className="submenu-separator" />}
//                   {index === 13 && <hr className="submenu-separator" />}
//                   {index === 21 && <hr className="submenu-separator" />}
//                 </>
//               )}

//                {/* ⭐ TENTH MAIN MENU → after 1st and 7th submenu */}
//               {isTenthMainMenu && level === 0 && (
//                 <>
//                   {index === 0 && <hr className="submenu-separator" />}
//                   {index === 6 && <hr className="submenu-separator" />}
//                 </>
//               )}
//             </React.Fragment>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// // Convert flat menu array into tree structure
// function buildMenuTree(menu) {
//   const map = {};
//   const roots = [];

//   menu.forEach((item) => (map[item.id] = { ...item, children: [] }));
//   menu.forEach((item) => {
//     if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
//     else roots.push(map[item.id]);
//   });

//   return roots;
// }

// export default function Sidebar({ onNavigate }) {
//   const [menu, setMenu] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/menu")
//       .then((resp) => setMenu(buildMenuTree(resp.data)))
//       .catch((err) => console.error("Menu load failed", err));
//   }, []);

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">Samartha ERP</h2>

//       {menu.map((node, index) => (
//         <MenuItem
//           key={node.id}
//           node={node}
//           onNavigate={onNavigate}
//           isFirstMainMenu={index === 0} // ONLY first main menu
//           isSecondMainMenu={index === 1}// ONLY Second main menu
//           isThirdMainMenu={index === 2}
//           isFourthMainMenu={index === 3}
//           isFifthMainMenu={index === 4}
//            isSixthMainMenu={index === 5}
//            isTenthMainMenu={index === 9}
//         />
//       ))}
      


//     </aside>
//   );
//}



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Sidebar.css";

// function MenuItem({
//   node,
//   level = 0,
//   onNavigate,
//   isFirstMainMenu = false,
//   isSecondMainMenu = false,
//   isThirdMainMenu = false,
//   isFourthMainMenu = false,
//   isFifthMainMenu = false,
//   isSixthMainMenu = false, 
//    isTenthMainMenu = false,
  
// }) {
//   const [open, setOpen] = useState(false);
//   const hasChildren = node.children?.length > 0;

//   const handleClick = () => {
//     if (hasChildren) {
//       setOpen(!open);
//     } else if (node.route) {
//       // ⭐ Updated navigation for Salesman
//       if (node.route === "/sales/salesman-master") {
//         // Navigate to the new Salesman List page instead of opening form directly
//         onNavigate("/salesman"); 
//       } else {
//         onNavigate(node.route);
//       }
//     }
//   };

//   return (
//     <div className={`menu-item level-${level}`}>
//       <div className="menu-title" onClick={handleClick}>
//         {hasChildren && <span className="arrow">{open ? "▼" : "▶"}</span>}
//         <span>{node.title}</span>
//       </div>

//       {hasChildren && open && (
//         <div className="submenu">
//           {node.children.map((child, index) => (
//             <React.Fragment key={child.id}>
//               <MenuItem
//                 node={child}
//                 level={level + 1}
//                 onNavigate={onNavigate}
//                 isFirstMainMenu={false}
//                 isSecondMainMenu={false}
//                 isThirdMainMenu={false}
//                 isFourthMainMenu={false}
//                 isFifthMainMenu={false}
//                 isSixthMainMenu={false}
//                 // isTenthMainMenu={false}
//                 isTenthMainMenu={isTenthMainMenu}
//               />

//               {/* ⭐ Separator logic remains unchanged */}
//               {isFirstMainMenu && level === 0 && (
//                 <>
//                   {index === 8 && <hr className="submenu-separator" />}
//                   {index === 13 && <hr className="submenu-separator" />}
//                 </>
//               )}
//               {isSecondMainMenu && level === 0 && index === 16 && <hr className="submenu-separator" />}
//               {isThirdMainMenu && level === 0 && index === 7 && <hr className="submenu-separator" />}
//               {isFourthMainMenu && level === 0 && index === 2 && <hr className="submenu-separator" />}
//               {isFifthMainMenu && level === 0 && index === 2 && <hr className="submenu-separator" />}
//               {isSixthMainMenu && level === 0 && (
//                 <>
//                   {index === 8 && <hr className="submenu-separator" />}
//                   {index === 13 && <hr className="submenu-separator" />}
//                   {index === 21 && <hr className="submenu-separator" />}
//                 </>
//               )}
//                {isTenthMainMenu && level === 0 && (
//                 <>
//                   {index === 0 && <hr className="submenu-separator" />}
//                   {index === 6 && <hr className="submenu-separator" />}
//                 </>
//               )}  
               
//                {isTenthMainMenu && level === 1 && (
//   <>
//     {[5, 7, 9].includes(index) && (
//       <hr className="submenu-separator" />
//     )}
//   </>
// )}

//             </React.Fragment>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function buildMenuTree(menu) {
//   const map = {};
//   const roots = [];

//   menu.forEach((item) => (map[item.id] = { ...item, children: [] }));
//   menu.forEach((item) => {
//     if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
//     else roots.push(map[item.id]);
//   });

//   return roots;
// }

// export default function Sidebar({ onNavigate }) {
//   const [menu, setMenu] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/menu")
//       .then((resp) => setMenu(buildMenuTree(resp.data)))
//       .catch((err) => console.error("Menu load failed", err));
//   }, []);

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">Samartha ERP</h2>

//       {menu.map((node, index) => (
//         <MenuItem
//           key={node.id}
//           node={node}
//           onNavigate={onNavigate}
//           isFirstMainMenu={index === 0}
//           isSecondMainMenu={index === 1}
//           isThirdMainMenu={index === 2}
//           isFourthMainMenu={index === 3}
//           isFifthMainMenu={index === 4}
//           isSixthMainMenu={index === 5}
//           // isTenthMainMenu={index === 9}
//           isTenthMainMenu={node.title === "Utility"}

//         />
//       ))}
//     </aside>
//   );  
// }





// //these is correct

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   FiFileText,
//   FiShoppingCart,
//   FiTool,
//   FiGrid,
//   FiUsers,
//   FiSettings,
//   FiBarChart2,
//   FiBox
// } from "react-icons/fi";
// import "./Sidebar.css";
// import { FiChevronRight } from "react-icons/fi";




// function MenuItem({
//   node,
//   level = 0,
//   onNavigate,
//   isFirstMainMenu = false,
//   isSecondMainMenu = false,
//   isThirdMainMenu = false,
//   isFourthMainMenu = false,
//   isFifthMainMenu = false,
//   isSixthMainMenu = false,
//   isTenthMainMenu = false,
// }) {
//   const [open, setOpen] = useState(false);
//   const hasChildren = node.children?.length > 0;

//   const handleClick = () => {
//     if (hasChildren) {
//       setOpen(!open);
//     } else if (node.route) {
//       if (node.route === "/sales/salesman-master") {
//         onNavigate("/salesman");
//       } else {
//         onNavigate(node.route);
//       }
//     }
//   };

//   const getIcon = (title) => {
//     switch (title) {
//       case "Sales Information system": return <FiFileText />;
//       case "Sales": return <FiShoppingCart />;
//       case "Purchase": return <FiBox />;
//       case "Job work": return <FiTool />;
//       case "Store": return <FiGrid />;
//       case "Accounts": return <FiUsers />;
//       case "Faulty/Warranty Units": return <FiSettings />;
//       case "Export (CXML/ASCII)": return <FiBarChart2 />;
//       case "MIS": return <FiFileText />;
//       case "Utility": return <FiTool />;
//       default: return null;
//     }
//   };

//   return (
//     <div className={`menu-item level-${level}`}>
//       <div className="menu-title" onClick={handleClick}>
//         {hasChildren && (
//   <FiChevronRight className={`chevron ${open ? "open" : ""}`} />
// )}

//         {/* Show icon only for main menu */}
//         {level === 0 && <span className="menu-icon">{getIcon(node.title)}</span>}
//         <span>{node.title}</span>
//       </div>

//       {hasChildren && open && (
//         <div className="submenu">
//           {node.children.map((child, index) => (
//             <React.Fragment key={child.id}>
//               <MenuItem
//                 node={child}
//                 level={level + 1}
//                 onNavigate={onNavigate}
//                 isFirstMainMenu={false}
//                 isSecondMainMenu={false}
//                 isThirdMainMenu={false}
//                 isFourthMainMenu={false}
//                 isFifthMainMenu={false}
//                 isSixthMainMenu={false}
//                 isTenthMainMenu={isTenthMainMenu}
//               />

//               {isFirstMainMenu && level === 0 && (
//                 <>
//                   {index === 8 && <hr className="submenu-separator" />}
//                   {index === 13 && <hr className="submenu-separator" />}
//                 </>
//               )}
//               {isSecondMainMenu && level === 0 && index === 16 && <hr className="submenu-separator" />}
//               {isThirdMainMenu && level === 0 && index === 7 && <hr className="submenu-separator" />}
//               {isFourthMainMenu && level === 0 && index === 2 && <hr className="submenu-separator" />}
//               {isFifthMainMenu && level === 0 && index === 2 && <hr className="submenu-separator" />}
//               {isSixthMainMenu && level === 0 && (
//                 <>
//                   {index === 8 && <hr className="submenu-separator" />}
//                   {index === 13 && <hr className="submenu-separator" />}
//                   {index === 21 && <hr className="submenu-separator" />}
//                 </>
//               )}
//               {isTenthMainMenu && level === 0 && (
//                 <>
//                   {index === 0 && <hr className="submenu-separator" />}
//                   {index === 6 && <hr className="submenu-separator" />}
//                 </>
//               )}
//               {isTenthMainMenu && level === 1 && (
//                 <>
//                   {[5, 7, 9].includes(index) && <hr className="submenu-separator" />}
//                 </>
//               )}
//             </React.Fragment>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function buildMenuTree(menu) {
//   const map = {};
//   const roots = [];

//   menu.forEach((item) => (map[item.id] = { ...item, children: [] }));
//   menu.forEach((item) => {
//     if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
//     else roots.push(map[item.id]);
//   });

//   return roots;
// }

// export default function Sidebar({ onNavigate }) {
//   const [menu, setMenu] = useState([]);


//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/menu")
//       .then((resp) => setMenu(buildMenuTree(resp.data)))


//       .catch((err) => console.error("Menu load failed", err));
//   }, []);

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">Samartha ERP</h2>


     

//       {menu.map((node, index) => (
//         <MenuItem
//           key={node.id}
//           node={node}
//           onNavigate={onNavigate}
//           isFirstMainMenu={index === 0}
//           isSecondMainMenu={index === 1}
//           isThirdMainMenu={index === 2}
//           isFourthMainMenu={index === 3}
//           isFifthMainMenu={index === 4}
//           isSixthMainMenu={index === 5}
//           isTenthMainMenu={node.title === "Utility"}
//         />
//       ))}
//     </aside>
//   );
// }




//these is correct for collapse and breadcrumbs

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FiFileText,
  FiShoppingCart,
  FiTool,
  FiGrid,
  FiUsers,
  FiSettings,
  FiBarChart2,
  FiBox,
  FiChevronRight,
  FiChevronLeft,
} from "react-icons/fi";
import "./Sidebar.css";

// ------------------- MenuItem Component -------------------
function MenuItem({
  node,
  level = 0,
  onNavigate,
  pathTitles = [],
  isSidebarCollapsed,
  isFirstMainMenu = false,
  isSecondMainMenu = false,
  isThirdMainMenu = false,
  isFourthMainMenu = false,
  isFifthMainMenu = false,
  isSixthMainMenu = false,
  isTenthMainMenu = false,
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = node.children?.length > 0;

// const navigate = useNavigate();


  const handleClick = () => {
    if (hasChildren) {
      setOpen(!open);
    } else if (node.route) {
      // Special route override
      if (node.route === "/sales/salesman-master") {
        onNavigate("/salesman", pathTitles);
      } else {
        onNavigate(node.route, pathTitles);
      }
    }
  };
  const getIcon = (title) => {
    switch (title) {
      case "Sales Information system": return <FiFileText />;
      case "Sales": return <FiShoppingCart />;
      case "Purchase": return <FiBox />;
      case "Job work": return <FiTool />;
      case "Store": return <FiGrid />;
      case "Accounts": return <FiUsers />;
      case "Faulty/Warranty Units": return <FiSettings />;
      case "Export (CXML/ASCII)": return <FiBarChart2 />;
      case "MIS": return <FiFileText />;
      case "Utility": return <FiTool />;
      default: return null;
    }
  };

  return (
    <div className={`menu-item level-${level}`}>
      <div className="menu-title" onClick={handleClick} title={isSidebarCollapsed ? node.title : ""}>
        {hasChildren && <FiChevronRight className={`chevron ${open ? "open" : ""}`} />}
        {level === 0 && <span className="menu-icon">{getIcon(node.title)}</span>}
        <span>{node.title}</span>
      </div>

      {hasChildren && open && (
        <div className="submenu">
          {node.children.map((child, index) => (
            <React.Fragment key={child.id}>
              <MenuItem
                node={child}
                level={level + 1}
                onNavigate={onNavigate}
                pathTitles={[...pathTitles, child.title]}
                isSidebarCollapsed={isSidebarCollapsed}
                isFirstMainMenu={false}
                isSecondMainMenu={false}
                isThirdMainMenu={false}
                isFourthMainMenu={false}
                isFifthMainMenu={false}
                isSixthMainMenu={false}
                isTenthMainMenu={isTenthMainMenu}
              />

              {/* Submenu separators */}
              {isFirstMainMenu && level === 0 && (
                <>
                  {index === 8 && <hr className="submenu-separator" />}
                  {index === 13 && <hr className="submenu-separator" />}
                </>
              )}
              {isSecondMainMenu && level === 0 && index === 16 && <hr className="submenu-separator" />}
              {isThirdMainMenu && level === 0 && index === 7 && <hr className="submenu-separator" />}
              {isFourthMainMenu && level === 0 && index === 2 && <hr className="submenu-separator" />}
              {isFifthMainMenu && level === 0 && index === 2 && <hr className="submenu-separator" />}
              {isSixthMainMenu && level === 0 && (
                <>
                  {index === 8 && <hr className="submenu-separator" />}
                  {index === 13 && <hr className="submenu-separator" />}
                  {index === 21 && <hr className="submenu-separator" />}
                </>
              )}
              {isTenthMainMenu && level === 0 && (
                <>
                  {index === 0 && <hr className="submenu-separator" />}
                  {index === 6 && <hr className="submenu-separator" />}
                </>
              )}
              {isTenthMainMenu && level === 1 && [5, 7, 9].includes(index) && <hr className="submenu-separator" />}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

// ------------------- Helper Functions -------------------
function buildMenuTree(menu) {
  const map = {};
  const roots = [];

  menu.forEach((item) => (map[item.id] = { ...item, children: [] }));
  menu.forEach((item) => {
    if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
    else roots.push(map[item.id]);
  });

  return roots;
}


// ------------------- Sidebar Component -------------------
export default function Sidebar({ onNavigate }) {
  const [menu, setMenu] = useState([]);
 
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/menu")
      .then((resp) => setMenu(buildMenuTree(resp.data)))
      .catch((err) => console.error("Menu load failed", err));
  }, []);

//   

const handleNavigate = (route, breadcrumbs = []) => {
  onNavigate(route, {
    breadcrumbs,
  });
};


  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <h2 className="logo">Samartha ERP</h2>}
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </button>
      </div>

      <div className="menu-wrapper">
        {menu.map((node, index) => (
          <MenuItem
            key={node.id}
            node={node}
            onNavigate={handleNavigate}
            pathTitles={[node.title]}
            isSidebarCollapsed={collapsed}
            isFirstMainMenu={index === 0}
            isSecondMainMenu={index === 1}
            isThirdMainMenu={index === 2}
            isFourthMainMenu={index === 3}
            isFifthMainMenu={index === 4}
            isSixthMainMenu={index === 5}
            isTenthMainMenu={node.title === "Utility"}
          />
        ))}
      </div>
    </aside>
  );
}

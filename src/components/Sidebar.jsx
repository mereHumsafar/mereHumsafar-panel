import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import humsafarLogo from "../assets/mereHumsafarLogo.png";
function CustomSidebar({ isDarkMode }) {
  const location = useLocation();
  const navigate = useNavigate()
  const [activeMenu, setActiveMenu] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [closingMenu, setClosingMenu] = useState(null);

  const toggleMenu = (menu) => {
    if (activeMenu === menu) {
      setClosingMenu(menu);
      setTimeout(() => {
        setActiveMenu(null);
        setClosingMenu(null);
      }, 200);
    } else {
      setActiveMenu(menu);
    }
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  // const generalMenus = [
  //   { name: "products", icon: "pi pi-box" },
  //   { name: "categories", icon: "pi pi-tags" },
  //   { name: "brands", icon: "pi pi-bookmark" },
  //   { name: "orders", icon: "pi pi-shopping-cart" },
  //   { name: "clients", icon: "pi pi-users" },
  // ];
  
  const generalMenus = [
    { name: "users",path:"users" ,icon: "pi pi-users" }



  ];
  const masterMenus = [
    { name: "casteType", path: "caste-type", icon: "pi pi-sitemap" },       // caste hierarchy
    { name: "EducationType", path: "education-type", icon: "pi pi-graduation-cap" }, // education
    { name: "EmployeIn", path: "employed-in", icon: "pi pi-briefcase" },    // employment
    { name: "MaritalStatus", path: "marital-status", icon: "pi pi-heart" }, // marriage
    { name: "MotherTongue", path: "mother-tongue", icon: "pi pi-comment" }, // language
    { name: "OccupationType", path: "occupation-type", icon: "pi pi-cog" }, // occupation
    { name: "ProfileFor", path: "profile-for", icon: "pi pi-id-card" }      // profile
  ];
  
  const websiteMenus = [
    { name: "banner", path: "banner", icon: "pi pi-image" },
   {name: "theme/colors", path: "theme/colors", icon: "pi pi-palette" },
   {name: "SuccessStory", path:"success-story", icon: "pi pi-check" }
  //  {name : "appSetting", path: "appSetting", icon: "pi pi-cog"},
    // { name: "service", icon: "pi pi-box" },
    // { name: "about", icon: "pi pi-info-circle" },
    // { name: "career", icon: "pi pi-briefcase" },
  ];

   const isActive = location.pathname.includes("appSetting");
            

  return (
    <>
      <button
        onClick={() => setIsSidebarOpen(true)}
        className={`fixed top-3 left-4 z-50 text-gray-700 text-3xl rounded-full lg:hidden ${
          isSidebarOpen ? "hidden" : ""
        }`}
        style={{ transition: "all 0.3s ease" }}
      >
        <i className="pi pi-align-left text-secondary"></i>
      </button>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          style={{ transition: "opacity 0.3s ease" }}
        />
      )}
      <div
        className={`fixed top-0 left-0 h-full overflow-y-auto pl-2 z-50 w-64 
          bg-white dark:bg-gray-800 dark:text-gray-100 shadow-xl
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 lg:w-64`}
        style={{
          transition: "transform 0.3s ease, background-color 0.3s ease",
          scrollbarWidth: "thin",
          scrollbarColor: "#3B82F6 #F3F4F6"
        }}
      >
        <div
          className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700"
          style={{ transition: "border-color 0.3s ease" }}
        >
          <div className="w-full flex justify-center items-center">
            <img src={humsafarLogo} alt="Logo" className="w-24 h-auto" />
            {/* Mere Humsafar */}
          </div>
          {/* <h6 className="text-center w-full font-bold text-md animate-bounce text-secondary">Rent Ro</h6> */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white text-xl lg:hidden"
            style={{ transition: "color 0.2s ease" }}
          >
            <i className="pi pi-times"></i>
          </button>
        </div>

        <div
          className="p-4 overflow-y-auto h-[calc(100vh-80px)]"
          style={{ scrollBehavior: "smooth" }}
        >
          <div className="mb-8">
            <Link
              to="/"
              onClick={handleLinkClick}
              className={`flex items-center gap-3 p-3 rounded-lg ${location.pathname === "/"
                  ? "bg-secondary text-white dark:bg-gray-700"
                  : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              style={{ transition: "all 0.2s ease" }}
            >
              <i className="pi pi-home text-lg"></i>
              <span className="text-lg font-medium">Dashboard</span>
            </Link>
          </div>

          <div className="mb-8">
            <div className="px-3 mb-4">
              <h6 className="text-secondary dark:text-secondary font-semibold text-sm uppercase tracking-wider">
                General
              </h6>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                Dashboard Options
              </p>
            </div>

            <ul className="space-y-1">
              {generalMenus.map((menu) => {
                const isActive = location.pathname.includes(menu.name);
                return (
                  <li key={menu.name}>
                    <button
                      onClick={() => toggleMenu(menu.name)}
                      className={`flex items-center justify-between w-full p-3 rounded-lg ${activeMenu === menu.name || isActive
                          ? "bg-secondary text-white dark:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        }`}
                      style={{ transition: "all 0.2s ease" }}
                    >
                      <div className="flex items-center gap-3">
                        <i className={`${menu.icon} text-lg`}></i>
                        <span className="font-medium">
                          {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                        </span>
                      </div>
                      <i
                        className={`pi ${activeMenu === menu.name ? "pi-chevron-down" : "pi-chevron-right"
                          }`}
                        style={{
                          transition: "transform 0.2s ease",
                          transform: activeMenu === menu.name ? "rotate(0deg)" : "rotate(0deg)"
                        }}
                      ></i>
                    </button>

                    <div className={`submenu-container overflow-hidden transition-all duration-200 ease-in-out ${activeMenu === menu.name ? "max-h-96" : "max-h-0"
                      }`}>
                      <ul
                        className={`pl-5 mt-1 space-y-1 ${closingMenu === menu.name ? "submenu-closing" : ""
                          }`}
                      >
                        <li>
                          <Link
                            to={`/${menu.path}`}
                            onClick={handleLinkClick}
                            className={`block p-2 text-sm rounded ${location.pathname === `/${menu.path}`
                                ? "text-secondary font-medium dark:text-secondary"
                                : "text-gray-600 text-sm hover:text-secondary dark:text-gray-400 dark:hover:text-secondary"
                              }`}
                            style={{ transition: "color 0.2s ease" }}
                          >
                            All {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                          </Link>
                        </li>
                        {/* <li>
                          <Link
                            to={`${menu.path}${menu.path === "orders" ? "quotation" : "add"}`}
                            onClick={handleLinkClick}
                            className={`block p-2 text-sm rounded ${location.pathname === `/${menu.path}/add` ||
                                location.pathname === `/${menu.path}/quotation`
                                ? "text-secondary  dark:text-blue-400"
                                : "text-gray-600 hover:text-secondary dark:text-gray-400 dark:hover:text-secondary"
                              }`}
                            style={{ transition: "color 0.2s ease" }}
                          >
                            {menu.name === "orders"
                              ? "Quotation List"
                              : `Add New ${menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}`}
                          </Link>
                        </li> */}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mb-8">
            <div className="px-3 mb-4">
              <h6 className="text-secondary dark:text-secondary font-semibold text-sm uppercase tracking-wider">
                Master 
              </h6>
             
            </div>

            <ul className="space-y-1">
              {masterMenus.map((menu) => {
                const isActive = location.pathname.includes(menu.name);
                return (
                  <li key={menu.name}>
                    <button
                      onClick={() => toggleMenu(menu.name)}
                      className={`flex items-center justify-between w-full p-3 rounded-lg ${activeMenu === menu.name || isActive
                          ? "bg-secondary text-white dark:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        }`}
                      style={{ transition: "all 0.2s ease" }}
                    >
                      <div className="flex items-center gap-3">
                        <i className={`${menu.icon} text-lg`}></i>
                        <span className="font-medium">
                          {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                        </span>
                      </div>
                      <i
                        className={`pi ${activeMenu === menu.name ? "pi-chevron-down" : "pi-chevron-right"
                          }`}
                        style={{
                          transition: "transform 0.2s ease",
                          transform: activeMenu === menu.name ? "rotate(0deg)" : "rotate(0deg)"
                        }}
                      ></i>
                    </button>

                    <div className={`submenu-container overflow-hidden transition-all duration-200 ease-in-out ${activeMenu === menu.name ? "max-h-96" : "max-h-0"
                      }`}>
                      <ul
                        className={`pl-5 mt-1 space-y-1 ${closingMenu === menu.name ? "submenu-closing" : ""
                          }`}
                      >
                        <li>
                          <Link
                            to={`/${menu.path}`}
                            onClick={handleLinkClick}
                            className={`block p-2 text-sm rounded ${location.pathname === `/${menu.path}`
                                ? "text-secondary font-medium dark:text-secondary"
                                : "text-gray-600 text-sm hover:text-secondary dark:text-gray-400 dark:hover:text-secondary"
                              }`}
                            style={{ transition: "color 0.2s ease" }}
                          >
                            All {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                          </Link>
                        </li>
                        {/* <li>
                          <Link
                            to={`${menu.path}${menu.path === "orders" ? "quotation" : "add"}`}
                            onClick={handleLinkClick}
                            className={`block p-2 text-sm rounded ${location.pathname === `/${menu.path}/add` ||
                                location.pathname === `/${menu.path}/quotation`
                                ? "text-secondary  dark:text-blue-400"
                                : "text-gray-600 hover:text-secondary dark:text-gray-400 dark:hover:text-secondary"
                              }`}
                            style={{ transition: "color 0.2s ease" }}
                          >
                            {menu.name === "orders"
                              ? "Quotation List"
                              : `Add New ${menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}`}
                          </Link>
                        </li> */}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mb-8">
            <div className="px-3 mb-4">
              <h6 className="text-secondary dark:text-secondary font-semibold text-sm uppercase tracking-wider">
                Website
              </h6>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                Pages Options
              </p>
            </div>

            <ul className="space-y-1">
              {websiteMenus.map((menu) => {
                const isActive = location.pathname.includes(menu.path);
                return (
                  <li key={menu.name}>
                    <button
                      onClick={() => toggleMenu(menu.path)}
                      className={`flex items-center justify-between w-full p-3 rounded-lg ${activeMenu === menu.path || isActive
                          ? "bg-secondary text-white dark:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        }`}
                      style={{ transition: "all 0.2s ease" }}
                    >
                      <div className="flex items-center gap-3">
                        <i className={`${menu.icon} text-lg`}></i>
                        <span className="font-medium">
                          {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                        </span>
                      </div>
                      <i
                        className={`pi ${activeMenu === menu.path ? "pi-chevron-down" : "pi-chevron-right"
                          }`}
                        style={{
                          transition: "transform 0.2s ease",
                          transform: activeMenu === menu.path ? "rotate(0deg)" : "rotate(0deg)"
                        }}
                      ></i>
                    </button>

                    <div className={`submenu-container overflow-hidden transition-all duration-200 ease-in-out ${activeMenu === menu.path ? "max-h-96" : "max-h-0"
                      }`}>
                      <ul
                        className={`pl-12 mt-1 space-y-1 ${closingMenu === menu.path ? "submenu-closing" : ""
                          }`}
                      >
                        <li>
                          <Link
                            to={`/${menu.path}`}
                            onClick={handleLinkClick}
                            className={`block p-2 text-sm rounded ${location.pathname === `/${menu.path}`
                                ? "text-secondary font-medium dark:text-secondary"
                                : "text-gray-600 text-sm hover:text-secondary dark:text-gray-400 dark:hover:text-secondary"
                              }`}
                            style={{ transition: "color 0.2s ease" }}
                          >
                            All {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                          </Link>
                        </li>
                        {/* <li>
                          <Link
                            to={`/${menu.name}/add`}
                            onClick={handleLinkClick}
                            className={`block p-2 text-sm rounded ${location.pathname === `/${menu.name}/add`
                                ? "text-secondary  dark:text-secondary"
                                : "text-gray-600 text-sm hover:text-secondary dark:text-gray-400 dark:hover:text-secondary"
                              }`}
                            style={{ transition: "color 0.2s ease" }}
                          >
                            Add New {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                          </Link>
                        </li> */}
                      </ul>
                    </div>
                  </li>
                );
              })}
              <li>
              <button
                      onClick={() => {setActiveMenu("appSetting");navigate('/appSetting')}}
                      className={`flex items-center justify-between w-full p-3 rounded-lg ${activeMenu === "appSetting" || isActive
                          ? "bg-secondary text-white dark:bg-gray-700"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        }`}
                      style={{ transition: "all 0.2s ease" }}
                    >
                      <div className="flex items-center gap-3">
                        <i className={`pi pi-cog text-lg`}></i>
                        <span className="font-medium">
                          {/* {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)} */}
                          App Setting
                        </span>
                      </div>
                      {/* <i
                        className={`pi ${activeMenu === menu.name ? "pi-chevron-down" : "pi-chevron-right"
                          }`}
                        style={{
                          transition: "transform 0.2s ease",
                          transform: activeMenu === menu.name ? "rotate(0deg)" : "rotate(0deg)"
                        }}
                      ></i> */}
                    </button>


              </li>
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .submenu-container {
          transition: max-height 0.2s ease-in-out;
        }
        
        .submenu-container ul {
          animation: fadeIn 0.2s ease-out forwards;
        }
        
        .submenu-closing {
          animation: fadeOut 0.2s ease-out forwards;
        }
        
        @keyframes fadeOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(-10px);
          }
        }
        
        .pi-chevron-right {
          transition: transform 0.2s ease;
        }
        
        .pi-chevron-down {
          transition: transform 0.2s ease;
          transform: rotate(90deg);
        }
      `}</style>
    </>
  );
}

export default CustomSidebar;
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Category";
import AddCategory from "./components/form/AddCategory";
import Brands from "./pages/Brand";
import AddBrand from "./components/form/AddBrand";
import Orders from "./pages/Orders";
import Clients from "./pages/Clients";
import AddClient from "./components/form/AddClient";
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import BannerList from "./components/listing/BannerList";
import AddBanner from "./components/form/AddBanner";
import RentList from "./components/listing/RentList";
import AddRent from "./components/form/AddRent";
import SaleList from "./components/listing/SaleList";
import AddSale from "./components/form/AddSale";
import ServiceList from "./components/listing/ServiceList";
import AddService from "./components/form/AddService";
import AboutusListing from "./components/listing/AboutusListing";
import Login from "./pages/Login";
import AddAboutUs from "./components/form/AddAboutUs";
import RequestQuotationListing from "./components/listing/RequestQuotationListing";
import Career from "./pages/Career";
import AddCareer from "./components/form/AddCareer";
import useAuthStore from "./Context/AuthContext";
import { isValidElement, useEffect, useState } from "react";
import ProductForm from "./components/formComponet/ProductForm";
import OrderDetail from "./pages/OrderDetail";
import CasteTypeList from "./components/listing/CasteTypeList";
import EducationType from "./components/listing/EducationTypeListing";
import MaritalStatusType from "./components/listing/MaritalStatusTypeListing";
import MotherTongueListing from "./components/listing/MotherTongueListing";
import OccupationTypeListing from "./components/listing/OccupationTypeListing";
import ProfileForListing from "./components/listing/ProfileForListing";
import EmployedIn from "./components/listing/EmployedInListing";
import TotalUsersListing from "./components/listing/TotalUsersListing";
import AddCaste from "./components/form/AddCaste";
import AddEducationType from "./components/form/AddEducationType";
import AddEmployedIn from "./components/form/AddEmployedIn";
import AddMaritalStatus from "./components/form/AddMaritalStatus";
import AddMotherTongue from "./components/form/AddMotherTongue";
import AddOccupation from "./components/form/AddOccupation";
import AddProfileFor from "./components/form/AddProfileFor";
import AddUpdateUser from "./components/form/AddUpdateUser";
import ThemeColorListing from "./components/listing/ThemeColorListing";
import AddThemeColor from "./components/form/AddThemeColor";
import AppSetingList from "./components/listing/AppSetingList";
import axios from "axios";
import { baseUrl } from "./utils/baseUrl";
import SuccessStoryListing from "./components/listing/SuccessStoryListing";
import AddSuccessStory from "./components/form/AddSuccessStory";

function App() {
  const { accessToken, initializeAuth } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  const [appsettingData, setAppSettingData] = useState(null)


  const fetchAppSetting = async () => {
  
      const response = await axios.get(`${baseUrl}/api/master/app-setting`)

      if(response.status === 200){
          setAppSettingData(response?.data)
         
      }
      
  }

  useEffect(() => {
fetchAppSetting()
  }, [])

  useEffect(() => {
    const root = document.documentElement;
    const colors = appsettingData?.themeColor;

    // loop करके सारे variables set कर दो
    if(colors?.id){

    
    Object.entries(colors).forEach(([key, value]) => {
      if (key !== "id" && key !== "title" && value) {
        const cssVar = "--color-" + key.replace(/([A-Z])/g, "-$1").toLowerCase();
        root.style.setProperty(cssVar, value);

        console.log(cssVar, "cssvar")
      }
    });
  }
  }, [appsettingData]);
  useEffect(() => {
    initializeAuth();
    setIsLoading(false);
  }, [initializeAuth]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* {accessToken ? ( */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="products">
              <Route index element={<Products />} />
              <Route path="add" element={<ProductForm />} />
              <Route path="edit/:id" element={<ProductForm />} />
            </Route>
            <Route path="categories" element={<Categories />} />
            <Route path="categories/add" element={<AddCategory />} />
            {/* merehumsafar route */}
            <Route path="/users" element={<TotalUsersListing/>} />
            <Route path="/caste-type" element={<CasteTypeList/>} />
            <Route path="/caste-type/add" element={<AddCaste/>} />
            <Route path="/education-type" element={<EducationType/>} />
            <Route path="/education-type/add" element={<AddEducationType/>} />
            <Route  path="/marital-status" element={<MaritalStatusType/>}   />
            <Route path="/marital-status/add" element={<AddMaritalStatus/>} />
            <Route path="/mother-tongue" element={<MotherTongueListing/>} />
            <Route path="/mother-tongue/add" element={<AddMotherTongue/>} />
            <Route path="/occupation-type"  element={<OccupationTypeListing/>}  />
            <Route path="/occupation-type/add" element={<AddOccupation/>} />
            <Route path="/profile-for" element={<ProfileForListing/>} />
            <Route path="/profile-for/add" element={<AddProfileFor/>} />
            <Route  path="/employed-in" element={<EmployedIn/>}  />
            <Route path="/employed-in/add" element={<AddEmployedIn/>} />
<Route path="/success-story" element={<SuccessStoryListing/>} />
<Route path="/success-story/add"  element={<AddSuccessStory/>}/>
            <Route path="/add-user" element={<AddUpdateUser />} />
            {/* merehumsafae route */}

            <Route path="brands" element={<Brands />} />
            <Route path="brands/add" element={<AddBrand />} />
            <Route path="orders" element={<Orders />} />
            <Route path = "order/:id" element={<OrderDetail />} />
            <Route path="orders/quotation" element={<RequestQuotationListing />} />
            <Route path="clients" element={<Clients />} />
            <Route path="clients/add" element={<AddClient />} />
            <Route path="banner" element={<BannerList />} />
            <Route path="theme/colors" element={<ThemeColorListing />} />
            <Route path="theme/colors/add" element={<AddThemeColor />} />
<Route path="appSetting" element={<AppSetingList   />} />
            <Route path="banner/add" element={<AddBanner />} />
            <Route path="rent" element={<RentList />} />
            <Route path="rent/add" element={<AddRent />} />
            <Route path="sale" element={<SaleList />} />
            <Route path="sale/add" element={<AddSale />} />
            <Route path="service" element={<ServiceList />} />
            <Route path="service/add" element={<AddService />} />
            <Route path="about" element={<AboutusListing />} />
            <Route path="about/add" element={<AddAboutUs />} />
            <Route path="career" element={<Career />} />
            <Route path="career/add" element={<AddCareer />} />
            {/* Catch-all route for authenticated users */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        {/* ) : (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )} */}
        
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      
    </Router>
  );
}

export default App;
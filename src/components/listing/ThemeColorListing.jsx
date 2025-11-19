
import  { useEffect, useState } from "react";
import { Button } from "primereact/button";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useNavigate } from "react-router-dom";

import CustomButton from "../../systemdesign/CustomeButton";
import { Tooltip } from "primereact/tooltip";

import axios from "axios";
import { baseUrl } from "../../utils/baseUrl";

export default function ThemeColorListing() {
    const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
const [casteList , setCasteList] = useState([]);
const fetchCatsteList = async () => {
    try {
        const response = await axios.get(`${baseUrl}/api/master/theme-colors`);
        setCasteList(response.data);
        setLoading(false);
    } catch (error) {
        console.error("Error fetching caste list:", error);
        setLoading(false);

    }
}
useEffect(() => {
    setLoading(true);
    fetchCatsteList();
    setLoading(false);
}, [])

const handleDelete = async (id) => {
    setLoading(true);
    try {

        await axios.delete(`${baseUrl}/api/master/theme-colors/${id}`);
        fetchCatsteList(); // Refresh the list after deletion
        // Optionally, you can show a success message or toast here
        
    //   await removeClient(id);
    //   await getAllClients();
    } catch (error) {
      console.error("Error deleting client:", error);
    } finally {
      setLoading(false);
    }
  };


 const confirmDelete = (id) => {
    confirmDialog({
      message: "Are you sure you want to delete this client?",
      header: "Delete Confirmation",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger p-1 mx-4 bg-red-400 text-white",
      accept: () => handleDelete(id),
      rejectClassName: "p-1 bg-blue-400 text-white",
    });
  };

  const editCaste = (users) => {
    
    navigate("/theme/colors/add", { state: { users } });
  };

 
  return (
    <div className="p-4">
      <ConfirmDialog className="m-4" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-3">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Users List</h1>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <IconField className="w-full sm:w-60">
            <InputIcon className="pi pi-search" />
            <InputText
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Users..."
              className="w-full pl-8 p-2 border"
            />
          </IconField>

          <CustomButton
            title="Add Occupation"
            icon="pi pi-plus"
            onClick={() => navigate("/theme/colors/add")}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
          />
        </div>
      </div>

      <div className="hidden md:block min-h-screen">
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Primary Colors
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Secondary Colors
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Secondary Dark
                </th>
             
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {casteList?.length > 0 ? (
                casteList?.map((client) => (
                  <tr
                    key={client?.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="px-6 py-4">
                      {/* <img
                        className="h-10 w-10 rounded-full object-cover"
                        // src={"https://merehumsafar-backend.onrender.com/uploads/184fda66-8d42-4ab6-b93c-f1ddfefb43a4.jpeg"}
                        src={`https://merehumsafar-backend.onrender.com${client?.uploadedImage?.imagePath}`}
                        alt={client?.uploadedImage?.imageName}
                        
                      /> */}
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {client?.title}
                      </span>
                     </td>
                    {/* <td className="px-6 py-4">
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {client?.firstName}
                    

                      </span>
                    </td> */}
                    <td className="px-6 py-4">
  <div className="flex gap-2">
    <div  style={{ backgroundColor:`${client?.primary200}` }} className={` h-6 w-6 rounded`}></div>
    <div style={{ backgroundColor:`${client?.primary400}` }}  className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.primary600}` }}  className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.primary800}` }}  className=" h-6 w-6 rounded"></div>
    
  </div>
</td>
                  <td className="px-6 py-4">
  <div className="flex gap-2">
    <div style={{ backgroundColor:`${client?.secondary200}` }} className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.secondary400}` }} className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.secondary600}` }} className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.secondary800}` }} className=" h-6 w-6 rounded"></div>
  
  </div>
</td>
                  <td className="px-6 py-4">
  <div className="flex gap-2">
    <div style={{ backgroundColor:`${client?.secondaryDark200}` }} className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.secondaryDark400}` }} className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.secondaryDark600}` }} className=" h-6 w-6 rounded"></div>
    <div style={{ backgroundColor:`${client?.secondaryDark800}` }}  className=" h-6 w-6 rounded"></div>
    
  </div>
</td>
                 
                   
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Tooltip target=".edit-btn" content="Edit Client" position="top" />
                        <Button
                          icon="pi pi-pencil"
                          className="edit-btn p-button-rounded p-button-text p-button-sm text-blue-500"
                          onClick={() => editCaste(client)}
                        />
                        <Tooltip target=".delete-btn" content="Delete Client" position="top" />
                        <Button
                          icon="pi pi-trash"
                          className="delete-btn p-button-rounded p-button-text p-button-sm text-red-500"
                           onClick={() => confirmDelete(client?.id)}
                          loading={loading}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                    {search ? "No matching clients found" : "No clients available"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-3">
        {casteList?.length > 0 ? (
            casteList?.map((client) => (
            <div
              key={client?.id}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-3">
                {/* <img
                  className="h-10 w-10 rounded-full object-cover"
                  src={client?.image?.imageUrl || "/default-client.png"}
                  alt={client?.name}
                /> */}
                <div>
                  <h3 className="font-medium text-gray-800 dark:text-gray-100">{client?.name}</h3>
               
                </div>

              </div>
              <div className="grid grid-cols-2 gap-3">
         
                  <Button
                    icon="pi pi-pencil"
                    className="border p-1 w-full  p-button-text p-button-sm text-blue-500"
                    onClick={() => editCaste(client)}
                  />
                  <Button
                    icon="pi pi-trash"
                    className=" p-1 flex justify-center items-center w-full border  p-button-text p-button-sm text-red-500"
                    onClick={() => confirmDelete(client?.id)}
                    loading={loading}
                  />
                
              </div>
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-lg shadow">
            {search ? "No matching clients found" : "No clients available"}
          </div>
        )}
      </div>
    </div>
  );
}
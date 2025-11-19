
import  { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { useForm } from "react-hook-form";

import { FloatLabel } from "primereact/floatlabel";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { baseUrl } from "../../utils/baseUrl";


export default function AddEducationType() {
 const navigate = useNavigate();
 const location = useLocation();
  const [message, setMessage] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  
const casteData  = location.state?.edu || ""; // Get name from location state or default to empty string

console.log(location.state, "this is location state");
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm();

useEffect(() => {
    if(casteData.id) {    
setValue("name", casteData.name || ""); // Set default value for name field
setValue("department", casteData.department || ""); // Set default value for department field
    }
}, [casteData])



  const onSubmit = async (data) => {

    try{
      if(casteData?.id) {
        const response = await axios.put(`${baseUrl}/api/master/education/${casteData.id}`, data);
        if (response.status === 200) {
          setMessage("Caste updated successfully!");
          navigate("/education-type"); // Redirect to the caste list page after successful submission
          
          reset(); // Reset the form after successful submission
          setIsEditMode(false); // Reset edit mode
        } else {
          setMessage("Failed to update caste. Please try again.");
        }

      }else {
        const response = await axios.post(`${baseUrl}/api/master/education`, data);
        if (response.status === 200 || response.status === 201) {
          setMessage("Caste added successfully!");
          navigate("/education-type"); // Redirect to the caste list page after successful submission
          reset(); // Reset the form after successful submission
          setIsEditMode(false); // Reset edit mode
        } else {
          setMessage("Failed to add caste. Please try again.");
        }
      }
  

    }catch (error) {
      console.error("Error submitting form:", error);
      setMessage("An error occurred while submitting the form.");
    }
  
  };






  const nameValue = watch("name", "")  ; // Default to empty string if not set
    const departmentValue = watch("department", "") ; // Default to empty string if not set

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50 p-4 dark:bg-gray-900 dark:text-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl bg-white rounded-xl overflow-hidden border border-gray-300 transition-all hover:shadow-md dark:bg-gray-900 dark:text-gray-100"
      >
        <div className="dark:bg-gray-900 dark:text-gray-100 bg-indigo-50 p-6 border-b border-gray-100">
          <h2 className="text-2xl font-light text-gray-800 dark:text-gray-100">
            {isEditMode ? "Edit Client" : "Add New Education Type"}
          </h2>
        </div>

        <div className="p-6 space-y-6">
          <FloatLabel>
            <InputText
              id="name"
              value={nameValue}
              className="w-full px-3 peer py-2 border-b border-gray-300"
              {...register("name", {
                required: "Client name is required",
                minLength: {
                  value: 2,
                  message: "Minimum 2 characters required",
                },
              })}
            />
            <label htmlFor="name" className="peer-focus:text-secondary/50">
              Full Name
            </label>
          </FloatLabel>
          {errors.name && (
            <p className="text-xs text-red-500">{errors.name.message}</p>
          )}

          <FloatLabel>
            <InputText
              id="department"
              value={departmentValue}
              className="w-full px-3 peer py-2 border-b border-gray-300"
              {...register("department", {
                required: "department name is required",
                minLength: {
                  value: 2,
                  message: "Minimum 2 characters required",
                },
              })}
            />
            <label htmlFor="department" className="peer-focus:text-secondary/50">
              Department
            </label>
          </FloatLabel>
          {errors.department && (
            <p className="text-xs text-red-500">{errors.department.message}</p>
          )}

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Client Photo
            </label>

            {displayImage ? (
              <div className="relative group">
                <img
                  src={displayImage}
                  alt={nameValue || "Client image"}
                  className="w-32 h-32 object-cover rounded-md border"

                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove image"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition dark:bg-gray-800 dark:border-gray-700">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg
                    className="w-8 h-8 mb-3 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    ></path>
                  </svg>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Click to upload or drag and drop
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}

            {previewUrl && !uploadedUrl && (
              <button
                type="button"
                onClick={handleImageUpload}
                disabled={uploading}
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-400"
              >
                {uploading ? "Uploading..." : "Upload Image"}
              </button>
            )}
          </div> */}

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              // className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              className="w-full bg-secondary/80  text-white py-2 rounded hover:bg-secondarydark"
            >
              {isEditMode ? "Update Client" : "Add Client"}
            </button>
            {message && (
              <p className={`mt-2 text-sm ${message.includes("success") ? "text-secondary/60" : "text-red-500"
                }`}>
                {message}
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
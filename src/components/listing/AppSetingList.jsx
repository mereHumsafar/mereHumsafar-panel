
// import { useEffect, useState } from "react";

// import { useForm } from "react-hook-form";

// import { Card } from 'primereact/card';


// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";



// export default function AddThemeColor({appsettingData=null}) {
//     const navigate = useNavigate();
//     const location = useLocation();
// const [message, setMessage]   = useState("")


//     const casteData = location.state?.users || ""; // Get name from location state or default to empty string

//     console.log(location.state, "this is location state");
//     const {

//         handleSubmit,
//         formState: { errors },



//     } = useForm();


//     const onSubmit = async (data) => {


//         try {
//             if (casteData?.id) {

//                 const response = await axios.post(`${baseUrl}/api/master/app-setting`, data);

//                 if (response.status === 200) {
//                     setMessage("Theme Colors For updated successfully!");

//                     // reset(); // Reset the form after successful submission

//                 } else {
//                     setMessage("Failed to update Theme Color. Please try again.");
//                 }

//             } 


//         } catch (error) {
//             console.error("Error submitting form:", error);
//             setMessage("An error occurred while submitting the form.");
//         }

//     };


//     return (
//         <Card title="App Setting" subTitle="This information will be displayed publicly so be careful what you share.">
//         <div className="items-center container mx-auto p-4 justify-center bg-secondaryDark  dark:bg-gray-900 dark:text-gray-100">


//             <form onSubmit={handleSubmit(onSubmit)}>

//   <div className="space-y-12">
//     <div className="border-b border-gray-900/10 pb-12">
//       {/* <h2 className="text-base/7 font-semibold text-gray-900">App Setting</h2> */}
//     {/* \  <p className="mt-1 text-sm/6 text-gray-600"></p> */}

//       <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
//         <div className="sm:col-span-4">
//           <label htmlFor="username" className="block text-sm/6 font-medium text-gray-900">App Name</label>
//           <div className="mt-2">
//             <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
//               {/* <div className="shrink-0 text-base text-gray-500 select-none sm:text-sm/6">workcation.com/</div> */}
//               <input id="appName" type="text" name="appName" placeholder="Mere Humsafar" className="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6" />
//             </div>
//           </div>
//         </div>

//         <div className="col-span-full">
//           <label htmlFor="about" className="block text-sm/6 font-medium text-gray-900">About</label>
//           <div className="mt-2">
//             <textarea id="about" name="about" rows="3" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"></textarea>
//           </div>
//           <p className="mt-3 text-sm/6 text-gray-600">Write a few sentences about your App.</p>
//         </div>


//         <div className="col-span-full">
//           <label htmlFor="cover-photo" className="block text-sm/6 font-medium text-gray-900">App Logo</label>
//           <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
//             <div className="text-center">
//               <svg viewBox="0 0 24 24" fill="currentColor" data-slot="icon" aria-hidden="true" className="mx-auto size-12 text-gray-300">
//                 <path d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z" clip-rule="evenodd" fill-rule="evenodd" />
//               </svg>
//               <div className="mt-4 flex text-sm/6 text-gray-600">
//                 <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-600 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-600 hover:text-indigo-500">
//                   <span>Upload a Logo</span>
//                   <input id="file-upload" type="file" name="file-upload" className="sr-only" />
//                 </label>
//                 <p className="pl-1">or drag and drop</p>
//               </div>
//               <p className="text-xs/5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     <div className="border-b border-gray-900/10 pb-12">
//       <h2 className="text-base/7 font-semibold text-gray-900">Website Information</h2>
//       {/* <p className="mt-1 text-sm/6 text-gray-600">Use a permanent address where you can receive mail.</p> */}

//       <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
//         <div className="sm:col-span-3">
//           <label htmlFor="instagram" className="block text-sm/6 font-medium text-gray-900">Instagram</label>
//           <div className="mt-2">
//             <input id="instagram" type="text" name="instagram" autoComplete="instagram-url" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div>

//         <div className="sm:col-span-3">
//           <label htmlFor="twitterx" className="block text-sm/6 font-medium text-gray-900">Twitter X</label>
//           <div className="mt-2">
//             <input id="twitterx" type="text" name="twitterX" autoComplete="twitter-url" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div>
//         <div className="sm:col-span-3">
//           <label htmlFor="contactNumber" className="block text-sm/6 font-medium text-gray-900">Contact Number</label>
//           <div className="mt-2">
//             <input id="contactNumber" type="text" name="contactNumber" autoComplete="contact-number" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div>

//         <div className="sm:col-span-3">
//           <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">Email address</label>
//           <div className="mt-2">
//             <input id="email" type="email" name="email" autoComplete="email" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div>

//         <div className="sm:col-span-3">
//           <label htmlFor="themeColor" className="block text-sm/6 font-medium text-gray-900">Theme Color</label>
//           <div className="mt-2">
//             <select id="themeColor" name="themeColor" autoComplete="theme-color-id" className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6">
//               <option>Theme colors 1</option>
//               <option>Theme colors 2</option>
//               <option>Theme colors 3</option>
//             </select>
//             <svg viewBox="0 0 16 16" fill="currentColor" data-slot="icon" aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4">
//               <path d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
//             </svg>
//           </div>
//         </div>
//         <div className="sm:col-span-3">
//           <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">Selected Theme Colors</label>
//           <div className="mt-2">
//           <div className="flex gap-2">
//     [<div  style={{ backgroundColor:`${appsettingData?.themeColor?.primary200}` }} className={` h-6 w-6 rounded`}></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.primary400}` }}  className=" h-6 w-6 rounded"></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.primary600}` }}  className=" h-6 w-6 rounded"></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.primary800}` }}  className=" h-6 w-6 rounded"></div>]
//     [<div  style={{ backgroundColor:`${appsettingData?.themeColor?.secondary200}` }} className={` h-6 w-6 rounded`}></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.secondary400}` }}  className=" h-6 w-6 rounded"></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.secondary600}` }}  className=" h-6 w-6 rounded"></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.secondary800}` }}  className=" h-6 w-6 rounded"></div>]
//    [ <div  style={{ backgroundColor:`${appsettingData?.themeColor?.secondaryDark200}` }} className={` h-6 w-6 rounded`}></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.secondaryDark400}` }}  className=" h-6 w-6 rounded"></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.secondaryDark600}` }}  className=" h-6 w-6 rounded"></div>
//     <div style={{ backgroundColor:`${appsettingData?.themeColor?.secondaryDark800}` }}  className=" h-6 w-6 rounded"></div>]

//   </div>
//           </div>
//         </div>
// {/* 
//         <div className="col-span-full">
//           <label htmlFor="street-address" className="block text-sm/6 font-medium text-gray-900">Street address</label>
//           <div className="mt-2">
//             <input id="street-address" type="text" name="street-address" autoComplete="street-address" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div>

//         <div className="sm:col-span-2 sm:col-start-1">
//           <label htmlFor="city" className="block text-sm/6 font-medium text-gray-900">City</label>
//           <div className="mt-2">
//             <input id="city" type="text" name="city" autoComplete="address-level2" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div> */}
// {/* 
//         <div className="sm:col-span-2">
//           <label htmlFor="region" className="block text-sm/6 font-medium text-gray-900">State / Province</label>
//           <div className="mt-2">
//             <input id="region" type="text" name="region" autoComplete="address-level1" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div>

//         <div className="sm:col-span-2">
//           <label htmlFor="postal-code" className="block text-sm/6 font-medium text-gray-900">ZIP / Postal code</label>
//           <div className="mt-2">
//             <input id="postal-code" type="text" name="postal-code" autoComplete="postal-code" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
//           </div>
//         </div> */}
//       </div>
//     </div>


//   </div>

//   <div className="mt-6 flex items-center justify-end gap-x-6">
//     <button type="button" className="text-sm/6 font-semibold text-gray-900">Cancel</button>
//     <button type="submit" className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Save</button>
//   </div>
// </form>
//         </div>
//         </Card>
//     );
// }


import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Card } from 'primereact/card';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../../utils/baseUrl";


export default function AppSetingList({response=()=>{}}) {
  
const navigation = useNavigate()
    const [settingData, setSettingData] = useState(null)
    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false)

    const [themeObj, setThemeObj] = useState(null)
const [themeData, setThemeData] = useState([])




    const fetchThemeColors = async() =>{
        const response = await axios.get(`${baseUrl}/api/master/theme-colors`)
        if(response.status === 200) {
            
            setThemeData(response.data);
        }
    }

    
  const fetchAppSetting = async () => {
    const response = await axios.get(`${baseUrl}/api/master/app-setting`)

    if(response.status === 200){
        setSettingData(response?.data)
        setPreview(`${baseUrl}${response?.data?.appLogo}`)
    }
}


useEffect(() => {
    fetchThemeColors()
    fetchAppSetting()
  
}, [])




    const {
        handleSubmit,
        control,
        formState: { errors },
        watch,
        setValue,
        reset
    } = useForm({
        defaultValues: {
            appName:  "",
            about: "",
            instagram:  "",
            twitterX: "",
            appLogo: "",
            contactNumber:  "",
            email: "",
            themeColorId: null  // selected themeColorId
        }
    });



    useEffect(() => {
        if(watch("themeColorId")){
            const obj = themeData?.filter((d => d.id == watch("themeColorId") ))
            setThemeObj(obj[0])
        } else {
            setThemeObj(settingData?.themeColor)
        }


    }, [settingData, watch("themeColorId") ])
    useEffect(() => {
        if(settingData?.id){
            setValue("appName", settingData.appName)
            setValue("about", settingData?.about)
            setValue("contactNumber", settingData?.contactNumber)
            setValue("email",  settingData?.email)
            setValue("themeColorId", settingData?.themeColor?.id)
            setValue("instagram", settingData?.instagram)
            setValue("twitterX", settingData?.twitterX)
        }

    }, [settingData])
    const onSubmit = async (data) => {
setLoading(true)
  
        const submitData= {
            ...data,
            themeColor: themeObj,
            appLogo : settingData?.appLogo,

        }
        try {
            if (settingData?.id) {
                const response = await axios.post(
                    `${baseUrl}/api/master/app-setting`,
                    submitData
                );

                if (response.status === 200) {
                  
                    setLoading(false)
                    window.location.reload();
                    setMessage("Theme Colors updated successfully!");
             
                } else {
                    setLoading(false)
                    setMessage("Failed to update Theme Color. Please try again.");
                }
            }
        } catch (error) {
            setLoading(false)
            console.error("Error submitting form:", error);
            setMessage("An error occurred while submitting the form.");
        }
    };

    return (
        <Card
            title="App Setting"
            subTitle="This information will be displayed publicly so be careful what you share."
        >
            <div className="items-center container mx-auto p-4 justify-center bg-secondaryDark dark:bg-gray-900 dark:text-gray-100">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-12">
                        <div className="border-b border-gray-900/10 pb-12">
                            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

                                {/* App Name */}
                                <div className="sm:col-span-4">
                                    <label htmlFor="appName" className="block text-sm font-medium text-gray-900">
                                        App Name
                                    </label>
                                    <Controller
                                        name="appName"
                                        control={control}
                                        rules={{ required: "App Name is required" }}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="text"
                                                placeholder="Mere Humsafar"
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            />
                                        )}
                                    />
                                    {errors.appName && (
                                        <p className="text-red-500 text-sm">{errors.appName.message}</p>
                                    )}
                                </div>

                                {/* About */}
                                <div className="col-span-full">
                                    <label htmlFor="about" className="block text-sm font-medium text-gray-900">
                                        About
                                    </label>
                                    <Controller
                                        name="about"
                                        control={control}
                                        render={({ field }) => (
                                            <textarea
                                                {...field}
                                                rows="3"
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            />
                                        )}
                                    />
                                </div>

                                <div className="col-span-full">
                                    <label
                                        htmlFor="appLogo"
                                        className="block text-sm font-medium text-gray-900"
                                    >
                                        App Logo
                                    </label>

                                    <Controller
                                        name="appLogo"
                                        control={control}
                                        render={({ field: { onChange} }) => (
                                            <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                                                <div className="text-center">
                                                    {/* Show preview if uploaded */}
                                                    {preview ? (
                                                        <img
                                                            src={preview}
                                                            alt="App Logo Preview"
                                                            className="mx-auto h-20 w-20 object-cover rounded-full"
                                                        />
                                                    ) : (
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="currentColor"
                                                            aria-hidden="true"
                                                            className="mx-auto size-12 text-gray-300"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                clipRule="evenodd"
                                                                d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 
                      16.06V18c0 .414.336.75.75.75h16.5A.75.75 
                      0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 
                      0 0 0-2.12 0l-.88.879.97.97a.75.75 
                      0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 
                      0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 
                      1.125 0 1 1 2.25 0 1.125 1.125 
                      0 0 1-2.25 0Z"
                                                            />
                                                        </svg>
                                                    )}

                                                    <div className="mt-4 flex text-sm text-gray-600">
                                                        <label
                                                            htmlFor="file-upload"
                                                            className="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-600 hover:text-indigo-500"
                                                        >
                                                            <span>Upload a Logo</span>
                                                            <input
                                                                id="file-upload"
                                                                type="file"
                                                                accept="image/*"
                                                                className="sr-only"
                                                                onChange={(e) => {
                                                                    const file = e.target.files[0];
                                                                    if (file) {
                                                                        URL.revokeObjectURL(preview)

                                                                        const objUrl = URL.createObjectURL(file)

                                                                        console.log(objUrl)
                                                                        setPreview(URL.createObjectURL(file)); // preview
                                                                        onChange(file); // update form value
                                                                    }
                                                                }}
                                                             //   {...rest}
                                                            />
                                                        </label>
                                                        <p className="pl-1">or drag and drop</p>
                                                    </div>
                                                    <p className="text-xs text-gray-600">
                                                        PNG, JPG, GIF up to 10MB
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    />
                                </div>

 {/* Email */}
 <div className="sm:col-span-3">
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-900">
                                        Email
                                    </label>
                                    <Controller
                                        name="email"
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="email"
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            />
                                        )}
                                    />
                                </div>

                                     {/* Contact Number */}
                                     <div className="sm:col-span-3">
                                    <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-900">
                                        Contact Number
                                    </label>
                                    <Controller
                                        name="contactNumber"
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="text"
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            />
                                        )}
                                    />
                                </div>


                                {/* Instagram */}
                                <div className="sm:col-span-3">
                                    <label htmlFor="instagram" className="block text-sm font-medium text-gray-900">
                                        Instagram
                                    </label>
                                    <Controller
                                        name="instagram"
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="text"
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            />
                                        )}
                                    />
                                </div>

                                {/* Twitter */}
                                <div className="sm:col-span-3">
                                    <label htmlFor="twitterX" className="block text-sm font-medium text-gray-900">
                                        Twitter X
                                    </label>
                                    <Controller
                                        name="twitterX"
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                {...field}
                                                type="text"
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            />
                                        )}
                                    />
                                </div>

                           
                               

                                {/* Theme Color (Dropdown) */}
                                {
                                    themeData.length > 0 &&  <div className="sm:col-span-3">
                                    <label htmlFor="themeColorId" className="block text-sm font-medium text-gray-900">
                                        Theme Color
                                    </label>
                                    <Controller
                                        name="themeColorId"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                {...field}
                                                className="block w-full rounded-md bg-white p-2 text-base text-gray-900 outline outline-1 outline-gray-300 focus:outline-indigo-600"
                                            >
                                            {themeData?.map((d, i) => {
                                                return <option key={i+1} value={d.id}>{d.title}</option>
                                            })}
                                              
                                            </select>
                                        )}
                                    />
                                </div>

                                } 
                               
                                {/* Selected Colors Preview */}
                                <div className="sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-900">
                                        Selected Theme Colors
                                    </label>
                                    <div className="flex gap-2 mt-2">
                                        [<div style={{ backgroundColor: `${themeObj?.primary200}` }} className={` h-6 w-6 rounded`}></div>
                                        <div style={{ backgroundColor: `${themeObj?.primary400}` }} className=" h-6 w-6 rounded"></div>
                                        <div style={{ backgroundColor: `${themeObj?.primary600}` }} className=" h-6 w-6 rounded"></div>
                                        <div style={{ backgroundColor: `${themeObj?.primary800}` }} className=" h-6 w-6 rounded"></div>]
                                        [<div style={{ backgroundColor: `${themeObj?.secondary200}` }} className={` h-6 w-6 rounded`}></div>
                                        <div style={{ backgroundColor: `${themeObj?.secondary400}` }} className=" h-6 w-6 rounded"></div>
                                        <div style={{ backgroundColor: `${themeObj?.secondary600}` }} className=" h-6 w-6 rounded"></div>
                                        <div style={{ backgroundColor: `${themeObj?.secondary800}` }} className=" h-6 w-6 rounded"></div>]
                                        [ <div style={{ backgroundColor: `${themeObj?.secondaryDark200}` }} className={` h-6 w-6 rounded`}></div>
                                        <div style={{ backgroundColor: `${themeObj?.secondaryDark400}` }} className=" h-6 w-6 rounded"></div>
                                        <div style={{ backgroundColor: `${themeObj?.secondaryDark600}` }} className=" h-6 w-6 rounded"></div>
                                        <div style={{ backgroundColor: `${themeObj?.secondaryDark800}` }} className=" h-6 w-6 rounded"></div>]
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="mt-6 flex items-center justify-end gap-x-6">
                        <button type="button" className="text-sm font-semibold text-gray-900">Cancel</button>
                        <button
                            type="submit"
                            className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-200"
                        >
                            Update App Setting
                        </button>
                    </div>
                </form>
            </div>
        </Card>
    );
}

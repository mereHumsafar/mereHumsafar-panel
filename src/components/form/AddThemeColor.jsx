
import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { useForm } from "react-hook-form";

import { FloatLabel } from "primereact/floatlabel";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { generateShades } from "../../utils/utils";
import { baseUrl } from "../../utils/baseUrl";


export default function AddThemeColor() {
    const navigate = useNavigate();
    const location = useLocation();
    const [message, setMessage] = useState("");
    const [isEditMode, setIsEditMode] = useState(false);


    const casteData = location.state?.users || ""; // Get name from location state or default to empty string

    console.log(location.state, "this is location state");
    const {
        register,
        handleSubmit,
        formState: { errors },

        watch,
        reset,
    } = useForm();

    useEffect(() => {
        setIsEditMode(!!casteData.id); // Set edit mode based on presence of id
    }, [casteData])



    const onSubmit = async (data) => {
        const primaryColorPalette = generateShades(data?.primaryColor)
        const secondaryDarkPalette = generateShades(data?.secondaryDarkColor)
        const secondaryColorPalette = generateShades(data?.secondaryColor)

        const submitData = {
            title: data?.title,
            primary200: primaryColorPalette?.COLOR200,
            primary400: primaryColorPalette?.COLOR400,
            primary600: primaryColorPalette?.COLOR600,
            primary800: primaryColorPalette?.COLOR800,
            secondary200: secondaryColorPalette?.COLOR200,
            secondary400: secondaryColorPalette?.COLOR400,
            secondary600: secondaryColorPalette?.COLOR600,
            secondary800: secondaryColorPalette?.COLOR800,
            secondaryDark200: secondaryDarkPalette?.COLOR200,
            secondaryDark400: secondaryDarkPalette?.COLOR400,
            secondaryDark600: secondaryDarkPalette?.COLOR600,
            secondaryDark800: secondaryDarkPalette?.COLOR800
        }

        try {
            if (casteData?.id) {
                // const response = await axios.put(`${baseUrl}/api/master/complete-profile?email=${casteData.email}`, data);
                const response = await axios.put(`${baseUrl}/api/master/theme-colors?email=${casteData.id}`, submitData);

                if (response.status === 200) {
                    setMessage("Theme Colors For updated successfully!");
                    navigate("/theme/colors"); // Redirect to the caste list page after successful submission
                    reset(); // Reset the form after successful submission
                    setIsEditMode(false); // Reset edit mode
                } else {
                    setMessage("Failed to update Theme Color. Please try again.");
                }

            } else {
                const response = await axios.post(`${baseUrl}/api/master/theme-colors`, submitData);
                if (response.status === 200) {
                    setMessage("Theme Colors For updated successfully!");
                    navigate("/theme/colors"); // Redirect to the caste list page after successful submission
                    reset(); // Reset the form after successful submission
                    setIsEditMode(false); // Reset edit mode
                } else {
                    setMessage("Failed to update Theme Color. Please try again.");
                }
            }


        } catch (error) {
            console.error("Error submitting form:", error);
            setMessage("An error occurred while submitting the form.");
        }

    };

    console.log("primary", generateShades(watch("primaryColor")))
    return (
        <div className="flex  items-center container mx-auto p-4 justify-center bg-gray-50  dark:bg-gray-900 dark:text-gray-100">


            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="   ">


                    <div className="border-b border-gray-900/10 pb-12">
                    <h2 className="text-base/7 font-semibold text-gray-900">Title</h2>

                    <div className="sm:col-span-6">
                                <FloatLabel className="">
                                    <InputText
                                        id="title"
                                        // type="color"
                                        placeholder=""
                                       // value={""}
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("title", {
                                            required: "title  is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    {/* <label htmlFor="title" className="peer-focus:text-secondary/50">
                                        Title
                                    </label> */}
                                </FloatLabel>
                                {errors.title && (
                                    <p className="text-xs text-secondary/50">{errors.title.message}</p>
                                )}

                            </div>
                        <h2 className=" mt-5 text-base/7 font-semibold text-gray-900">Primary Color</h2>

                        <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                            <div className="sm:col-span-6">
                                <FloatLabel className="">
                                    <InputText
                                        id="primaryColor"
                                        placeholder=""
                                        type="color"
                                      //  value={""}
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("primaryColor", {
                                            required: "Primary Color  is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    {/* <label htmlFor="primaryColor" className="peer-focus:text-secondary/50">
                                        Primary Color
                                    </label> */}
                                </FloatLabel>
                                {errors.primaryColor && (
                                    <p className="text-xs text-secondary/50">{errors.primaryColor.message}</p>
                                )}

                            </div>

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="primary400"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("primary400", {
                                            required: " Primary 400 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="primary400" className="peer-focus:text-blue-500">
                                        Primary 400
                                    </label>
                                </FloatLabel>
                                {errors.primary400 && (
                                    <p className="text-xs text-red-500">{errors.primary400.message}</p>
                                )}
                            </div> */}

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="primary600"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("primary600", {
                                            required: " Primary 600 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="primary600" className="peer-focus:text-blue-600">
                                        Primary 600
                                    </label>
                                </FloatLabel>
                                {errors.primary600 && (
                                    <p className="text-xs text-red-500">{errors.primary600.message}</p>
                                )}
                            </div> */}

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="primary800"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("primary800", {
                                            required: " Primary 600 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="primary800" className="peer-focus:text-blue-600">
                                        Primary 800
                                    </label>
                                </FloatLabel>
                                {errors.primary600 && (
                                    <p className="text-xs text-red-500">{errors.primary600.message}</p>
                                )}
                            </div> */}



                        </div>

                        {/* Secondary */}
                        <h2 className=" mt-5 text-base/7 font-semibold text-gray-900">Secondary Color</h2>
                        {/* <p className="mt-1 text-sm/6 text-gray-600">Use a Secondary Color where you can apply.</p> */}

                        <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                            <div className="sm:col-span-6">
                                <FloatLabel className="">
                                    <InputText
                                        id="secondaryColor"
                                        type="color"
                                        placeholder=""
                                       // value={""}
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondaryColor", {
                                            required: " Secondary Color is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    {/* <label htmlFor="secondaryColor" className="peer-focus:text-secondary/50">
                                        Secondary Color
                                    </label> */}
                                </FloatLabel>
                                {errors.secondaryColor && (
                                    <p className="text-xs text-secondary/50">{errors.secondaryColor.message}</p>
                                )}

                            </div>

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="secondary400"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondary400", {
                                            required: " Secondary 400 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="secondary400" className="peer-focus:text-blue-500">
                                        Secondary 400
                                    </label>
                                </FloatLabel>
                                {errors.secondary400 && (
                                    <p className="text-xs text-red-500">{errors.secondary400.message}</p>
                                )}
                            </div> */}

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="secondary600"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondary600", {
                                            required: " Secondary 600 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="secondary600" className="peer-focus:text-blue-600">
                                        Secondary 600
                                    </label>
                                </FloatLabel>
                                {errors.secondary600 && (
                                    <p className="text-xs text-red-500">{errors.secondary600.message}</p>
                                )}
                            </div> */}

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="secondary800"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondary800", {
                                            required: " Secondary 600 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="secondary800" className="peer-focus:text-blue-600">
                                        Secondary 800
                                    </label>
                                </FloatLabel>
                                {errors.secondary800 && (
                                    <p className="text-xs text-red-500">{errors.secondary800.message}</p>
                                )}
                            </div> */}



                        </div>


                        {/* Secondary Dark */}
                        <h2 className=" mt-5 text-base/7 font-semibold text-gray-900">Secondary Dark</h2>
                        {/* <p className="mt-1 text-sm/6 text-gray-600">Use a Secondary Dark Color where you can apply.</p> */}

                        <div className="mt- 5 grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                            <div className="sm:col-span-6">
                                <FloatLabel className="">
                                    <InputText
                                        id="secondaryDarkCOlor"
                                        type="color"
                                      //  value={""}
                                        placeholder=""
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondaryDarkColor", {
                                            required: " Secondary Dark Color is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    {/* <label htmlFor="secondaryDarkColor" className="peer-focus:text-secondary/50">
                                        Secondary Dark Color
                                    </label> */}
                                </FloatLabel>
                                {errors.secondaryDarkColor && (
                                    <p className="text-xs text-secondary/50">{errors.secondaryDarkCOlor.message}</p>
                                )}

                            </div>

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="secondaryDark400"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondaryDark400", {
                                            required: " Secondary Dark 400 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="secondaryDark400" className="peer-focus:text-blue-500">
                                        Secondary Dark 400
                                    </label>
                                </FloatLabel>
                                {errors.secondaryDark400 && (
                                    <p className="text-xs text-red-500">{errors.secondaryDark400.message}</p>
                                )}
                            </div> */}

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="secondaryDark600"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondaryDark600", {
                                            required: " Secondary Dark 600 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="secondaryDark600" className="peer-focus:text-blue-600">
                                        Secondary Dark 600
                                    </label>
                                </FloatLabel>
                                {errors.secondaryDark600 && (
                                    <p className="text-xs text-red-500">{errors.secondaryDark600.message}</p>
                                )}
                            </div> */}

                            {/* <div className="sm:col-span-3">
                                <FloatLabel>
                                    <InputText
                                        id="secondaryDark800"
                                        value={"red"}
                                        type="color"
                                        className="w-full  h-12 px-3 peer py-2 border-b border-gray-300"
                                        {...register("secondaryDark800", {
                                            required: " Secondary Dark 600 is required",
                                            minLength: {
                                                value: 2,
                                                message: "Minimum 2 characters required",
                                            },
                                        })}
                                    />
                                    <label htmlFor="secondaryDark800" className="peer-focus:text-blue-600">
                                        Secondary Dark 800
                                    </label>
                                </FloatLabel>
                                {errors.secondaryDark800 && (
                                    <p className="text-xs text-red-500">{errors.secondary800.message}</p>
                                )}
                            </div> */}



                        </div>
                    </div>


                </div>

                <div className="mt-6 flex items-center justify-end gap-x-6">
                    <button type="button" className="text-sm/6 font-semibold text-gray-900">Cancel</button>
                    <button type="submit" className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Save</button>
                </div>
            </form>

        </div>
    );
}
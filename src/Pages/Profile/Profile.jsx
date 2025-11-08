import React, { useState, useEffect } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, Bounce } from 'react-toastify';

export default function Profile() {
  const navigate = useNavigate();
  const [loads, setloads] = useState(false);
  const [apierror, setapierror] = useState("");

  // 🧠 تحميل البيانات القديمة
  // useEffect(() => {
  //   formik.setValues({
  //     name: localStorage.getItem("name") || "",
  //     email: localStorage.getItem("email") || "",
  //     phone: localStorage.getItem("phone") || "",
  //   });
  // }, []);

  const { handleSubmit, handleBlur, handleChange, touched, errors, values } = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Name is Required")
        .matches(
          /^[A-Z][a-zA-Z]{2,11}$/,
          "Name must start with a capital letter and be between 3 and 12 characters long"
        )
        .min(3, "Must be 3 characters or more")
        .max(12, "Must be 12 characters or less"),
      email: Yup.string()
        .required("Email is required")
        .matches(
          /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
          "Please enter a valid email address"
        ),
      phone: Yup.string()
        .required("Phone required")
        .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
    }),

    onSubmit: async (values) => {
      try {
        setapierror("");
        setloads(true);

        const oldEmail = localStorage.getItem("email");
        const oldName = localStorage.getItem("name");
        const oldPhone = localStorage.getItem("phone");

        // ⚙️ نبني الداتا اللي فعلاً اتغيرت
        const updatedData = {};
        if (values.name !== oldName) updatedData.name = values.name;
        if (values.phone !== oldPhone) updatedData.phone = values.phone;
        // if (values.email !== oldEmail) updatedData.email = values.email;
        values.email!==oldEmail && (updatedData.email = values.email);

        console.log("📦 Data Sent:", updatedData);

        const { data } = await axios.put(
          "https://ecommerce.routemisr.com/api/v1/users/updateMe",
          updatedData,
          {
            headers: { token: localStorage.getItem("token") },
          }
        );

        // ✅ نحدث الـ localStorage بالقيم الجديدة
        if (data.user.name) localStorage.setItem("name", data.user.name);
        if (data.user.email) localStorage.setItem("email", data.user.email);
       
        setloads(false);
        navigate("/home");
  window.location.reload();

        
      } catch (error) {
        setloads(false);
        setapierror(
          error.response?.data?.errors?.msg ||
            error.response?.data?.message ||
            "Something went wrong, please try again."
        );
      }
      
    },
  });

   

  return (
    <>
      <div className="my-10 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <form onSubmit={handleSubmit}>
          <div className="w-full xsm:w-2/3 mx-auto grid grid-cols-2 gap-4 p-4">
            <h1 className="text-3xl col-span-2 font-bold text-center mb-6">
              Update your Information
            </h1>

            <Input
              onBlur={handleBlur}
              isInvalid={touched.name && errors.name}
              errorMessage={errors.name}
              onChange={handleChange}
              value={values.name}
              name="name"
              className="col-span-2"
              variant="faded"
              label="Name"
              type="text"
            />

            <Input
              onBlur={handleBlur}
              isInvalid={touched.email && errors.email}
              errorMessage={errors.email}
              onChange={handleChange}
              value={values.email}
              name="email"
              className="col-span-2"
              variant="faded"
              label="Email"
              type="email"
            />

            <Input
              onBlur={handleBlur}
              isInvalid={touched.phone && errors.phone}
              errorMessage={errors.phone}
              onChange={handleChange}
              value={values.phone}
              name="phone"
              className="col-span-2"
              variant="faded"
              label="Phone"
              type="tel"
            />

            <Button
              isLoading={loads}
              type="submit"
              className="col-span-2"
              color="primary"
            >
              Update Profile
            </Button>
          </div>

          {apierror && (
            <p className="text-red-600 text-center mt-5">{apierror}</p>
          )}
        </form>
      </div>

      <p className="text-gray-600 text-center dark:text-gray-400 text-lg mb-4">
        Want to change your password?{" "}
        <span
          onClick={() => navigate("/password")}
          className="text-blue-500 hover:underline cursor-pointer"
        >
          Update Password
        </span>
      </p>
    </>
  );
}

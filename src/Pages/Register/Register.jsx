import React, { useState } from 'react';
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


export default function Register() {
  const navigate = useNavigate();
  const [loads, setloads] = useState(false);
  const [apierror, setapierror] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const { handleSubmit, handleBlur, handleChange, touched, errors, values } = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required('Name is Required')
        .matches(/^[A-Z][a-zA-Z]{2,11}$/, 'Name must start with a capital letter and be between 3 and 12 characters long')
        .min(3, 'Must be 3 characters or more')
        .max(12, 'Must be 12 characters or less'),
      email: Yup.string()
        .required("Email is required")
        .matches(/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email address (e.g., name@example.com)"),
      password: Yup.string()
        .required("pass is required")
        .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, "Minimum eight characters, at least one letter and one number"),
      rePassword: Yup.string()
        .required("RePassword is required")
        .oneOf([Yup.ref("password")], "notmatch to password"),
      phone: Yup.string()
        .required("phone required")
        .matches(/^01[0125][0-9]{8}$/, "Enter an egyptian phone number")
    }),
    onSubmit: async (values) => {
      try {
        setapierror("");
        setloads(true);
        const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values);
        setloads(false);
        console.log(data);
        navigate("/login");
      } catch (error) {
        setloads(false);
        setapierror(error.response?.data?.message || "Something went wrong, please try again.");
      }
    },
  });

  return (
    <>
      
      <div className="my-10  dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <form onSubmit={handleSubmit}>
          <div className='w-full xsm:w-2/3 mx-auto grid grid-cols-2 gap-4 p-4'>
 <h1 className="text-3xl col-span-2 font-bold text-center mb-6">Create an Account</h1>
            <Input
              onBlur={handleBlur}
              isInvalid={touched.name && errors.name}
              errorMessage={errors.name}
              onChange={handleChange}
              value={values.name}
              name='name'
              className='col-span-2'
              variant='faded'
              label="Name"
              type="text"
            />

            <Input
              onBlur={handleBlur}
              isInvalid={touched.email && errors.email}
              errorMessage={errors.email}
              onChange={handleChange}
              value={values.email}
              name='email'
              className='col-span-2'
              variant='faded'
              label="Email"
              type="email"
            />

            {/* 🔐 Password Field with Eye Icon */}
            <div className="relative col-span-2 xsm:col-span-1">
              <Input
                onBlur={handleBlur}
                isInvalid={touched.password && errors.password}
                errorMessage={errors.password}
                onChange={handleChange}
                value={values.password}
                name='password'
                className='w-full'
                variant='faded'
                label="Password"
                type={showPassword ? "text" : "password"}
              />
              <i
                onClick={() => setShowPassword(!showPassword)}
                className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} absolute right-4 top-5 cursor-pointer text-gray-600 dark:text-gray-300`}
              ></i>
            </div>

            {/* 🔐 RePassword Field with Eye Icon */}
            <div className="relative col-span-2 xsm:col-span-1">
              <Input
                onBlur={handleBlur}
                isInvalid={touched.rePassword && errors.rePassword}
                errorMessage={errors.rePassword}
                onChange={handleChange}
                value={values.rePassword}
                name='rePassword'
                className='w-full'
                variant='faded'
                label="RePassword"
                type={showRePassword ? "text" : "password"}
              />
              <i
                onClick={() => setShowRePassword(!showRePassword)}
                className={`fa-solid ${showRePassword ? "fa-eye-slash" : "fa-eye"} absolute right-4 top-5 cursor-pointer text-gray-600 dark:text-gray-300`}
              ></i>
            </div>

            <Input
              onBlur={handleBlur}
              isInvalid={touched.phone && errors.phone}
              errorMessage={errors.phone}
              onChange={handleChange}
              value={values.phone}
              name='phone'
              className='col-span-2'
              variant='faded'
              label="Phone"
              type="tel"
            />

            <Button isLoading={loads} type="submit" className='col-span-2' color="primary">
              Sign Up
            </Button>
          </div>

          {apierror && <p className='text-red-600 text-center mt-5'>{apierror}</p>}
        </form>
      </div>


      <p className="text-center my-8 text-gray-600 dark:text-gray-400 text-md">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Log In
          </span>
        </p>
    </>
  );
}






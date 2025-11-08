import React, { useState } from 'react';
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Bounce, toast } from 'react-toastify';

export default function Password() {
  const navigate = useNavigate();
  const [loads, setloads] = useState(false);
  const [apierror, setapierror] = useState("");
  const [currentPassword, setcurrentPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const { handleSubmit, handleBlur, handleChange, touched, errors, values } = useFormik({
    initialValues: {
    currentPassword: "",
      password: "",
      rePassword: "",
     
    },
    validationSchema: Yup.object({

      currentPassword:Yup.string()
        .required("pass is required")
        .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, "Minimum eight characters, at least one letter and one number"),
     
        password: Yup.string()
        .required("pass is required")
        .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, "Minimum eight characters, at least one letter and one number"),
      rePassword: Yup.string()
        .required("RePassword is required")
        .oneOf([Yup.ref("password")], "notmatch to new password"),
     
    }),
    onSubmit: async (values) => {
      try {
        setapierror("");
        setloads(true);
       const { data } = await axios.put(
      "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
      values,
      {
        headers: { token: localStorage.getItem("token") },
      }
    );
toast.success(data.message, {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: true,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
        setloads(false);
        console.log(data);
        navigate("/home");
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
      
      <div className="my-10  dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <form onSubmit={handleSubmit}>
          <div className='w-full xsm:w-2/3 mx-auto grid grid-cols-2 gap-4 p-4'>
 <h1 className="text-3xl col-span-2 font-bold text-center mb-6">Update your password</h1>
         

<div className="relative col-span-2 ">
              <Input
                onBlur={handleBlur}
                isInvalid={touched.currentPassword && errors.currentPassword}
                errorMessage={errors.currentPassword}
                onChange={handleChange}
                value={values.currentPassword}
                name='currentPassword'
                className='w-full'
                variant='faded'
                label="currentPassword"
                type={currentPassword ? "text" : "password"}
              />
              <i
                onClick={() => setcurrentPassword(!currentPassword)}
                className={`fa-solid ${currentPassword ? "fa-eye-slash" : "fa-eye"} absolute right-4 top-5 cursor-pointer text-gray-600 dark:text-gray-300`}
              ></i>
            </div>


           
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
                label="New Password"
                type={showPassword ? "text" : "password"}
              />
              <i
                onClick={() => setShowPassword(!showPassword)}
                className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} absolute right-4 top-5 cursor-pointer text-gray-600 dark:text-gray-300`}
              ></i>
            </div>

          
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

        

            <Button isLoading={loads} type="submit" className='col-span-2' color="primary">
              Update Password
            </Button>
          </div>

          {apierror && <p className='text-red-600 text-center mt-5'>{apierror}</p>}
        </form>
      </div>


      <p className="text-gray-600 dark:text-gray-400 text-center text-lg">
          Want to update your information?{" "}
          <span
            onClick={() => navigate("/profile")}
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Your Profile
          </span>
        </p>
    </>
  );
}






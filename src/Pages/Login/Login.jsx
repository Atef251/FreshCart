import React, { useState, useContext, useEffect } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";

import { useNavigate} from "react-router-dom";
import { Authcontext } from "../../Context/Authcontext";
import { loginUser } from "../../utils/loginUser";
import Loading from './../../Components/Loading/Loading';

export default function Login() {
  const navigate = useNavigate();
 
  const { setislogedin } = useContext(Authcontext);

  const [loads, setloads] = useState(false);
  const [apierror, setapierror] = useState("");
  const [showPassword, setShowPassword] = useState(false);




  const { handleSubmit, handleBlur, handleChange, touched, errors, values } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
      },
      validationSchema: Yup.object({
        email: Yup.string()
          .required("Email is required")
          .matches(
            /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
            "Please enter a valid email address (e.g., name@example.com)"
          ),
        password: Yup.string()
          .required("Password is required")
          .matches(
            /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
            "Minimum eight characters, at least one letter and one number"
          ),
      }),
      onSubmit: async (values) => {
        await loginUser(values, setislogedin, navigate, setapierror, setloads);
      },
    });





  return (
    <>
      <div className="my-10 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-[70vh] flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full  lg:w-2/3 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
        >
          <h1 className="text-3xl col-span-2 font-bold text-center mb-6">
            Login to your account
          </h1>

          <Input
            onBlur={handleBlur}
            isInvalid={touched.email && errors.email}
            errorMessage={errors.email}
            onChange={handleChange}
            value={values.email}
            name="email"
            className="col-span-2 mb-4"
            variant="faded"
            label="Email"
            type="email"
          />

          
          <div className="relative col-span-2 mb-4">
            <Input
              onBlur={handleBlur}
              isInvalid={touched.password && errors.password}
              errorMessage={errors.password}
              onChange={handleChange}
              value={values.password}
           
              name="password"
              className="w-full"
              variant="faded"
              label="Password"
              type={showPassword ? "text" : "password"}
            />
            <i
              onClick={() => setShowPassword(!showPassword)}
              className={`fa-solid ${
                showPassword ? "fa-eye-slash" : "fa-eye"
              } absolute right-4 top-5 cursor-pointer text-gray-600 dark:text-gray-300`}
            ></i>
          </div>

          <Button
            isLoading={loads}
            type="submit"
            className="col-span-2 w-full"
            color="primary"
          >
            Login
          </Button>

          {apierror && (
            <p className="text-red-600 text-center mt-5 text-sm">{apierror}</p>
          )}

          <h3
            onClick={() => navigate("/forgetpassword")}
            className="text-blue-500 text-center mt-4 hover:underline cursor-pointer"
          >
            Forget Password?
          </h3>

          <p className="text-center mt-6 text-gray-600 dark:text-gray-400 text-sm">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-blue-500 hover:underline cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </>
  );
}

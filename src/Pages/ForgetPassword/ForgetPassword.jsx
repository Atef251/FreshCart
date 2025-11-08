import React, { useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../utils/loginUser";
import { useContext } from "react";
import { Authcontext } from "../../Context/Authcontext";
export default function ForgetPassword() {
  const [loads, setloads] = useState(false);
  const [apierror, setapierror] = useState("");
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate()
const{setislogedin}= useContext(Authcontext)
  // ✅ التحقق من الـ validation لكل خطوة
  const validationSchemas = [
    Yup.object({
      email: Yup.string()
        .required("Email is required")
        .matches(
          /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
          "Please enter a valid email address (e.g., name@example.com)"
        ),
    }),
    Yup.object({
      resetCode: Yup.string()
        .required("Reset code is required")
        .matches(/^\d{4,6}$/, "Reset code must be 4–6 digits"),
    }),
    Yup.object({
      
      password: Yup.string()
        .required("Password is required")
        .matches(
          /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
          "Minimum eight characters, at least one letter and one number"
        ),
    }),
  ];

  const { handleSubmit, handleBlur, handleChange, touched, errors, values, resetForm } =
    useFormik({
      initialValues: {
        email: "",
        resetCode: "",
        password: "",
      },
      validationSchema: validationSchemas[step - 1],
      onSubmit: async (values) => {
        try {
          setapierror("");
          setloads(true);

          if (step === 1) {
            // ✅ الخطوة الأولى: إرسال الإيميل
            await axios.post(
              "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
              { email: values.email }
            );
            setStep(2);
          } else if (step === 2) {
            // ✅ الخطوة الثانية: التحقق من الكود
            await axios.post(
              "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
              { resetCode: values.resetCode }
            );
            setStep(3);
          } else if (step === 3) {
            // ✅ الخطوة الثالثة: تغيير الباسورد
            await axios.put(
              "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
              {
                email: values.email,
                newPassword: values.password,
              }
            );
       await loginUser(
    { email: values.email, password: values.password },
    setislogedin,
    navigate,
    setapierror,
    setloads
  );

  resetForm();
          
            
            setStep(1);
          }

          setloads(false);
        } catch (error) {
          setloads(false);
          setapierror(error.response?.data?.message || "Something went wrong, please try again.");
        }
      },
    });

  return (
    <div className="my-10 min-h-[70vh] flex items-center justify-center dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full xsm:w-2/3 md:w-1/2 lg:w-1/3 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-all duration-300"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          {step === 1
            ? "Step 1: Enter your email"
            : step === 2
            ? "Step 2: Enter the reset code sent to your email"
            : "Step 3: Enter your new password"}
        </h1>

        {/* STEP 1 */}
        {step === 1 && (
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
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <Input
            onBlur={handleBlur}
            isInvalid={touched.resetCode && errors.resetCode}
            errorMessage={errors.resetCode}
            onChange={handleChange}
            value={values.resetCode}
            name="resetCode"
            className="col-span-2 mb-4"
            variant="faded"
            label="Reset Code"
            type="text"
          />
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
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

            <div className="relative col-span-2">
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
          </>
        )}

        <Button
          isLoading={loads}
          type="submit"
          className="w-full mt-4"
          color="primary"
        >
          {step === 1
            ? "Send Reset Code"
            : step === 2
            ? "Verify Code"
            : "Change Password"}
        </Button>

        {apierror && (
          <p className="text-red-500 text-center mt-4 text-sm">{apierror}</p>
        )}
      </form>
    </div>
  );
}

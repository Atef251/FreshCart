import React, { useState } from 'react';
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import {  useParams } from 'react-router-dom';
import { store } from '../../Redux/store'; 
import { getCartItems } from "../../Redux/cartslice";
export default function Onlinepayment() {
  let {id} =useParams()

  const [loads, setloads] = useState(false);
  const [apierror, setapierror] = useState("");
 

  const { handleSubmit, handleBlur, handleChange, touched, errors, values } = useFormik({
    initialValues: {
      details:"",
      city: "",
      phone: "",
    },
    validationSchema: Yup.object({
     details:Yup.string().required("details required"),
     city:Yup.string().required("city required"),
      phone: Yup.string()
        .required("phone required")
        .matches(/^01[0125][0-9]{8}$/, "Enter an egyptian phone number")
    }),
    onSubmit: async (values) => {
      try {
        setapierror("");
        setloads(true);
        const { data } = await axios.post(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${id}`,
      {
       shippingAddress: values,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
        params: {
          url:"http://localhost:5173"
        }
      }
    );
        setloads(false);
        store.dispatch(getCartItems());
        console.log(data);
        window.location.replace(data.session.url);
        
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
   <h1 className="text-3xl col-span-2 font-bold text-center mb-6">Online Payment</h1>
           
  
 <Input
                onBlur={handleBlur}
                isInvalid={touched.details && errors.details}
                errorMessage={errors.details}
                onChange={handleChange}
                value={values.details}
                name='details'
                className='col-span-2'
                variant='faded'
                label="Details"
                type="text"
              />

<Input
                onBlur={handleBlur}
                isInvalid={touched.city && errors.city}
                errorMessage={errors.city}
                onChange={handleChange}
                value={values.city}
                name='city'
                className='col-span-2'
                variant='faded'
                label="City"
                type="text"
              />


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
                Submit
              </Button>
            </div>
  
            {apierror && <p className='text-red-600 text-center mt-5'>{apierror}</p>}
          </form>
        </div>
  
  
        <p className="text-center my-8 text-gray-600 dark:text-gray-400 text-md">
            Change your mind?{" "}
            <span
              onClick={() => navigate(`/cash payment/${id}`)}
              className="text-blue-500 hover:underline cursor-pointer"
            >
              Cash Payment
            </span>
          </p>
  
  
  
  
  
  </>
  )
}

import React, { useState, useEffect } from "react";
import { Button } from "@heroui/react";

export default function Cartproduct({ product, deletecartitem, updatecount }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMinusLoading, setIsMinusLoading] = useState(false);
  const [isPlusLoading, setIsPlusLoading] = useState(false);
  const [productcount, setproductcount] = useState(product.count);

  useEffect(() => {
    setproductcount(product.count);
  }, [product.count]);

  return (
    <div className="flex flex-col relative min-[500px]:flex-row min-[500px]:items-center gap-5 py-6 border-b border-gray-200 dark:border-gray-700 group">
      {/* صورة المنتج */}
      <div className="w-full md:max-w-[126px]">
        <img
          src={product.product.imageCover}
          alt={product.product.title}
          className="mx-auto rounded-xl object-cover"
        />
      </div>

      {/* تفاصيل المنتج */}
      <div className="grid grid-cols-1 md:grid-cols-4 w-full">
        <div className="md:col-span-2">
          <div className="flex flex-col max-[500px]:items-center gap-3">
            <h6 className="font-semibold text-base leading-7 text-black dark:text-white">
              {product.product.title}
            </h6>
            <h6 className="font-normal text-base leading-7 text-gray-500 dark:text-gray-300">
              {product.product.category.name}
            </h6>
            <h6 className="font-medium text-base leading-7 text-gray-600 dark:text-gray-200 transition-all duration-300 group-hover:text-indigo-600">
              ${product.price}
            </h6>
          </div>
        </div>

        {/* أزرار + و - */}
        <div className="flex items-center max-[500px]:justify-center h-full max-md:mt-3">
          <div className="flex items-center">
            {/* زر النقص */}
            <button
              onClick={() =>
                updatecount(
                  product.product._id,
                  productcount - 1,
                  setIsMinusLoading,
                  setIsPlusLoading,
                  productcount
                )
              }
              disabled={
                isMinusLoading || isPlusLoading || product.count === 1
              }
              className={`group rounded-l-xl px-5 py-[18px] border border-gray-200 dark:border-gray-600 flex items-center justify-center transition-all duration-300
                ${
                  isMinusLoading || isPlusLoading || product.count === 1
                    ? "bg-gray-100 dark:bg-gray-800 shadow-none cursor-not-allowed"
                    : "bg-white dark:bg-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 hover:shadow-gray-300"
                }
              `}
            >
              {isMinusLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-gray-700 dark:text-gray-300"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
              ) : (
                <svg
                  className={`w-[22px] h-[22px] stroke-gray-900 dark:stroke-gray-200 transition-all duration-300 pointer-events-none ${
                    product.count === 1
                      ? "opacity-40"
                      : "group-hover:stroke-black dark:group-hover:stroke-white"
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 22 22"
                  fill="none"
                >
                  <path
                    d="M16.5 11H5.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>

            <input
              type="number"
              onBlur={() =>
                product.count != productcount &&
                updatecount(
                  product.product._id,
                  productcount,
                  setIsMinusLoading,
                  setIsPlusLoading,
                  product.count
                )
              }
              value={productcount}
              onChange={(e) => {
                let value = e.target.value;
                if (value.length > 1 && value.startsWith("0")) {
                  value = value.replace(/^0+/, "");
                }
                value = value.replace(/\D/g, "");
                setproductcount(value);
              }}
              min={1}
              disabled={isMinusLoading || isPlusLoading}
              className="border-y border-gray-200 dark:border-gray-600 outline-none text-gray-900 dark:text-white font-semibold text-lg w-full max-w-[73px] min-w-[60px] text-center py-[15px] bg-white dark:bg-gray-900 shadow-sm"
            />

            {/* زر الزيادة */}
            <button
              onClick={() =>
                updatecount(
                  product.product._id,
                  product.count + 1,
                  setIsMinusLoading,
                  setIsPlusLoading,
                  product.count
                )
              }
              disabled={isPlusLoading || isMinusLoading}
              className={`group rounded-r-xl px-5 py-[18px] border border-gray-200 dark:border-gray-600 flex items-center justify-center transition-all duration-300
                ${
                  isPlusLoading || isMinusLoading
                    ? "bg-gray-100 dark:bg-gray-800 shadow-none cursor-not-allowed"
                    : "bg-white dark:bg-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 hover:shadow-gray-300"
                }`}
            >
              {isPlusLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-gray-700 dark:text-gray-300"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-[22px] h-[22px] stroke-gray-900 dark:stroke-gray-200 transition-all duration-300 group-hover:stroke-black dark:group-hover:stroke-white pointer-events-none"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11 5.5V16.5M16.5 11H5.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* السعر الإجمالي */}
        <div className="flex items-center max-[500px]:justify-center md:justify-end max-md:mt-3 h-full">
          <p className="font-bold text-lg leading-8 text-gray-600 dark:text-gray-200 text-center transition-all duration-300 group-hover:text-indigo-600">
            ${(product.price * product.count).toFixed(2)}
          </p>
        </div>
      </div>

      {/* زر الحذف */}
      <Button
        className="absolute top-5 end-0 cursor-pointer text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
        endContent={
          isDeleting ? (
            <i className="fa-solid fa-spinner fa-spin"></i>
          ) : (
            <i className="fa-solid fa-trash"></i>
          )
        }
        onPress={() => deletecartitem(product.product._id, setIsDeleting)}
      >
        Delete
      </Button>
    </div>
  );
}

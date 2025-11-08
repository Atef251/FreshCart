import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "../../Context/Authcontext";
import { Card, CardBody } from "@heroui/react";
import { Button } from "@heroui/react";

export default function UserInfo() {
  const { setislogedin } = useContext(Authcontext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("role");
    setislogedin(false);
    navigate("/login");
  }

  const name = localStorage.getItem("name");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  return (
    <>
      <div className="flex items-center justify-center min-h-[65vh] bg-gray-100 dark:bg-gray-900 transition-colors duration-300 px-4">
        <Card className="w-full max-w-5xl p-10 dark:bg-gray-800 bg-white shadow-2xl rounded-3xl hover:shadow-blue-500/20 transition-all duration-300">
          <CardBody className="flex flex-col md:flex-row items-center justify-between gap-10">

           
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl font-extrabold tracking-wide text-gray-900 dark:text-gray-100 mb-2">
                Hi, <span className="text-blue-500">{name || "User"}</span> 👋
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Welcome back! Here's your account info 👉
              </p>
            </div>

            <div className="flex flex-col mt-24 gap-5 flex-1 w-full md:w-1/2">
              <div className="flex justify-between text-lg border-b border-gray-300 dark:border-gray-700 pb-3">
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  Email:
                </span>
                <span className="text-gray-900 dark:text-gray-100 break-all text-right">
                  {email || "N/A"}
                </span>
              </div>
              <div className="flex justify-between text-lg border-b border-gray-300 dark:border-gray-700 pb-3">
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  Role:
                </span>
                <span className="text-gray-900 dark:text-gray-100 capitalize">
                  {role || "User"}
                </span>
              </div>


<div className="flex justify-between text-lg border-b border-gray-300 dark:border-gray-700 pb-3">
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                 Your Orders:
                </span>
                
                  <span className="text-blue-500 hover:underline cursor-pointer" onClick={() => navigate("/allorders")}>View Orders</span>
                
              </div>


              <Button
                color="danger"
                className="mt-6 w-full md:w-auto self-end font-semibold text-lg shadow-md hover:scale-105 transition-transform"
                onPress={logout}
              >
                Logout
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* 🔗 روابط التحديث */}
      <div className="text-center mt-8 space-y-4">
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Want to update your information?{" "}
          <span
            onClick={() => navigate("/profile")}
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Your Profile
          </span>
        </p>

        <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
          Want to change your password?{" "}
          <span
            onClick={() => navigate("/password")}
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Update Password
          </span>
        </p>
      </div>
    </>
  );
}


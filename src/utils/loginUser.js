import axios from "axios";

export async function loginUser(values, setislogedin, navigate, setapierror, setloads) {
  try {
    setapierror("");
    setloads(true);

    const { data } = await axios.post(
      "https://ecommerce.routemisr.com/api/v1/auth/signin",
      values
    );

    localStorage.setItem("token", data.token);
    localStorage.setItem("name", data.user.name);
    localStorage.setItem("email", data.user.email);
    localStorage.setItem("role", data.user.role);

    setislogedin(true);
     navigate(location.pathname === "/login" ? "/home" : location.pathname)
  } catch (error) {
    setapierror(error.response?.data?.message || "Login failed, please try again.");
  } finally {
    setloads(false);
  }
}

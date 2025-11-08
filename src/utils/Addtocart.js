import axios from "axios";
import { Bounce, toast } from "react-toastify";
import { store } from "../Redux/store"; // 🧠 استدعاء الـ store مباشرة
import { getCartItems } from "../Redux/cartslice"; // ✅ استيراد الـ thunk

export async function Addtocart(id, setaddload) {
  setaddload(true);

  try {
    const { data } = await axios.post(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        productId: id,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    toast.success(data.message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });

    // console.log("✅ Added to cart:", data);

    // ✅ بعد الإضافة، نحدث السلة في Redux فورًا
    store.dispatch(getCartItems());

  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Error adding to cart", {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  } finally {
    setaddload(false);
  }
}

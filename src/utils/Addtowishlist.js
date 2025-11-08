import axios from "axios";
import { Bounce, toast } from "react-toastify";
import { store } from "../Redux/store";
import { getwishlistItems } from "../Redux/wishlistslice";

export async function Addtowishlist(id, setaddwishlistload) {
  setaddwishlistload(true);

  try {
    const { data } = await axios.post(
      `https://ecommerce.routemisr.com/api/v1/wishlist`,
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

    console.log("✅ Added to wishlist:", data);

    // ✅ بعد الإضافة، نحدث السلة في Redux فورًا
    store.dispatch(getwishlistItems());

  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Error adding to wishlist", {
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
    setaddwishlistload(false);
  }
}

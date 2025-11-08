import axios from "axios";
import { Bounce, toast } from "react-toastify";
import { store } from "../Redux/store";
import { getwishlistItems } from "../Redux/wishlistslice";

export async function Deletefromwishlist(id, setdeletewishlistload) {
  setdeletewishlistload(true);

  try {
    const { data } = await axios.delete(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,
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

    console.log("✅ Deleted from wishlist:", data);

    // ✅ بعد الإضافة، نحدث السلة في Redux فورًا
    store.dispatch(getwishlistItems());

  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Error deleting from wishlist", {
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
    setdeletewishlistload(false);
  }
}

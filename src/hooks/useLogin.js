import toast from "react-hot-toast";
import { loginUser } from "@src/core/services/auth/auth.service";
import { setToken, setUserId, setRoles } from "@store/authSlice";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export const useLogin = ({ showToast = true } = {}) => {
  const dispatch = useDispatch();
  const navigateToPath = useNavigate();

  const removeItemFromStorages = (itemName) => {
    localStorage.removeItem(itemName);
    sessionStorage.removeItem(itemName);
  };

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (response, formData) => {
      const token = response?.data?.token;
      const userId = response?.data?.id;
      const roles = response?.data?.roles ?? [];

      const hasAccess = roles.some((role) =>
        ["admin", "teacher", "superadmin"].includes(role),
      );

      if (!token || !hasAccess) {
        showToast && toast.error("شما دسترسی به پنل ادمین ندارید");

        return;
      }

      removeItemFromStorages("token");
      removeItemFromStorages("userId");
      removeItemFromStorages("roles");

      const storage = formData.rememberMe ? localStorage : sessionStorage;
      storage.setItem("token", token);
      storage.setItem("userId", String(userId));
      storage.setItem("roles", JSON.stringify(roles));

      dispatch(setToken(token));
      dispatch(setUserId(userId));
      dispatch(setRoles(roles));

      // nextStep(); will add after knowing how the 2fa api check works
      navigateToPath("/", { replace: true });
      showToast && toast.success(response?.data?.message);
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
      );
    },
  });
};

import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/userContext";
import toast from "react-hot-toast";
import { loginUser } from "../service/services";

export function useLogin({ email, password }) {
  const navigate = useNavigate();
  const { login: loginContext } = useUser();

  const {
    mutate: login,
    isPending,
    isError,
    data: user,
  } = useMutation({
    mutationFn: () => loginUser({ email, password }),
    onSuccess: (data) => {
      loginContext(data.data.user);
      toast.success("Logged In Successfully!");
      navigate("/");
    },
    onError: () => {
      toast.error("Wronge email or password!");
    },
  });

  return { login, isPending, isError, user };
}

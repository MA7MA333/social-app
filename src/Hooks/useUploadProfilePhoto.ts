import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../Axios/axiosInstance";

export default function useUploadProfilePhoto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) =>
      axiosInstance.put("/users/upload-photo", formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getMyProfile"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Upload Photo Successfully", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError: () => {
      toast.error(" Failed To Upload Photo", {
        position: "top-right",
        closeOnClick: true,
        autoClose: 1000,
      });
    },
  });
}

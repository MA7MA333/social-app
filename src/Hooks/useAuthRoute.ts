export default function useAuthRoute() {
  return Boolean(localStorage.getItem("userToken"));
}

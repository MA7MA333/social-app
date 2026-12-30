export default function useProtectedRoute() {
  return Boolean(localStorage.getItem("userToken"));
}

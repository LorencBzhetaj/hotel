import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../Store/authSlice";

export default function Logout() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(logout());
    window.location.href = "/admin/login";
  }, [dispatch]);

  return null;
}

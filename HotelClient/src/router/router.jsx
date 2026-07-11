import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import MainLayout from "../Layout/MainLayout";
import AdminLayout from "../Admin/AdminLayout/AdminLayout";
import PageLoader from "../Shared/PageLoader";

const Home    = lazy(() => import("../Pages/Home"));
const Rooms   = lazy(() => import("../Pages/Rooms"));
const About   = lazy(() => import("../Pages/About"));
const Contact = lazy(() => import("../Pages/Contact"));
const RoomDetail   = lazy(() => import("../Features/RoomDetail/Components/RoomDetail"));
const BookingInquiry = lazy(() => import("../Features/Inquiry/Components/BookingInquiry"));

const Login     = lazy(() => import("../Admin/Components/Login"));
const Dashboard = lazy(() => import("../Admin/Components/Dashboard"));
const Bookings  = lazy(() => import("../Admin/Components/Bookings"));
const Dhomat    = lazy(() => import("../Admin/Components/Dhomat"));
const Logout    = lazy(() => import("../Admin/Components/Logout"));

const S = ({ children }) => <Suspense fallback={<PageLoader />}>{children}</Suspense>;

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/",                  element: <S><Home /></S> },
      { path: "/rooms",             element: <S><Rooms /></S> },
      { path: "/rooms/:roomId",     element: <S><RoomDetail /></S> },
      { path: "/about",             element: <S><About /></S> },
      { path: "/contact",           element: <S><Contact /></S> },
      { path: "/booking/:roomId",   element: <S><BookingInquiry /></S> },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      { path: "/admin/dashboard", element: <S><Dashboard /></S> },
      { path: "/admin/bookings",  element: <S><Bookings /></S> },
      { path: "/admin/dhomat",    element: <S><Dhomat /></S> },
      { path: "/admin/logout",    element: <S><Logout /></S> },
    ],
  },
  { path: "/admin/login", element: <S><Login /></S> },
]);

export default router;

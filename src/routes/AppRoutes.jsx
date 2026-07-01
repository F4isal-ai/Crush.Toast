import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../customer/pages/Home";

import Login from "../admin/pages/Login";
import Dashboard from "../admin/pages/Dashboard";
import Menu from "../admin/pages/Menu";
import AdminLayout from "../admin/layouts/AdminLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Customer */}
        <Route path="/" element={<Home />} />

        {/* Login Admin */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="menu" element={<Menu />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
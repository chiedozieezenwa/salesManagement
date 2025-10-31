import { NavLink } from "react-router";
import { FaFirstOrder, FaStore, FaUsers } from "react-icons/fa6";
import { BiChat } from "react-icons/bi";
import { MdDashboardCustomize, MdOutlineProductionQuantityLimits, MdOutlineSettings, MdSource } from "react-icons/md";

export const Sidebar = () => {
  return (
    <div class="flex flex-col border-4 border-red-500 gap-4">
      <NavLink to="Dashboard">
        <div class="flex items-center justify-between">
          <MdDashboardCustomize /> <p>Dashboard</p>
        </div>
      </NavLink>
      <NavLink to="customers">
        <div class="flex items-center gap-4">
          <FaUsers /> <p>Customers</p>
        </div>
      </NavLink>
      <NavLink to="chats">
        <div class="flex items-center gap-3">
          <BiChat /> <p>Chats</p>
        </div>
      </NavLink>
      <NavLink to="products">
        <div class="flex items-center gap-3">
          <MdOutlineProductionQuantityLimits /> <p>Products</p>
        </div>
      </NavLink>
      <NavLink to="orders">
        <div class="flex items-center gap-3">
          <FaFirstOrder /> <p>Orders</p>
        </div>
      </NavLink>
      <NavLink to="sources">
        <div class="flex items-center gap-3">
           <MdSource /> <p>Sources</p>
        </div>
      </NavLink>
      <NavLink to="store">
        <div class="flex items-center gap-3">
           <FaStore /> <p>Store</p>
        </div>
      </NavLink>
      <NavLink to="settings">
        <div class="flex items-center gap-3">
           <MdOutlineSettings /> <p>Settings</p>
        </div>
      </NavLink>
    </div>
  );
};

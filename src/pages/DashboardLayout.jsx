import { Outlet } from "react-router"
import { Navbar } from "../components/Navbar"
import { Sidebar } from "../components/Sidebar"


export const DashboardLayout = () => {
  return (
    <div>
        <Navbar />

        <div class="flex mt-1">
          <Sidebar />
          <Outlet />
        </div>
    </div>
  )
}

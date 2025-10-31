import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./pages/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { Customers } from "./pages/Customers";
import { Chats } from "./pages/Chats";
import { Products } from "./pages/Products";
import { Orders } from "./pages/Orders";
import { Sources } from "./pages/Sources";
import { Store } from "./pages/Store";
import { Settings } from "./pages/Settings";

const router = createBrowserRouter ([
    {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {path: "dashboard", element: <Dashboard />},
      {path: "customers", element: <Customers />},
      {path: "chats", element: <Chats />},
      {path: "products", element: <Products />},
      {path: "orders", element: <Orders />},
      {path: "sources", element: <Sources />},
      {path: "store", element: <Store />},
      {path: "settings", element: <Settings />}
    ]
  },
])
export default router
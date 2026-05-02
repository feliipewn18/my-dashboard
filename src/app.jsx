import { RouterProvider } from "react-router"
import { UserProvider } from "./common/providers/user-provider/user-provider";
import { Router } from "./router/router";

export function App() {
  return (
    <UserProvider>
      <RouterProvider router={Router}/>
    </UserProvider>
);}
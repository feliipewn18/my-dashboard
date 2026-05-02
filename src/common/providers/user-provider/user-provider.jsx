import { useState } from "react";
import { UserContext } from "./user-context";

const userObj = {
    id: 1,
    name: 'Luis Felipe',
    avatar: 'https://i.pravatar.cc/300',
    rol: 'Administrador'
}

export const UserProvider = ({ children }) => {

   const [ user, setUser ] = useState(userObj)

   return (
    <UserContext.Provider value={{ user, setUser}}>
     { children }
    </UserContext.Provider>
   );
};

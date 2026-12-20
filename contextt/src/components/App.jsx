import UserContextProvider from "../../context/UserContextProvider"
import Login from "./Login"
import Profile from "./Profile"


function App(){


      return (
        <UserContextProvider>

        <h3> Chai aur react </h3>
        <Login/>
        <Profile/>
       
        </UserContextProvider>
      )
}

export default App
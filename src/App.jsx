

import FooterContainer from "./Components/Footer/FooterContainer"
import MainComponent from "./Components/Main/MainComponent"
import Navbar from "./Components/Navbar/Navbar"
  import { ToastContainer} from 'react-toastify';





function App() {
  

  return (
    <>
      <Navbar></Navbar>
      
      
   
         <MainComponent></MainComponent>
    
     
      <FooterContainer></FooterContainer>

      <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored"

/>
    </>
  )
}

export default App

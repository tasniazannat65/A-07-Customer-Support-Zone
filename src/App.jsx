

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

      <ToastContainer />
    </>
  )
}

export default App

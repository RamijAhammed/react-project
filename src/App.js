// import logo from './logo.svg';
import './App.css';
import Alert from './components/Alert';
import About from './components/About';

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import { BrowserRouter, Routes, Route} from 'react-router-dom';






function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {// akta time por 1 bar e execute hoi;
      setAlert(null);
    }, 1000)
  }

  const togglemode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#2d2942';
      showAlert("Dark mode has been enabled", "success");
      // document.title = 'Portfolio - Dark mode';
      // setInterval(()=>{// {akta time por bar bar execute hoi;}
      //   document.title ='r-Protfolio';

      // },2000);
      // setInterval(()=>{
      //   document.title ='Thank you for visiting';

      // },1500);

    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "success");
      // document.title = 'Portfolio - Light mode';
    }

  }
  return (
    <>
      <BrowserRouter>
        <Navbar tittle="r-Portfolio" abouttext="About" mode={mode} togglemode={togglemode} />
        <Alert alert={alert} />
        <div className="container my-3">
          <Routes>
            {/* exact ta use korte hoi karon akoi nam compnent k ata da kore i.e-user and i.e-uiser/home duto alada */}
            <Route exact path="/" element={<TextForm showAlert={showAlert} heading="   Word Counter,Character Counter " mode={mode} />} />
            <Route exact path="/about" element={<About  mode={mode} />} />

          </Routes>

          {/* <TextForm showAlert={showAlert} heading="Enter the Text to Analyze Below" mode={mode} /> */}


          {/* <About/> */}
        </div>

      </BrowserRouter>
    </>
  );
}

export default App;

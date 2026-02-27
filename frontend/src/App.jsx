// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Signup from "./pages/Signup";
// import Login from "./pages/Login";
// import Home from "./pages/Home";

// function App() {
//   const token = localStorage.getItem("token");

//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Default Route → Signup */}
//         <Route path="/" element={<Signup />} />

//         {/* Signup Page */}
//         <Route path="/signup" element={<Signup />} />

//         {/* Login Page */}
//         <Route path="/login" element={<Login />} />

//         {/* Protected Home Page */}
//         <Route 
//           path="/home" 
//           element={token ? <Home /> : <Navigate to="/login" />} 
//         />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;





import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Signup />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* IMPORTANT */}
        <Route 
          path="/home" 
          element={token ? <Home /> : <Navigate to="/login" />} 
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

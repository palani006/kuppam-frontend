import "./App.css";
import "./Dashboard.css";
import "./components/reg.css";
///import "./components/reg.css";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Counter from "./components/Demo";
import Toggle from "./components/Toggle";
import Register from "./components/Register";
import StudentCard from "./components/StudentCard";
import Login from "./components/Login";
import Dashboard from "./Dashboard";
import { useEffect, useState } from "react";
///import Nikhil from "./components/Nikhil";
import "./Dashboard.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsAuth(true);
  }, []);
  if (isAuth) {
    return <Dashboard onLogout={() => setIsAuth(false)} />;
  }
  return (
    <>
      <div className="login-sigin"></div>
      {isLogin ? (
        <Login
          onSwitchToRegister={() => setIsLogin(false)}
          onLoginSuccess={() => setIsAuth(true)}
        ></Login>
      ) : (
        <Register onSwitchToLogin={() => setIsLogin(true)}></Register>
      )}
    </>
  );
}
export default App;

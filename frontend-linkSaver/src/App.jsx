import { useState } from "react";
import "./App.css";
import { AddLink } from "./Components/addLink";
import { DisplayLinks } from "./Components/display";
import { useEffect } from "react";
import { Login } from "./Components/Login";
import { Signup } from "./Components/singnUp";
import { AuthNav } from "./Components/authNav";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import {
  authStatus,
  deleteFromServer,
  editFromServer,
  getLinksFromServer,
  getUserDataFromServer,
  linkSaver,
  loginFromServer,
  logoutFromServer,
} from "./services/linkServices";
import { Loader } from "./Components/Loader";

function App() {
  const [data, setData] = useState([]);
  const [edit, setEdit] = useState({});
  const [userName, setUserName] = useState("");
  const [islogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (islogin) {
      setEdit({});
      navigate("/dashboard");
      getLinksFromServer().then((loadsServerLinks) => {
        setData(loadsServerLinks);
      });
    }
  }, [islogin]);

  const handleData = async (name, methodURL) => {
    const link = await linkSaver({ name, methodURL });
    // const newdata = [...data, link];
    // setData(newdata);

    setData((currentVal) => [...currentVal, link]);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete!")) {
      const deleteID = await deleteFromServer(id);
      const filteredData = data.filter((link) => link.id != deleteID);
      setData(filteredData);
    }
  };

  const handleEditItems = async (id, name, methodURL) => {
    await editFromServer(id, { name, methodURL });
    getLinksFromServer().then((loadsServerLinks) => {
      setData(loadsServerLinks);
    });
  };

  useEffect(() => {
    authStatus().then((data) => {
      if (data.isLoggedIn) {
        setIsLogin(true);
        console.log(data);
      } else {
        setIsLogin(false);
      }
    });
  }, []);

  const handelLogin = async (email, password) => {
    const res = await loginFromServer({ email, password });

    if (res.isLoggedIn) {
      setIsLogin(true);
      navigate("/dashboard");
    }
  };

  const handleLogout = async (logoutStatus) => {
    await logoutFromServer();
    console.log(logoutStatus);
    setIsLogin(false);
  };

  useEffect(() => {
    if (islogin) {
      getUserDataFromServer().then((data) => {
        data.map((name) => {
          setUserName(name.firstName);
        });
      });
    }
  }, [islogin]);

  return (
    <>
      <AuthNav
        handleLogout={handleLogout}
        islogin={islogin}
        userName={userName}
      />

      <Routes>
        <Route path="/login" element={<Login handelLogin={handelLogin} />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            islogin ? (
              <>
                <AddLink
                  handleData={handleData}
                  edit={edit}
                  setEdit={setEdit}
                  handleEditItems={handleEditItems}
                />
                {!islogin && <Loader />}
                <DisplayLinks
                  data={data}
                  handleDelete={handleDelete}
                  setEdit={setEdit}
                />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;

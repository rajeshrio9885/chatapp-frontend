import React, { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Auth from "./pages/auth";
import Profile from "./pages/profile";
import Chat from "./pages/chat";
import { useDispatch, useSelector } from "react-redux";
import { apiClient } from "./lib/api-client";
import { getApiEndPoint } from "./utils/constant";
import { setUser } from "./redux/slice/userSlice";
import { Spinner } from "./components/ui/spinner";

const App = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  const PrivateRoute = ({ children }) => {
    const isAuthenticated = !!user._id;
    return isAuthenticated ? children : <Navigate to={"/auth"} />;
  };
  const AuthRoute = ({ children }) => {
    const isAuthenticated = !!user._id;
    return isAuthenticated ? <Navigate to={"/chat"} /> : children;
  };

  useEffect(() => {
    const getUserInfo = async () => {
      try {
        const response = await apiClient(getApiEndPoint("GET_USER_INFO_ROUTE"));
        if (response.status === 200 && response.data.response.user) {
          dispatch(setUser(response.data.response.user));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    if (!user._id) {
      getUserInfo();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="bg-black w-full h-screen flex items-center justify-center">
        <div className="text-white flex flex-col items-center justify-center text-2xl">
          <Spinner />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/auth"
          element={
            <AuthRoute>
              <Auth />
            </AuthRoute>
          }
        />
        <Route
          path="/chat"
          element={
            <PrivateRoute>
              <Chat />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to={"/auth"} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

import React, { useState } from "react";
import backGround from "../../assets/login2.png";
import victory from "../../assets/victory.svg";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { isValid } from "../../utils/utils.js";
import { apiClient } from "../../lib/api-client";
import { getApiEndPoint } from "../../utils/constant";
import { Spinner } from "../../components/ui/spinner";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slice/userSlice.js";

const Auth = () => {
  const [oFormData, setFormData] = useState({
    email: "",
    password: "",
    cnfmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  //to handle formData with one state to reduce memory
  const handleForm = (e) => {
    const { name, value } = e.target;
    setFormData((preVal) => ({ ...preVal, [name]: value }));
  };

  const handleLogin = async () => {
    try {
      if (!oFormData.email.trim().length || !oFormData.password.trim().length) {
        setError({
          email: !oFormData.email.trim().length && "Email is required",
          pass: !oFormData.password.trim().length && "Password is required",
        });
        return;
      }
      if (!isValid(/^[^s@]+@[^s@]+.[^s@]+$/, oFormData.email.trim())) {
        setError({ invEmail: "Invalid email address" });
        return;
      }
      setError("");
      setIsLoading(true);
      const response = await apiClient.post(getApiEndPoint("LOGIN_ROUTE"), {
        email: oFormData.email,
        pass: oFormData.password,
      });

      if (response.status === 200) {
        dispatch(setUser(response.data.response));
        if (response.data.response.prfSetUp) {
          navigate("/chat");
        } else {
          navigate("/profile");
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.err || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSign = async () => {
    try {
      if (
        !oFormData.email.trim().length ||
        !oFormData.password.trim().length ||
        !oFormData.cnfmPassword.trim().length
      ) {
        setError({
          email: !oFormData.email.trim().length && "Email is required",
          password: !oFormData.password.trim().length && "Password is required",
          cnfmPassword:
            !oFormData.cnfmPassword.trim().length &&
            "Confirm password is required",
        });
        return;
      }

      if (!isValid(/^[^s@]+@[^s@]+.[^s@]+$/, oFormData.email.trim())) {
        setError({ invEmail: "Invalid email address" });
        return;
      }

      if (oFormData.password.trim().length < 8) {
        setError({ minPass: "Password must be greater than 8 characters" });
        return;
      }

      if (oFormData.password.trim() !== oFormData.cnfmPassword.trim()) {
        setError({ notmatch: "Password and confirm password must be same." });
        return;
      }
      setError("");
      setIsLoading(true);
      const response = await apiClient.post(getApiEndPoint("SIGNUP_ROUTE"), {
        email: oFormData.email.trim(),
        pass: oFormData.password.trim(),
      });
      if (response.status === 201) {
        navigate("/profile");
        toast.success(response?.data?.response);
      }
    } catch (error) {
      toast.error(error?.response?.data?.err || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const resetFrm = () => {
    setFormData({
      email: "",
      password: "",
      cnfmPassword: "",
    });
    setError("");
  };

  return (
    <div className="h-[100vh] w-[100vw] flex items-center justify-center">
      <div className="h-[100vh] md:h-[80vh] bg-white border-2 border-white text-opacity-90 shadow-2xl w-[100vw] md:w-[90vw] lg:w-[70vw] xl:w-[60vw] rounded-3xl grid xl:grid-cols-2">
        <div className="flex flex-col gap-10 items-center justify-center">
          <div className="flex items-center justify-center flex-col">
            <div className="flex justify-center items-center">
              <h1 className="text-5xl font-bold md:text-6xl">Welcome</h1>
              <img src={victory} className="h-[100px]" />
            </div>
            <p>Fill in the details to get started with the best chat app!</p>
          </div>
          <div className="flex items-center justify-center w-full">
            <Tabs
              defaultValue="login"
              onValueChange={resetFrm}
              className="w-3/4"
            >
              <TabsList className="bg-transparent w-full rounded-none">
                <TabsTrigger
                  className="data-[state=active]:bg-transparent text-black text-opacity-90 border-b-2 rounded-none w-full data-[state=active]:border-b-purple-500 p-4 transition-all duration-300 font-semibold"
                  value="login"
                >
                  Log In
                </TabsTrigger>
                <TabsTrigger
                  className="data-[state=active]:bg-transparent w-full text-black text-opacity-90 border-b-2 rounded-none w-full data-[state=active]:border-b-purple-500 p-4 transition-all duration-300 font-semibold"
                  value="signup"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>
              <TabsContent value="login" className="flex flex-col mt-6 gap-5">
                <div className="flex flex-col">
                  <Input
                    placeholder="email"
                    name="email"
                    type="email"
                    className="rounded-full p-6"
                    value={oFormData.email}
                    onChange={handleForm}
                  />
                  {(error?.email || error?.invEmail) && (
                    <span className="pl-5 fs-md text-red-400 text-[14px] mt-1">
                      {error.email || error.invEmail}
                    </span>
                  )}
                </div>
                <div className="flex flex-col">
                  <Input
                    placeholder="password"
                    name="password"
                    type="password"
                    className="rounded-full p-6"
                    value={oFormData.password}
                    onChange={handleForm}
                  />
                  {error?.pass && (
                    <span className="pl-5 fs-md text-red-400 text-[14px] mt-1">
                      {error.pass}
                    </span>
                  )}
                </div>
                <Button className="rounded-full p-6" onClick={handleLogin}>
                  {isLoading ? <Spinner /> : "Login"}
                </Button>
              </TabsContent>
              <TabsContent className="flex flex-col gap-5 mt-6" value="signup">
                <div className="flex flex-col">
                  <Input
                    placeholder="email"
                    name="email"
                    type="email"
                    className="rounded-full p-6"
                    value={oFormData.email}
                    onChange={handleForm}
                  />
                  {(error?.email || error?.invEmail) && (
                    <span className="pl-5 fs-md text-red-400 text-[14px] mt-1">
                      {error.email || error.invEmail}
                    </span>
                  )}
                </div>
                <div className="flex flex-col">
                  <Input
                    placeholder="password"
                    name="password"
                    type="password"
                    className="rounded-full p-6"
                    value={oFormData.password}
                    onChange={handleForm}
                  />
                  {(error?.password || error?.minPass) && (
                    <span className="pl-5 fs-md text-red-400 text-[14px] mt-1">
                      {error.password || error.minPass}
                    </span>
                  )}
                </div>
                <div className="flex flex-col">
                  <Input
                    placeholder="confirm password"
                    name="cnfmPassword"
                    type="password"
                    className="rounded-full p-6"
                    value={oFormData.cnfmPassword}
                    onChange={handleForm}
                  />
                  {(error?.cnfmPassword || error?.notmatch) && (
                    <span className="pl-5 fs-md text-red-400 text-[14px] mt-1">
                      {error.cnfmPassword || error.notmatch}
                    </span>
                  )}
                </div>
                <Button className="rounded-full p-6" onClick={handleSign}>
                  {isLoading ? <Spinner /> : "Sign In"}
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <div className="hidden xl:flex justify-center items-center">
          <img src={backGround} alt="Background Img" />
        </div>
      </div>
    </div>
  );
};

export default Auth;

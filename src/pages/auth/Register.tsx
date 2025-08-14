import axios from "axios";
import React, { useState } from "react";
import { uri } from "../../App";
import toast from "react-hot-toast";
import InputText from "../../components/InputText";
import Button from "../../components/Button";

interface IFormData {
  username: string;
  email: string;
  password: string;
}

const Register = () => {
  const [formData, setFormData] = useState<IFormData>({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (formData.password.length < 6) {
      return toast.error("Password length should be more than 6");
    }
    try {
      const res = await axios.post(uri, formData);
      // console.log("res", res);
      if (res.status === 200) {
        toast.success(res.data.message);
        setFormData({
          username: "",
          email: "",
          password: "",
        });
      }
    } catch (error: any) {
      // console.log("Error", error);
      if (error.response) {
        toast.error(error.response?.data.message || "Something went wrong !");
      } else {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 justify-center items-center bg-gray-300 h-[100vh] w-full">
      <h1 className="uppercase text-2xl font-bold text-center text-gray-800">
        Sign-up to your account
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4  py-6 px-4 min-w-[70vh] bg-gray-100"
      >
        <InputText
          name="username"
          type="text"
          placeholder="Enter Username"
          value={formData.username}
          onChange={handleChange}
        />

        <InputText
          name="email"
          type="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <InputText
          name="password"
          type="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required={false}
        />

        <Button title="Register" disabled={loading} />
      </form>
    </div>
  );
};

export default Register;

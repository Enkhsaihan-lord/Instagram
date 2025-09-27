"use client";

import { ChangeEvent, useEffect, useState } from "react";

const Page = () => {
  const [userInfo, setUserInfo] = useState({
    email: "",
    username: "",
    password: "",
  });
  const handleValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    if (name === "email") {
      setUserInfo({ ...userInfo, email: value });
    }
    if (name === "password") {
      setUserInfo({ ...userInfo, password: value });
    }
    if (name === "username") {
      setUserInfo({ ...userInfo, username: value });
    }
  };
  const signUp = async () => {
    const responce = await fetch("http://localhost:5555/user", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        email: userInfo.email,
        password: userInfo.password,
        username: userInfo.username,
      }),
    });
    if (responce.ok) {
      console.log("amiltai burtguule nza");
    } else {
      console.log("aldaa garaad bna pizda min");
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col gap-4 w-80">
        <input
          className="border px-3 py-2 rounded"
          placeholder="Email"
          onChange={(e) => {
            handleValue(e);
          }}
          name="email"
        />
        <input
          className="border px-3 py-2 rounded"
          placeholder="Password"
          onChange={(e) => {
            handleValue(e);
          }}
          name="password"
        />
        <input
          className="border px-3 py-2 rounded"
          placeholder="Username"
          onChange={(e) => {
            handleValue(e);
          }}
          name="username"
        />
        <button
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          onClick={signUp}
        >
          Sign up
        </button>
      </div>
    </div>
  );
};
export default Page;

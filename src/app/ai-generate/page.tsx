"use client";

import { upload } from "@vercel/blob/client";
import { Images } from "lucide";
import { ChangeEvent, useState } from "react";
import { useUser } from "@/providers/AuthProvider";

const Page = () => {
  const [inputValue, setInputValue] = useState("");
  const [image, setImage] = useState("");
  const [caption, setCaptionValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const HF_API_KEY = process.env.HF_API_KEY;

  const handleValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setInputValue(value);
  };
  const captionHandle = (a: ChangeEvent<HTMLInputElement>) => {
    const { value } = a.target;
    setCaptionValue(value);
  };

  const { token } = useUser();
  console.log(inputValue);
  const aigenerate = async () => {
    if (!inputValue.trim()) return;
    setIsLoading(true);
    setImage("");

    try {
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${HF_API_KEY}`,
      };
      const res = await fetch(
        "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
        {
          method: "POST",
          headers: headers,
          body: JSON.stringify({
            inputs: inputValue,
            parameters: {
              negative_prompt: "blurry, bad quality, distorted",
              num_inference_stops: 20,
              guidance_scale: 7.5,
            },
          }),
        }
      );
      if (!res.ok) {
        throw new Error(`HTTP error! status:${res.status}`);
      }
      const blob = await res.blob();

      const file = new File([blob], "generated.png", { type: "image/png" });

      const uploaded = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      console.log(uploaded);
      setImage(uploaded.url);
    } catch (err) {
      setIsLoading(false);
    }
    console.log(image);
  };
  const reqPost = async () => {
    const response = await fetch("http://localhost:5555/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        caption: caption,
        images: [image],
      }),
    });
    console.log(response, "res shu");
    if (response.ok) {
      console.log("success");
    } else {
      console.log("failed");
    }
  };
  console.log(caption, "qwe");
  console.log(image, "qwe");
  return (
    <div>
      <div className="text-5xl text-blue-600">Explore AI generate Images</div>
      <input
        placeholder="your values"
        onChange={(e) => {
          handleValue(e);
        }}
      />
      <button onClick={aigenerate}>generate</button>
      <img src={image || undefined} className="w-100 h-100    "></img>
      <button onClick={reqPost}>create post</button>
      <input
        className=" flex p-2 font-black"
        placeholder="caption"
        onChange={(a) => captionHandle(a)}
      />
    </div>
  );
};

export default Page;

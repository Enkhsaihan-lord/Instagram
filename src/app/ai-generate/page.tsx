"use client";

import { ChangeEvent, useState } from "react";
const Page = () => {
  const [inputValue, setInputValue] = useState("");
  const [image, setImage] = useState("");
  const HF_API_KEY = process.env.HF_API_KEY;
  const handleValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setInputValue(value);
  };
  const aigenerate = async () => {
    if (!inputValue.trim()) return;
    const res = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${HF_API_KEY}`,
        },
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
    const blob = await res.blob();
    const imageUrl = URL.createObjectURL(blob);
    setImage(imageUrl);
  };
  console.log(inputValue);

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
      <div>
        <img src={image || undefined} className="w-[450px] h-[450px]" />
      </div>
    </div>
  );
};
export default Page;

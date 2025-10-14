"use client";
import { Button } from "@/components/ui/button";
import { useUser } from "@/providers/AuthProvider";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { Profile } from "../icons/defaultProfile";
import { MessageCircle } from "lucide-react";
type PostType = {
  _id: string;
  images: string[];
  caption: string;
  like: string[];
  user: {
    bio: string;
    email: string;
    followers: string[];
    following: string[];
    password: string;
    username: string;
    _id:string;
  };
};
const Page = () => {
  const [post, setPost] = useState<PostType[]>([]);
  const { token } = useUser();
  const Post = async () => {
    const response = await fetch("http://localhost:5555/allPost", {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      const res = await response.json();
      setPost(res);
    }
  };
  console.log(post);
  useEffect(() => {
    if (token) {
      Post();
    }
  }, [token]);
  return (
    <div>
      {post.map((postData, index) => {
        return (
          <div key={index}>
            <div className="flex">
              <Profile />
              <div className="mt-2 ml-1.5">{postData.user.username}</div>
            </div>
            <img src={postData.images}></img>
            <div className="flex gap-2">
              <Heart />
              <MessageCircle />
            </div>
            <div>{postData.like.length}</div>
            <div className="font-black m-2">likes</div>
            <div className="font-black">{postData.caption}</div>
            <div>View all 2 comments</div>
            <div>Add a comment...</div>
          </div>
        );
      })}
    </div>
  );
};

export default Page;

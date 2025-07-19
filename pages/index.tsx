import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

import React, { useCallback, useState } from "react";
import FeedCard from "@/components/FeedCard";


import { useCurrentUser } from "@/hooks/user";

import { BiImages } from "react-icons/bi";
import { usegetallmutations, usegetalltweets } from "@/hooks/tweet";
import { Tweet } from "@/gql/graphql";
import TwitterLayout from "@/components/FeedCard/Layout/TwitterLayout";
import { graphqlclient } from "@/clients/api";
import { getalltweetsquery } from "@/graphql/query/tweet";
import { GetServerSideProps } from "next/types";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
interface HomeProps{
  tweets?:Tweet[];
}
export default function Home(props:HomeProps) {
  const {user}=useCurrentUser();//own custom hooks
  //const {tweets=[]}=usegetalltweets();//own custom hooks
  const {tweets=props.tweets as Tweet[]}=usegetalltweets();
  
  const [content,setcontent]=useState("");
  const{mutateAsync}=usegetallmutations();

  
  const handleimageselect=useCallback(()=>{
    const input=document.createElement("input");
    input.setAttribute("type","file");
    input.setAttribute("accept","image/*");//all images type of file
    input.click();
  },[]);
  const handlecreatetweet=useCallback(async()=>{
   await  mutateAsync({
      content
    })
    setcontent("");

  },[mutateAsync,content])

  return (
    <div>
      <TwitterLayout>
        <div className="col-span-6 border-r-[0.5px] border-l-[0.5px] overflow-scroll border-gray-800">
          <div>
          <div className="border border-l-0 border-r-0  border-blue-600 p-4 hover:bg-amber-700 transition-all">
          <div className="grid grid-cols-12 gap-3">
          <div className="col-span-1 ">
            {
              user && user?.profileimageURL && <Image className="rounded-full" src={user.profileimageURL} alt="user-image" width={30} height={30}/>
            }
          </div>
          <div className="col-span-11">
            <textarea
            value={content}
            onChange={(e)=>setcontent(e.target.value)}
             className="w-full bg-transparent text-xl p-4  border-b border-slate-500"
            placeholder="What's happening?.." rows={4}
            ></textarea>
            <div className="flex justify-between items-center mt-3">
              <BiImages onClick={handleimageselect} />
            <button onClick={handlecreatetweet} className="bg-blue-700 rounded-full cursor-pointer text-lg p-4">Tweet</button>

</div>
          </div>
          </div>
          </div>
          </div>
          {
            tweets?.map((tweet)=>tweet?<FeedCard key={tweet?.id} data={tweet as Tweet}/>:null)
          }
         
        </div>
        </TwitterLayout>
    </div>
  );
}
export const getServerSideProps:GetServerSideProps<HomeProps>=async(context)=>{
  const alltweets=await graphqlclient.request(getalltweetsquery);
  return {
    props:{
      tweets:alltweets.getalltweets as Tweet[]
    }
  }
}
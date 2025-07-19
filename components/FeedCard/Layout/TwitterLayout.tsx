import { graphqlclient } from "@/clients/api";
import { googletokenquery } from "@/graphql/query/user";
import { useCurrentUser } from "@/hooks/user";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";
import { useQueryClient } from "@tanstack/react-query";
import React, { useCallback, useMemo } from "react";
import toast from "react-hot-toast";
import { BiBell, BiBookmarks, BiEnvelope, BiHash, BiHome, BiMoney, BiUserPlus } from "react-icons/bi";
import { BsTwitter } from "react-icons/bs";
import { SlOptions } from "react-icons/sl";
import Image from "next/image";
import Link from "next/link";

//for children FeedCard making interface
interface TwitterCardProps{
    children:React.ReactNode
}
interface twittersidebarbutton
{
  title:string;
  icon:React.ReactNode;
  link:string;
}

const TwitterLayout:React.FC<TwitterCardProps>=(props)=>{
    const {user}=useCurrentUser();//own custom hooks
    
    const queryclient=useQueryClient();
    const sidebarmenubutton:twittersidebarbutton[]=useMemo(()=>[
      {
        title:"Home",
        icon:<BiHome />,
        link:"/"
    
      },
      {
        title:"Explore",
        icon:<BiHash />,
        link:"/"
    
    
      },
      {
        title:"Notifications",
        icon:<BiBell />,
        link:"/"
    
    
    
      },
      {
        title:"Messages",
        icon:<BiEnvelope />,
        link:"/"
    
    
      },
      {
        title:"Book Marks",
        icon:<BiBookmarks />,
        link:"/"
    
      },
      {
        title:"Twitter Blue",
        icon:<BiMoney />,
        link:"/"
    
      },
      {
        title:"Profile",
        icon:<BiUserPlus />,
        link:`/${user?.id}`
    
      },
      {
        title:"More Options",
        icon:<SlOptions />,
        link:"/"
    
      }
    
    ],[user?.id])

    const handleloginwithgoogle=useCallback(async(cred:CredentialResponse)=>{
        const googletoken=cred.credential;
        console.log(googletoken);
        if(!googletoken)
        return toast.error("Google token not found");
      const {verifygoogletoken}=await graphqlclient.request(googletokenquery,{token:googletoken});
      toast.success("Success");
      console.log(verifygoogletoken);
      if(verifygoogletoken)
      window.localStorage.setItem("twitter_token",verifygoogletoken);
    await queryclient.invalidateQueries({queryKey:["current-user"]});//getting data directly from backened if another users exists.
      
    
      },[queryclient]);
    return(
        <div>
             <div className="grid grid-cols-12 h-screen w-screen px-56">
        <div className="col-span-3 pt-1 ">
          <div className="text-5xl h-fit w-fit hover:bg-blue-700 rounded-full p-2 cursor-pointer transition-all">
          <BsTwitter />

          </div>
          <div className=" mt-3 text-2xl font-bold">
            <ul>
              {sidebarmenubutton.map((item)=><li  key={item.title}>
                <Link className="flex justify-start items-center gap-4 hover:bg-blue-700 p-3 cursor-pointer h-fit w-fit rounded-full mt-2" href={item.link}>
                <span>{item.icon}</span>{item.title}<span></span>
                </Link>

                </li>)}
            </ul>
            <div className="mt-4 px-10">
              <button className="bg-blue-700 rounded-full w-full text-lg p-4 ">Tweet</button>
            </div>
          </div>
          {
            user && (
          
          <div className="mt-6 bottom-5 flex gap-5 rounded-lg bg-amber-600 items-center p-4">{user && user.profileimageURL && (
            <Image className="rounded-full" src={user?.profileimageURL} alt="user-image" width={30} height={30}/>
          )}
          <div className="text-0.1xl">
            <h3>{user.firstName}</h3>
            <h3>{user.lastName}</h3>
            
            
          </div>
          </div>)}
        </div>
        <div className="col-span-6 border-r-[0.5px] border-l-[0.5px] overflow-scroll border-gray-800">
         {props.children}
        <div className="col-span-3 p-5">
          {!user &&

          
          <div className="p-5 rounded-lg bg-blue-600">
            <h5 className="text-2xl my-3">New To Twitter?..</h5>
            <GoogleLogin onSuccess={handleloginwithgoogle
           }/>
          </div>}
        </div>
      </div>
        </div>
        </div>
    )

};
export default TwitterLayout;

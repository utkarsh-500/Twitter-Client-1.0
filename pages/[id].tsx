import TwitterLayout from "@/components/FeedCard/Layout/TwitterLayout";
import { useCurrentUser } from "@/hooks/user";
import type { GetServerSideProps, NextPage } from "next";
import { BsArrowLeftShort } from "react-icons/bs";
import Image from "next/image";
import FeedCard from "@/components/FeedCard";
import { Tweet, User } from "@/gql/graphql";
import { graphqlclient } from "@/clients/api";
import { getuserbyidquery } from "@/graphql/query/user";
import { useRouter } from "next/router";
import { useCallback, useMemo } from "react";
import { UnfollowUserMutation, followUserMutation } from "@/graphql/mutation/user";
import { useQueryClient } from "@tanstack/react-query";
interface ServerProps{
    userinfo?:User;
}
const ProfilePage:NextPage<ServerProps>=(props)=>{
    const{user:currentUser}=useCurrentUser();
   console.log(props.userinfo);
    //const {user}=useCurrentUser();//own custom hooks
    const router=useRouter();
   //console.log(router.query);
   const queryclient=useQueryClient();
   //console.log(props);
   const amifollowing=useMemo(()=>{
    if(!props.userinfo)
    return false;
 return (
    (currentUser?.following?.findIndex((el)=>el?.id===props.userinfo?.id) ?? -1 )>=0
 )



   },[currentUser?.id,props.userinfo?.id])
   const handlefollow=useCallback(async()=>{
    if(!props.userinfo?.id)
    return;
    await graphqlclient.request(followUserMutation,{to:props.userinfo?.id});
    await queryclient.invalidateQueries({queryKey:["current-user"]});//fetch all followers from this current user from backened
   },[props.userinfo?.id,queryclient])
   const handleUnfollow=useCallback(async()=>{
    if(!props.userinfo?.id)
    return;
    await graphqlclient.request(UnfollowUserMutation,{to:props.userinfo?.id});
    await queryclient.invalidateQueries({queryKey:["current-user"]});//fetch all followers from this current user from backened
   },[props.userinfo?.id,queryclient])

    return(
        <div>
            <TwitterLayout>
           <div>
            <nav className="flex items-center gap-3 p-3">
            <BsArrowLeftShort className="text-2xl" />
            <div>
                <h1 className="text-2xl font-bold"> {props.userinfo?.lastName}</h1>
                <h1 className="text-xl font-bold text-amber-300">{props.userinfo?.tweets?.length} Tweets</h1>
            </div>

            </nav>
            <div className="p-4 border-b border-slate-700">
                {props.userinfo?.profileimageURL && (
                    <Image className="rounded-full" src={props.userinfo.profileimageURL} alt="user-image" height={30} width={30} 
                    />
                )}
                <h1 className="text-2xl font-bold mt-5"> {props.userinfo?.lastName}</h1>
                <div className="flex justify-between items-center">
                <div className="flex mt-5 gap-3 text-xl">
                    <span>{props.userinfo?.followers?.length} followers</span>
                    <span>{props.userinfo?.following?.length} following</span>
                </div>
                {currentUser?.id!==props.userinfo?.id &&(
                    <>
                    { amifollowing?(
                         <button onClick={handleUnfollow} className="text-xl font-bold bg-white cursor-pointer ">Unfollow</button>
                    ):(
                        <button onClick={handlefollow} className="text-xl font-bold bg-white cursor-pointer">Follow</button>
                    )
                    

                
                }</>)}
                </div>
            </div>
            <div>
                {props.userinfo?.tweets?.map((tweet)=><FeedCard data={tweet as Tweet } key={tweet?.id}/>)}
            </div>
            
            </div>
            </TwitterLayout>
        </div>
    )
};
export const getServerSideProps:GetServerSideProps<ServerProps>=async(context)=>{
    const id=context.query.id as string| undefined;
    if(!id)
    return {notFound:true ,props:{userinfo:undefined}};
   const userinfo= await graphqlclient.request(getuserbyidquery,{id});
   if(!userinfo.getuserbyid)
   return {notFound:true}

   return{
    props:{
        userinfo:userinfo.getuserbyid as User
    }
   }


}
export default ProfilePage;
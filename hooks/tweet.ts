import { graphqlclient } from "@/clients/api";
import { CreatenewTweetMutation } from "@/graphql/mutation/tweet";
import { getalltweetsquery } from "@/graphql/query/tweet";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
export const usegetallmutations=()=>{
    const queryclient=useQueryClient();
    const mutations=useMutation({
        mutationFn:(payload:createdata)=>graphqlclient.request(CreatenewTweetMutation,{payload}),
        onMutate:(payload)=>toast.loading("Creating Tweet..",{id:"1"}),//creating unique id fr loading and succes
        
        onSuccess:async(payload)=>
        {
           await queryclient.invalidateQueries({queryKey:["all-tweets"]}),//all tweets from backened 
           toast.success("Created",{id:"1"});
        }
    });
    return mutations;
}

export const usegetalltweets=()=>{
    
    const query=useQuery({
        queryKey:["all-tweets"],
        queryFn:()=>graphqlclient.request(getalltweetsquery),

    });
    return {...query,tweets:query.data?.getalltweets}

}
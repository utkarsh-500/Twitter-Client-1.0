import { graphqlclient } from "@/clients/api";
import { getcurrentuserquery } from "@/graphql/query/user";
import { useQuery } from "@tanstack/react-query";
export const useCurrentUser=()=>{
    const query=useQuery({
        queryKey:["current-user"],
        queryFn:()=>graphqlclient.request(getcurrentuserquery),
    });
    return {...query,user:query.data?.getcurrentuser};


}
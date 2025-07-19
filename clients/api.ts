import { GraphQLClient } from "graphql-request";
const isclient=typeof window!="undefined";
export const graphqlclient =new GraphQLClient("http://localhost:8000/graphql",{
    headers:()=>({
        Authorization:isclient?`Bearer ${window.localStorage.getItem("twitter_token")}`:"",

    }),
});
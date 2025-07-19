import { graphql } from "@/gql";

export const CreatenewTweetMutation=graphql(`#graphql
mutation CreateNewTweet($payload: createdata!) {
    createnewtweet(payload: $payload) {
      id
    }
  }
`);
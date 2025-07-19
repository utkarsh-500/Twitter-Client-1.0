import { graphql } from "@/gql";

export const getalltweetsquery=graphql(`#graphql
query Getalltweets {
    getalltweets {
      imageURL
      id
      content
      author {
        profileimageURL
        firstName
        lastName
      }
    }
  }
`);
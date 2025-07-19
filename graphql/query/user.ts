import { graphql } from "../../gql";

export const googletokenquery=graphql(`#graphql
query VerifyUserGoogletoken($token: String!) {
    verifygoogletoken(token: $token)
  }
`);
export const getcurrentuserquery=graphql(`#graphql
query GetCurrentUser {
  getcurrentuser {
    id
    firstName
    profileimageURL
    lastName
    email
    followers{
      id
      firstName
      lastName
      profileimageURL
    }
    following{
      id
      firstName
      lastName
      profileimageURL
    }
    tweets{
      id
      content
      author{
        firstName
        lastName
        profileimageURL
      }
    }
  }
}
`);
export const getuserbyidquery=graphql(`#graphql
query Getuserbyid($id: ID!) {
  getuserbyid(id: $id) {
    id
    lastName
    profileimageURL
    followers{
      id
      firstName
      lastName
      profileimageURL
    }
    following{
      id
      firstName
      lastName
      profileimageURL
    }
    tweets {
      id
      content
      imageURL
      
     
      author {
        id
        firstName
        profileimageURL
        lastName
      }
    }
  }
}

`);



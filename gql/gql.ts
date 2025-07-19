/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "#graphql\nmutation CreateNewTweet($payload: createdata!) {\n    createnewtweet(payload: $payload) {\n      id\n    }\n  }\n": typeof types.CreateNewTweetDocument,
    "#graphql\nmutation FollowUser($to: ID!) {\n    followUser(to: $to)\n  }\n": typeof types.FollowUserDocument,
    "#graphql\nmutation UnFollowUser($to: ID!) {\n    UnfollowUser(to: $to)\n  }\n": typeof types.UnFollowUserDocument,
    "#graphql\nquery Getalltweets {\n    getalltweets {\n      imageURL\n      id\n      content\n      author {\n        profileimageURL\n        firstName\n        lastName\n      }\n    }\n  }\n": typeof types.GetalltweetsDocument,
    "#graphql\nquery VerifyUserGoogletoken($token: String!) {\n    verifygoogletoken(token: $token)\n  }\n": typeof types.VerifyUserGoogletokenDocument,
    "#graphql\nquery GetCurrentUser {\n  getcurrentuser {\n    id\n    firstName\n    profileimageURL\n    lastName\n    email\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets{\n      id\n      content\n      author{\n        firstName\n        lastName\n        profileimageURL\n      }\n    }\n  }\n}\n": typeof types.GetCurrentUserDocument,
    "#graphql\nquery Getuserbyid($id: ID!) {\n  getuserbyid(id: $id) {\n    id\n    lastName\n    profileimageURL\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets {\n      id\n      content\n      imageURL\n      \n     \n      author {\n        id\n        firstName\n        profileimageURL\n        lastName\n      }\n    }\n  }\n}\n\n": typeof types.GetuserbyidDocument,
};
const documents: Documents = {
    "#graphql\nmutation CreateNewTweet($payload: createdata!) {\n    createnewtweet(payload: $payload) {\n      id\n    }\n  }\n": types.CreateNewTweetDocument,
    "#graphql\nmutation FollowUser($to: ID!) {\n    followUser(to: $to)\n  }\n": types.FollowUserDocument,
    "#graphql\nmutation UnFollowUser($to: ID!) {\n    UnfollowUser(to: $to)\n  }\n": types.UnFollowUserDocument,
    "#graphql\nquery Getalltweets {\n    getalltweets {\n      imageURL\n      id\n      content\n      author {\n        profileimageURL\n        firstName\n        lastName\n      }\n    }\n  }\n": types.GetalltweetsDocument,
    "#graphql\nquery VerifyUserGoogletoken($token: String!) {\n    verifygoogletoken(token: $token)\n  }\n": types.VerifyUserGoogletokenDocument,
    "#graphql\nquery GetCurrentUser {\n  getcurrentuser {\n    id\n    firstName\n    profileimageURL\n    lastName\n    email\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets{\n      id\n      content\n      author{\n        firstName\n        lastName\n        profileimageURL\n      }\n    }\n  }\n}\n": types.GetCurrentUserDocument,
    "#graphql\nquery Getuserbyid($id: ID!) {\n  getuserbyid(id: $id) {\n    id\n    lastName\n    profileimageURL\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets {\n      id\n      content\n      imageURL\n      \n     \n      author {\n        id\n        firstName\n        profileimageURL\n        lastName\n      }\n    }\n  }\n}\n\n": types.GetuserbyidDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nmutation CreateNewTweet($payload: createdata!) {\n    createnewtweet(payload: $payload) {\n      id\n    }\n  }\n"): (typeof documents)["#graphql\nmutation CreateNewTweet($payload: createdata!) {\n    createnewtweet(payload: $payload) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nmutation FollowUser($to: ID!) {\n    followUser(to: $to)\n  }\n"): (typeof documents)["#graphql\nmutation FollowUser($to: ID!) {\n    followUser(to: $to)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nmutation UnFollowUser($to: ID!) {\n    UnfollowUser(to: $to)\n  }\n"): (typeof documents)["#graphql\nmutation UnFollowUser($to: ID!) {\n    UnfollowUser(to: $to)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nquery Getalltweets {\n    getalltweets {\n      imageURL\n      id\n      content\n      author {\n        profileimageURL\n        firstName\n        lastName\n      }\n    }\n  }\n"): (typeof documents)["#graphql\nquery Getalltweets {\n    getalltweets {\n      imageURL\n      id\n      content\n      author {\n        profileimageURL\n        firstName\n        lastName\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nquery VerifyUserGoogletoken($token: String!) {\n    verifygoogletoken(token: $token)\n  }\n"): (typeof documents)["#graphql\nquery VerifyUserGoogletoken($token: String!) {\n    verifygoogletoken(token: $token)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nquery GetCurrentUser {\n  getcurrentuser {\n    id\n    firstName\n    profileimageURL\n    lastName\n    email\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets{\n      id\n      content\n      author{\n        firstName\n        lastName\n        profileimageURL\n      }\n    }\n  }\n}\n"): (typeof documents)["#graphql\nquery GetCurrentUser {\n  getcurrentuser {\n    id\n    firstName\n    profileimageURL\n    lastName\n    email\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets{\n      id\n      content\n      author{\n        firstName\n        lastName\n        profileimageURL\n      }\n    }\n  }\n}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "#graphql\nquery Getuserbyid($id: ID!) {\n  getuserbyid(id: $id) {\n    id\n    lastName\n    profileimageURL\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets {\n      id\n      content\n      imageURL\n      \n     \n      author {\n        id\n        firstName\n        profileimageURL\n        lastName\n      }\n    }\n  }\n}\n\n"): (typeof documents)["#graphql\nquery Getuserbyid($id: ID!) {\n  getuserbyid(id: $id) {\n    id\n    lastName\n    profileimageURL\n    followers{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    following{\n      id\n      firstName\n      lastName\n      profileimageURL\n    }\n    tweets {\n      id\n      content\n      imageURL\n      \n     \n      author {\n        id\n        firstName\n        profileimageURL\n        lastName\n      }\n    }\n  }\n}\n\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;
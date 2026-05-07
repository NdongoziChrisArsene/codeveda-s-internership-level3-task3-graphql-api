const { gql } = require("graphql-tag");

const typeDefs = gql`

  type User {
    id: ID!
    username: String!
    email: String!
    posts: [Post!]
    createdAt: String!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    me: User                  
    users: [User!]!           
    user(id: ID!): User       
    posts: [Post!]!          
    post(id: ID!): Post       
    myPosts: [Post!]!        
  }

  type Mutation {
    # Auth
    register(username: String!, email: String!, password: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!

    # Posts (protected)
    createPost(title: String!, content: String!): Post!
    updatePost(id: ID!, title: String, content: String): Post!
    deletePost(id: ID!): String!
  }
`;

module.exports = typeDefs;
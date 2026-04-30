const { gql } = require("graphql-tag");

const typeDefs = gql`

  # ── Types ────────────────────────────────────────────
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

  # ── Queries (READ) ───────────────────────────────────
  type Query {
    me: User                  # Get logged-in user (protected)
    users: [User!]!           # Get all users (public)
    user(id: ID!): User       # Get one user by ID (public)
    posts: [Post!]!           # Get all posts (public)
    post(id: ID!): Post       # Get one post by ID (public)
    myPosts: [Post!]!         # Get my posts (protected)
  }

  # ── Mutations (WRITE) ────────────────────────────────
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
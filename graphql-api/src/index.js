require("dotenv").config();
const express          = require("express");
const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

const typeDefs             = require("./schema/typeDefs");
const resolvers            = require("./resolvers");
const { getUser }          = require("./middleware/auth");
const { createUserLoader } = require("./loaders/dataLoader");
const { syncDatabase }     = require("./models");

async function startServer() {

  const server = new ApolloServer({ typeDefs, resolvers });

  // Sync DB first
  await syncDatabase();

  // Start standalone server (no express needed)
  const { url } = await startStandaloneServer(server, {
    listen: { port: Number(process.env.PORT) || 4000 },
    context: async ({ req }) => ({
      user:       getUser(req),
      userLoader: createUserLoader(),
    }),
  });

  console.log(`🚀 GraphQL server ready at ${url}`);
}

startServer().catch(console.error);
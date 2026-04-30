const userResolvers = require("./userResolvers");
const postResolvers = require("./postResolvers");

// Merge all resolvers into one object
const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...postResolvers.Query,
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...postResolvers.Mutation,
  },
  User: userResolvers.User,
  Post: postResolvers.Post,
};

module.exports = resolvers;
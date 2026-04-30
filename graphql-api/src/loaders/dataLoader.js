const DataLoader = require("dataloader");
const { User }   = require("../models");

// Batches multiple user lookups into ONE single DB query
const createUserLoader = () =>
  new DataLoader(async (userIds) => {
    const users = await User.findAll({
      where: { id: userIds },
    });

    // Map results back to match the order of requested IDs
    const userMap = {};
    users.forEach((user) => {
      userMap[user.id] = user;
    });

    return userIds.map((id) => userMap[id] || null);
  });

module.exports = { createUserLoader };
const DataLoader = require("dataloader");
const { User }   = require("../models");

const createUserLoader = () =>
  new DataLoader(async (userIds) => {
    const users = await User.findAll({
      where: { id: userIds },
    });

    const userMap = {};
    users.forEach((user) => {
      userMap[user.id] = user;
    });

    return userIds.map((id) => userMap[id] || null);
  });

module.exports = { createUserLoader };
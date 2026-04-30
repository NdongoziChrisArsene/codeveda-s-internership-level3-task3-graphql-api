const sequelize = require("../config/database");
const User      = require("./User");
const Post      = require("./Post");

// ── Associations ─────────────────────────────────────────
// One user has many posts
User.hasMany(Post, { foreignKey: "authorId", as: "posts" });
Post.belongsTo(User, { foreignKey: "authorId", as: "author" });

// Sync all tables to PostgreSQL
const syncDatabase = async () => {
  await sequelize.sync({ alter: true });
  console.log("✅ PostgreSQL tables synced");
};

module.exports = { sequelize, User, Post, syncDatabase };
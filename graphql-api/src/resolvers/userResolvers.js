const jwt          = require("jsonwebtoken");
const { User }     = require("../models");
const { requireAuth } = require("../middleware/auth");

const generateToken = (user) =>
  jwt.sign(
    { userId: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

const userResolvers = {
  Query: {
    me: async (_, __, context) => {
      const currentUser = requireAuth(context);
      return User.findByPk(currentUser.userId);
    },

    users: async () => User.findAll(),

    user: async (_, { id }) => {
      const user = await User.findByPk(id);
      if (!user) throw new Error("User not found");
      return user;
    },
  },

  Mutation: {
    register: async (_, { username, email, password }) => {
      const exists = await User.findOne({ where: { email } });
      if (exists) throw new Error("Email already in use");

      const user  = await User.create({ username, email, password });
      const token = generateToken(user);
      return { token, user };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ where: { email } });
      if (!user) throw new Error("Invalid email or password");

      const match = await user.comparePassword(password);
      if (!match) throw new Error("Invalid email or password");

      const token = generateToken(user);
      return { token, user };
    },
  },

  User: {
    posts: async (parent) => {
      const { Post } = require("../models");
      return Post.findAll({ where: { authorId: parent.id } });
    },
    createdAt: (parent) => parent.createdAt.toISOString(),
  },
};

module.exports = userResolvers;
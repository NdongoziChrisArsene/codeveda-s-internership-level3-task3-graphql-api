const { Post }        = require("../models");
const { requireAuth } = require("../middleware/auth");

const postResolvers = {
  Query: {
    // Get all posts (public)
    posts: async () =>
      Post.findAll({ order: [["createdAt", "DESC"]] }),

    // Get one post by ID (public)
    post: async (_, { id }) => {
      const post = await Post.findByPk(id);
      if (!post) throw new Error("Post not found");
      return post;
    },

    // Get my posts (protected)
    myPosts: async (_, __, context) => {
      const currentUser = requireAuth(context);
      return Post.findAll({
        where: { authorId: currentUser.userId },
        order: [["createdAt", "DESC"]],
      });
    },
  },

  Mutation: {
    // Create post (protected)
    createPost: async (_, { title, content }, context) => {
      const currentUser = requireAuth(context);
      return Post.create({ title, content, authorId: currentUser.userId });
    },

    // Update post (protected — only author)
    updatePost: async (_, { id, title, content }, context) => {
      const currentUser = requireAuth(context);
      const post = await Post.findByPk(id);

      if (!post) throw new Error("Post not found");
      if (post.authorId !== currentUser.userId)
        throw new Error("Not authorized to update this post");

      if (title)   post.title   = title;
      if (content) post.content = content;

      return post.save();
    },

    // Delete post (protected — only author)
    deletePost: async (_, { id }, context) => {
      const currentUser = requireAuth(context);
      const post = await Post.findByPk(id);

      if (!post) throw new Error("Post not found");
      if (post.authorId !== currentUser.userId)
        throw new Error("Not authorized to delete this post");

      await post.destroy();
      return "Post deleted successfully";
    },
  },

  // Resolve author using DataLoader (N+1 fix)
  Post: {
    author: (parent, _, context) => {
      return context.userLoader.load(parent.authorId);
    },
    createdAt: (parent) => parent.createdAt.toISOString(),
  },
};

module.exports = postResolvers;
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthenticatedUser } from "./users";

export const addComment = mutation({
  args: {
    postId: v.id("posts"),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const currentUser = await getAuthenticatedUser(ctx);

    const post = await ctx.db.get(args.postId);
    if (!post) throw new Error("Post not found");

    const commentId = await ctx.db.insert("comments", {
      userId: currentUser._id,
      postId: args.postId,
      content: args.content,
    });

    //Update the comment count
    await ctx.db.patch(args.postId, { comments: post.comments + 1 });

    //Create a notification if the post is not owned by the current user
    if (currentUser._id !== post.userId) {
      await ctx.db.insert("notifications", {
        senderId: currentUser._id,
        recieverId: post.userId,
        type: "comment",
        commentId,
        postId: args.postId,
      });
    }

    return commentId;
  },
});

export const getComment = query({
  args: {
    postId: v.id("posts"),
  },
  handler: async (ctx, args) => {
    const comments = await ctx.db
      .query("comments")
      .withIndex("by_post", (q) => q.eq("postId", args.postId))
      .collect();

    if (comments.length === 0) return [];
    const commentInfo = await Promise.all(
      comments.map(async (comment) => {
        const user = await ctx.db.get(comment.userId);
        return {
          ...comment,
          user: {
            image: user!.image,
            username: user!.username,
          },
        };
      })
    );
    return commentInfo;
  },
});

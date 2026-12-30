import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import type { AllCommentsType } from "../../Types/AllComments.Type";
import type { PostType } from "../../Types/Post.Type";
import { UserContext } from "../../Context/UserContext";
import useCommentReplies from "../../Hooks/useCommentReplies";
import useCreateReply from "../../Hooks/useCreateReply";
import useUpdateComment from "../../Hooks/useUpdateComment";
import useDeleteComment from "../../Hooks/useDeleteComment";
import useToggleCommentLike from "../../Hooks/useToggleCommentLike";

interface CommentFormValues {
  content: string;
}

interface SingleCommentProps {
  post?: PostType;
  comment?: AllCommentsType;
  isTopComment?: boolean;
}

export default function SingleComment({
  post,
  comment,
  isTopComment,
}: SingleCommentProps) {
  const [showReplies, setShowReplies] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { myId } = useContext(UserContext);

  const replyForm = useForm<CommentFormValues>({
    defaultValues: { content: "" },
  });

  const editForm = useForm<CommentFormValues>({
    defaultValues: {
      content: comment?.content ?? post?.topComment?.content ?? "",
    },
  });

  const commentCreator =
    comment?.commentCreator ?? post?.topComment?.commentCreator;
  const commentContent = comment?.content ?? post?.topComment?.content;
  const commentImage = comment?.image ?? post?.topComment?.image;
  const commentId = comment?._id ?? post?.topComment?._id;
  const postId = comment?.Post ?? post?.topComment?.post ?? post?.id;
  const likes = comment?.likes ?? post?.topComment?.likes ?? [];
  const repliesCount =
    comment?.repliesCount ?? post?.topComment?.repliesCount ?? 0;
  const isLiked = Boolean(myId && likes.includes(myId));
  const isCommentOwner = commentCreator?._id === myId;

  const repliesQuery = useCommentReplies(postId, commentId, showReplies);
  const createReplyMutation = useCreateReply(postId, commentId);
  const updateCommentMutation = useUpdateComment(postId, commentId);
  const deleteCommentMutation = useDeleteComment(postId, commentId);
  const toggleLikeMutation = useToggleCommentLike(postId, commentId);

  const submitReply = (values: CommentFormValues) => {
    const content = values.content.trim();
    if (content) {
      createReplyMutation.mutate(
        { content },
        { onSuccess: () => replyForm.reset() },
      );
    }
  };

  const submitUpdate = (values: CommentFormValues) => {
    const content = values.content.trim();
    if (content) {
      updateCommentMutation.mutate(
        { content },
        { onSuccess: () => setIsEditing(false) },
      );
    }
  };

  return (
    <div className="comment-card top-comment col-span-3 mb-2 w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      {isTopComment && (
        <span className="mb-2 block text-[11px] font-bold uppercase text-slate-500">
          Top Comment
        </span>
      )}

      <div className="flex items-start gap-3">
        <img
          className="size-9 shrink-0 rounded-full object-cover"
          src={commentCreator?.photo}
          alt={commentCreator?.name ?? "Comment creator"}
        />
        <div className="min-w-0 flex-1">
          <h5 className="text-[12px] font-bold text-slate-900">
            {commentCreator?.name}
          </h5>
          {isEditing ? (
            <form
              onSubmit={editForm.handleSubmit(submitUpdate)}
              className="mt-2 space-y-2"
            >
              <textarea
                {...editForm.register("content")}
                required
                className="w-full rounded-lg border border-slate-200 bg-white p-2 text-sm text-slate-800 placeholder:text-slate-400"
                rows={2}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={updateCommentMutation.isPending}
                  className="cursor-pointer rounded-lg bg-blue-600 px-3 py-1 text-xs text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="cursor-pointer rounded-lg px-3 py-1 text-xs text-slate-600 hover:bg-slate-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            commentContent && (
              <p className="mt-1 whitespace-pre-wrap text-[12px] leading-5 text-slate-700">
                {commentContent}
              </p>
            )
          )}
          {commentImage && (
            <img
              className="mt-3 max-h-72 w-full rounded-xl border border-slate-200 object-cover"
              src={commentImage}
              alt="Comment attachment"
            />
          )}
          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-medium">
            <button
              type="button"
              disabled={toggleLikeMutation.isPending}
              onClick={() => toggleLikeMutation.mutate()}
              className={`flex cursor-pointer items-center gap-1 disabled:cursor-not-allowed ${
                isLiked ? "text-blue-600" : "text-slate-500 hover:text-blue-600"
              }`}
            >
              {isLiked ? <FaHeart /> : <FaRegHeart />}
              {isLiked ? "Liked" : "Like"} ({likes.length})
            </button>
            <button
              type="button"
              onClick={() => setShowReplies(!showReplies)}
              className="cursor-pointer text-slate-500 hover:text-blue-600"
            >
              {showReplies ? "Hide replies" : `Replies (${repliesCount})`}
            </button>
            {isCommentOwner && !isEditing && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    editForm.reset({ content: commentContent ?? "" });
                    setIsEditing(true);
                  }}
                  className="cursor-pointer text-slate-500 hover:text-blue-600"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={deleteCommentMutation.isPending}
                  onClick={() => deleteCommentMutation.mutate()}
                  className="cursor-pointer text-red-500 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showReplies && (
        <div className="mt-3 space-y-2 border-l-2 border-slate-200 pl-3 sm:ml-10">
          {repliesQuery.isLoading && (
            <p className="text-xs text-slate-500">Loading replies...</p>
          )}
          {repliesQuery.isError && (
            <p className="text-xs text-red-600">
              {repliesQuery.error?.message ?? "Failed to load replies"}
            </p>
          )}
          {!repliesQuery.isLoading &&
            !repliesQuery.isError &&
            !repliesQuery.data?.length && (
              <p className="text-xs text-slate-500">No replies yet</p>
            )}
          {repliesQuery.data?.map((reply) => (
            <SingleComment key={reply._id} comment={reply} />
          ))}
          <form
            onSubmit={replyForm.handleSubmit(submitReply)}
            className="flex gap-2 pt-1"
          >
            <input
              {...replyForm.register("content")}
              required
              placeholder="Write a reply..."
              className="min-w-0 flex-1 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400"
            />
            <button
              type="submit"
              disabled={createReplyMutation.isPending}
              className="cursor-pointer rounded-full bg-blue-600 px-3 py-2 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Reply
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

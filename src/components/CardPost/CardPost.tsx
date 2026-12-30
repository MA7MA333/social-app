import { useContext, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { BiLike } from "react-icons/bi";
import { FaRegComment, FaShare } from "react-icons/fa";
import { FaRegShareFromSquare } from "react-icons/fa6";
import { HiOutlineDotsHorizontal, HiPhotograph } from "react-icons/hi";
import type { PostLikerValue, PostType } from "../../Types/Post.Type";
import SingleComment from "../SingleComment/SingleComment";
import { Link } from "react-router-dom";
import type { AllCommentsType } from "../../Types/AllComments.Type";
import CreateComment from "../CreateComment/CreateComment";
import { FiEdit3 } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { BsBookmark } from "react-icons/bs";
import { Dropdown, Label } from "@heroui/react";
import { Button, Modal } from "@heroui/react";
import { IoMdClose } from "react-icons/io";
import { UserContext } from "../../Context/UserContext";
import useUpdatePost from "../../Hooks/useUpdatePost";
import useDeletePost from "../../Hooks/useDeletePost";
import useTogglePostLike from "../../Hooks/useTogglePostLike";
import useTogglePostBookmark from "../../Hooks/useTogglePostBookmark";
import useSharePost from "../../Hooks/useSharePost";
import usePostLikes from "../../Hooks/usePostLikes";

dayjs.extend(relativeTime);

interface CardPostTypes {
  post: PostType;
  comments?: AllCommentsType[];
  isTopComment?: boolean;
}

export default function CardPost({
  post,
  comments,
  isTopComment,
}: CardPostTypes) {
  const { myId } = useContext(UserContext);
  const [isOpen, setIsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isLikesOpen, setIsLikesOpen] = useState(false);
  const [shareBody, setShareBody] = useState("");
  const [isUploaded, setIsUploaded] = useState<string | null>(null);
  const textAreaInput = useRef<HTMLTextAreaElement>(null);
  const imgInput = useRef<HTMLInputElement>(null);
  const isLiked = myId !== null && post.likes.includes(myId);
  const updatePostMutation = useUpdatePost(post.id);
  const deletePostMutation = useDeletePost(post.id);
  const likePostMutation = useTogglePostLike(post.id, isLiked);
  const bookmarkMutation = useTogglePostBookmark(post.id, post.bookmarked);
  const sharePostMutation = useSharePost(post.id);
  const postLikesQuery = usePostLikes(post.id, isLikesOpen);

  const handleImagePreview = (event: ChangeEvent<HTMLInputElement>) => {
    const image = event.target.files?.[0];
    if (image) setIsUploaded(URL.createObjectURL(image));
  };

  const handleRemoveImage = () => {
    if (imgInput.current) imgInput.current.value = "";
    setIsUploaded(null);
  };

  const handleUpdatePost = () => {
    const formData = new FormData();
    const body = textAreaInput.current?.value;
    const image = imgInput.current?.files?.[0];
    if (body) formData.append("body", body);
    if (image) formData.append("image", image);
    updatePostMutation.mutate(formData, {
      onSuccess: () => setIsUploaded(null),
      onError: () => setIsUploaded(null),
    });
  };

  const handleSharePost = () => {
    sharePostMutation.mutate(
      { body: shareBody },
      {
        onSuccess: () => {
          setShareBody("");
          setIsShareOpen(false);
        },
      },
    );
  };
  const relativeTime = dayjs(post.createdAt).fromNow();

  return (
    <>
      <article
        key={post?._id}
        className="post-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <header className="flex items-center justify-between px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={post?.user?.photo}
              alt={post?.user?.name}
              className="size-11 shrink-0 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div className="min-w-0">
              <Link
                to={`/profile/${post?.user?._id}`}
                className="truncate text-sm font-semibold text-slate-900 hover:underline"
              >
                {post?.user?.name}
              </Link>
              <div className="flex gap-2 items-center">
                <p className="truncate text-xs text-slate-500">
                  @{post?.user?.username}
                </p>
                <span className="text-[10px] text-[#314158] hover:underline font-bold hover:text-[#314158] hover:bg-[#f9f3f4] transition-all duration-500 cursor-pointer">
                  {relativeTime}
                </span>
              </div>
            </div>
          </div>

          <Dropdown>
            <Dropdown.Trigger>
              <button
                type="button"
                aria-label="More post options"
                className="cursor-pointer rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <HiOutlineDotsHorizontal size={20} />
              </button>
            </Dropdown.Trigger>

            <Dropdown.Popover placement="bottom end">
              <Dropdown.Menu>
                <Dropdown.Item
                  onClick={() => bookmarkMutation.mutate()}
                  id="save-post"
                  textValue={post.bookmarked ? "Saved Post" : "Save Post"}
                  className={
                    post.bookmarked
                      ? "bg-amber-50 text-amber-600"
                      : "text-slate-700"
                  }
                >
                  <BsBookmark
                    size={18}
                    strokeWidth={0.6}
                    className="shrink-0 text-slate-700"
                    fill={post.bookmarked ? "currentColor" : "none"}
                  />
                  <Label>{post.bookmarked ? "Saved Post" : "Save Post"}</Label>
                </Dropdown.Item>

                {myId === post.user._id && (
                  <>
                    <Dropdown.Item
                      onClick={() => setIsOpen(true)}
                      id="update-post"
                      textValue="Update Post"
                    >
                      <FiEdit3 className="size-4 shrink-0 text-slate-700" />
                      <Label className="text-slate-700">Update Post</Label>
                    </Dropdown.Item>

                    <Dropdown.Item
                      onClick={() => deletePostMutation.mutate()}
                      id="delete-post"
                      textValue="Delete Post"
                      variant="danger"
                    >
                      <MdDeleteOutline className="size-4 shrink-0 text-red-600" />
                      <Label className="text-slate-700">Delete Post</Label>
                    </Dropdown.Item>
                  </>
                )}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>

          <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
            <Modal.Backdrop>
              <Modal.Container>
                <Modal.Dialog className="sm:max-w-100">
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Heading>Update Post </Modal.Heading>
                  </Modal.Header>

                  <Modal.Body>
                    <textarea
                      ref={textAreaInput}
                      defaultValue={post.body}
                      className="p-3 w-full rounded-2xl bg-slate-300"
                      placeholder="Update Post"
                    ></textarea>
                    {isUploaded && (
                      <div className="relative">
                        <IoMdClose
                          onClick={() => handleRemoveImage()}
                          size={24}
                          className="absolute inset-e-2 top-2 text-black cursor-pointer"
                        />
                        <img
                          alt="AI Builders community"
                          className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none "
                          loading="lazy"
                          src={isUploaded}
                        />
                      </div>
                    )}
                  </Modal.Body>

                  <Modal.Footer>
                    <label htmlFor={`update-image-${post.id || post._id}`}>
                      <HiPhotograph
                        className="text-orange-400 cursor-pointer"
                        size={24}
                      />
                    </label>
                    <input
                      onChange={handleImagePreview}
                      ref={imgInput}
                      hidden
                      type="file"
                      accept="image/*"
                      name="image"
                      id={`update-image-${post.id || post._id}`}
                    />
                    <Button
                      onClick={handleUpdatePost}
                      className="w-fit"
                      slot="close"
                    >
                      Update Post
                    </Button>
                  </Modal.Footer>
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal>
        </header>

        {post?.image && (!post.isShare || !post.sharedPost) && (
          <figure className="bg-slate-50">
            <img
              src={post?.image}
              alt={post?.body}
              className="max-h-150 w-full object-cover"
            />
          </figure>
        )}

        {post?.body && (
          <div className="px-5 py-4">
            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-800">
              {post?.body}
            </p>
          </div>
        )}

        {post.isShare && post.sharedPost && (
          <div className="mx-5 mb-4 overflow-hidden rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 p-3">
              <img
                src={post.sharedPost.user.photo}
                alt={post.sharedPost.user.name}
                className="h-9 w-9 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {post.sharedPost.user.name}
                </p>
                <p className="text-xs text-slate-500">
                  @{post.sharedPost.user.username}
                </p>
              </div>
            </div>
            {post.sharedPost.body && (
              <p className="px-3 pb-3 text-sm text-slate-800">
                {post.sharedPost.body}
              </p>
            )}
            {post.sharedPost.image && (
              <img
                src={post.sharedPost.image}
                alt={post.sharedPost.body ?? "Shared post"}
                className="max-h-150 w-full object-cover"
              />
            )}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 px-5 py-3 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => setIsLikesOpen(true)}
            className="flex cursor-pointer items-center gap-2 hover:text-blue-600"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-blue-600 text-white">
              <BiLike />
            </span>
            {post?.likesCount} likes
          </button>

          <div className="flex items-center gap-3">
            <span className="flex gap-1 items-center">
              <FaRegShareFromSquare />
              {post?.sharesCount} shares
            </span>

            <span>{post?.commentsCount} comments</span>
            <span className="text-[10px] text-blue-500 font-bold cursor-pointer hover:bg-[#e7f3ff] transition-all duration-300 p-1 rounded-2xl">
              <Link to={`/postdetails/${post?.id}`}>View Details</Link>
            </span>
          </div>
        </div>

        <div className="mx-5 border-t border-slate-100" />
        <div className="grid grid-cols-3 gap-1 px-3 py-2">
          <button
            onClick={() => likePostMutation.mutate()}
            type="button"
            aria-pressed={isLiked}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition cursor-pointer ${
              isLiked
                ? "bg-blue-50 text-blue-600"
                : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
            }`}
          >
            <BiLike size={19} fill={isLiked ? "currentColor" : "none"} />
            {isLiked ? "Liked" : "Like"}
          </button>

          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 cursor-pointer"
          >
            <FaRegComment size={17} />
            Comment
          </button>

          <button
            type="button"
            onClick={() => setIsShareOpen(true)}
            className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 cursor-pointer"
          >
            <FaShare size={16} />
            Share
          </button>

          <CreateComment postId={post.id} />

          {post?.topComment && (
            <SingleComment isTopComment={isTopComment} post={post} />
          )}

          {comments
            ?.filter((comment) => comment?._id !== post?.topComment?._id)
            .map((comment) => (
              <SingleComment key={comment?._id} comment={comment} />
            ))}
        </div>

        <Modal isOpen={isShareOpen} onOpenChange={setIsShareOpen}>
          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog className="sm:max-w-100">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading>Share Post</Modal.Heading>
                </Modal.Header>
                <Modal.Body>
                  <textarea
                    value={shareBody}
                    onChange={(event) => setShareBody(event.target.value)}
                    className="min-h-28 w-full rounded-xl bg-slate-100 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Write something about this post..."
                  />
                </Modal.Body>
                <Modal.Footer>
                  <Button
                    onClick={handleSharePost}
                    className="w-fit"
                    isDisabled={sharePostMutation.isPending}
                  >
                    {sharePostMutation.isPending ? "Sharing..." : "Share Post"}
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>

        <Modal isOpen={isLikesOpen} onOpenChange={setIsLikesOpen}>
          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog className="sm:max-w-100">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading>People who liked this post</Modal.Heading>
                </Modal.Header>
                <Modal.Body>
                  {postLikesQuery.isLoading && (
                    <p className="text-sm text-slate-500">Loading likes...</p>
                  )}
                  {postLikesQuery.isError && (
                    <p className="text-sm text-red-600">Failed to load likes</p>
                  )}
                  {!postLikesQuery.isLoading &&
                    !postLikesQuery.isError &&
                    !postLikesQuery.data?.length && (
                      <p className="text-sm text-slate-500">No likes yet</p>
                    )}
                  <div className="space-y-3">
                    {postLikesQuery.data?.map(
                      (liker: PostLikerValue, index: number) => {
                        const user =
                          typeof liker === "string"
                            ? null
                            : (liker?.user ?? liker);
                        const userId =
                          typeof liker === "string" ? liker : user?._id;
                        const name =
                          typeof liker === "string"
                            ? "User"
                            : (user?.name ?? user?.username ?? "User");

                        return (
                          <Link
                            key={userId ?? index}
                            to={`/profile/${userId}`}
                            onClick={() => setIsLikesOpen(false)}
                            className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50"
                          >
                            {user?.photo ? (
                              <img
                                src={user.photo}
                                alt={name}
                                className="size-9 rounded-full object-cover"
                              />
                            ) : (
                              <span className="size-9 rounded-full bg-slate-200" />
                            )}
                            <span className="text-sm font-semibold text-slate-800">
                              {name}
                            </span>
                          </Link>
                        );
                      },
                    )}
                  </div>
                </Modal.Body>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </article>
    </>
  );
}

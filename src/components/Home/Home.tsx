import useHome from "../../Hooks/useHome";
import type { PostType } from "../../Types/Post.Type";
import CardPost from "../CardPost/CardPost";
import CreatePost from "../CreatePost/CreatePost";
import FollowSuggestion from "../FollowSuggestion/FollowSuggestion";
import Loading from "../Loading/Loading";

export default function Home() {
  const { data, isError, isLoading, error } = useHome();

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <h1 className="flex justify-center w-[50%] p-3 bg-red-600 text-3xl rounded-2xl mx-auto text-white items-center">
        {error.message}
      </h1>
    );
  }

  return (
    <>
      <title>Home</title>
      <div className="feed-layout mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <CreatePost />
          <div className="mx-auto max-w-2xl space-y-5 px-4 py-6">
            {data?.map((post: PostType) => (
              <CardPost post={post} key={post._id} isTopComment={true} />
            ))}
          </div>
        </div>

        <FollowSuggestion />
      </div>
    </>
  );
}

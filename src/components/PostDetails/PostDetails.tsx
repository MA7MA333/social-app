import { useParams } from "react-router-dom";
import CardPost from "../CardPost/CardPost";
import Loading from "../Loading/Loading";
import usePostDetails from "../../Hooks/usePostDetails";
import usePostComments from "../../Hooks/usePostComments";

export default function PostDetails() {
  const { id } = useParams();
  const { data, isLoading } = usePostDetails(id);
  const { data: comments } = usePostComments(id);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <title>Post details</title>
      <div className="post-details-page mx-auto max-w-2xl px-4 py-6">
        <CardPost post={data} comments={comments} />
      </div>
    </>
  );
}

import { InputGroup, Label, TextField } from "@heroui/react";
import { useForm } from "react-hook-form";
import { FaImage } from "react-icons/fa";
import { TbSend2 } from "react-icons/tb";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import useCreateComment from "../../Hooks/useCreateComment";

export default function CreateComment({ postId }: { postId: string }) {
  const form = useForm<{ content: string; image?: FileList | null }>({
    defaultValues: { content: "", image: null },
  });
  const mutation = useCreateComment(postId);

  const handleCreateComment = (values: {
    content: string;
    image?: FileList | null;
  }) => {
    const image = values.image?.[0];
    if (!values.content && !image) return;
    const formData = new FormData();
    if (values.content) formData.append("content", values.content);
    if (image) formData.append("image", image);
    mutation.mutate(formData, {
      onSuccess: () => form.reset(),
    });
  };

  const { register, handleSubmit } = form;

  return (
    <form
      action=""
      onSubmit={handleSubmit(handleCreateComment)}
      className="comment-composer col-span-3 w-full"
    >
      <div className="w-full px-2 pb-3 pt-1">
        <TextField className="w-full" name="comment">
          <Label className="sr-only">Write a comment</Label>
          <InputGroup className="flex w-full rounded-2xl border border-slate-200 bg-slate-50 p-2 pr-1 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
            <InputGroup.Input
              {...register("content")}
              aria-label="Write a comment"
              className="w-full border-0 bg-transparent px-3  text-sm text-slate-800 outline-none placeholder:text-slate-400"
              placeholder="Write a comment..."
            />
            <InputGroup.Suffix>
              <label
                htmlFor="comment-image"
                aria-label="Add image"
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-200 hover:text-blue-600"
              >
                <input
                  {...register("image")}
                  aria-label="Upload comment image"
                  type="file"
                  accept="image/*"
                  hidden
                  id="comment-image"
                />
                <FaImage size={18} className="cursor-pointer" />
              </label>
              <button
                disabled={mutation.isPending}
                type="submit"
                aria-label="Send comment"
                className="flex size-9 shrink-0 disabled:cursor-not-allowed cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
              >
                {mutation.isPending ? (
                  <AiOutlineLoading3Quarters className="animate-spin" />
                ) : (
                  <TbSend2 size={18} />
                )}
              </button>
            </InputGroup.Suffix>
          </InputGroup>
        </TextField>
      </div>
    </form>
  );
}

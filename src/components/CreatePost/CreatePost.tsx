import { Button, Modal } from "@heroui/react";
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { HiPhotograph } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import useCreatePost from "../../Hooks/useCreatePost";
import useProfile from "../../Hooks/useProfile";

export default function CreatePost() {
  const [isOpen, setIsOpen] = useState(false);
  const [isUploaded, setIsUploaded] = useState<string | null>(null);
  const textAreaInput = useRef<HTMLTextAreaElement>(null);
  const imgInput = useRef<HTMLInputElement>(null);
  const { data: myProfile } = useProfile();
  const mutation = useCreatePost();

  const handleImagePreview = (event: ChangeEvent<HTMLInputElement>) => {
    const image = event.target.files?.[0];
    if (image) {
      setIsUploaded(URL.createObjectURL(image));
    }
  };

  const handleRemoveImage = () => {
    if (imgInput.current) imgInput.current.value = "";
    setIsUploaded(null);
  };

  const handleCreatePost = () => {
    const formData = new FormData();
    const body = textAreaInput.current?.value;
    const image = imgInput.current?.files?.[0];
    if (body) formData.append("body", body);
    if (image) formData.append("image", image);
    mutation.mutate(formData, {
      onSuccess: () => setIsUploaded(null),
      onError: () => setIsUploaded(null),
    });
  };

  return (
    <>
      <div className="mx-auto max-w-2xl px-4 py-4">
        <div className="composer-card rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-100">
              {myProfile?.photo ? (
                <img
                  src={myProfile.photo}
                  alt={myProfile.name ?? "Profile photo"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <FaUserCircle className="h-full w-full text-slate-400" />
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="w-full cursor-pointer rounded-full bg-slate-100 px-5 py-3 text-left text-slate-500 transition hover:bg-slate-200"
            >
              What's on your mind?
            </button>
          </div>
          <div className="mt-4 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <HiPhotograph className="text-xl text-emerald-500" />
              Photo/video
            </button>
          </div>
        </div>

        <Modal isOpen={isOpen} onOpenChange={() => setIsOpen(false)}>
          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog className="sm:max-w-100">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading>Create Post </Modal.Heading>
                </Modal.Header>

                <Modal.Body>
                  <textarea
                    ref={textAreaInput}
                    className="p-3 w-full rounded-2xl bg-slate-300"
                    placeholder="Create Post"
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
                  <label htmlFor="image">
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
                    id="image"
                  />
                  <Button
                    onClick={handleCreatePost}
                    className="w-fit"
                    slot="close"
                  >
                    Create Post
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </div>
    </>
  );
}

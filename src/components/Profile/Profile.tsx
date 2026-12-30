import { useContext, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { FaUsers, FaRegEnvelope, FaUserPlus } from "react-icons/fa";
import { HiOutlineDocumentText, HiPhotograph } from "react-icons/hi";
import { FaRegBookmark } from "react-icons/fa";
import CardPost from "../CardPost/CardPost";
import type { PostType } from "../../Types/Post.Type";
import { Dropdown, Label, Button, Modal } from "@heroui/react";
import { FiEdit3 } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import useProfile from "../../Hooks/useProfile";
import useProfilePosts from "../../Hooks/useProfilePosts";
import useUploadProfilePhoto from "../../Hooks/useUploadProfilePhoto";
import useBookmarks from "../../Hooks/useBookmarks";
import useUserProfile from "../../Hooks/useUserProfile";
import useFollowUser from "../../Hooks/useFollowUser";
import { useParams } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";

export default function Profile() {
  const { myId } = useContext(UserContext);
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<"posts" | "saved">("posts");
  const [isOpen, setIsOpen] = useState(false);
  const [isUploaded, setIsUploaded] = useState<string | null>(null);
  const imgInput = useRef<HTMLInputElement>(null);
  const ownProfile = useProfile();
  const otherProfile = useUserProfile(id);
  const data = id ? otherProfile.data : ownProfile.data;
  const profileId = id ?? data?._id ?? data?.id;
  const { data: userposts } = useProfilePosts(profileId);
  const { data: bookmarkedPosts } = useBookmarks(!id);
  const uploadPhotoMutation = useUploadProfilePhoto();
  const followMutation = useFollowUser();

  const isOwnProfile = !id || id === myId;

  const handleImagePreview = (event: ChangeEvent<HTMLInputElement>) => {
    const photo = event.target.files?.[0];
    if (photo) setIsUploaded(URL.createObjectURL(photo));
  };

  const handleRemoveImage = () => {
    if (imgInput.current) imgInput.current.value = "";
    setIsUploaded(null);
  };

  const handleUploadPhoto = () => {
    const formData = new FormData();
    const photo = imgInput.current?.files?.[0];
    if (photo) formData.append("photo", photo);
    uploadPhotoMutation.mutate(formData, {
      onSuccess: () => setIsUploaded(null),
      onError: () => setIsUploaded(null),
    });
  };

  if (id && !isOwnProfile) {
    return (
      <>
        <title>{data?.name ?? "User Profile"}</title>
        <div className="profile-page min-h-screen bg-transparent px-4 py-6 font-sans text-slate-800 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-5">
            <div className="profile-card">
              <div className="profile-cover h-44 w-full sm:h-52" />

              <div className="relative mx-3 -mt-12 rounded-t-2xl bg-white/95 px-5 pt-4 pb-6 sm:mx-4 sm:-mt-14 sm:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="size-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#e8f1f8] shadow-sm sm:size-24">
                      {data?.photo ? (
                        <img
                          src={data.photo}
                          alt={data.name ?? "Profile photo"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <FaUsers className="m-auto h-full w-10 text-slate-400" />
                      )}
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-slate-900">
                        {data?.name}
                      </h1>
                      <p className="mt-0.5 text-sm text-slate-500">
                        @{data?.username}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => followMutation.mutate(id)}
                    disabled={followMutation.isPending}
                    className="flex w-fit cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FaUserPlus />
                    {followMutation.isPending ? "Following..." : "Follow"}
                  </button>
                </div>
              </div>
            </div>

            {userposts?.length ? (
              <div className="space-y-5">
                {userposts.map((post: PostType) => (
                  <CardPost key={post._id} post={post} isTopComment={true} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-xs">
                <p className="text-sm text-slate-500">
                  This user has not posted yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <title>Profile</title>
      <div className="profile-page min-h-screen bg-transparent px-4 py-6 font-sans text-slate-800 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="profile-card">
            <div className="profile-cover h-44 w-full sm:h-52" />
            <div className="bg-white rounded-t-3xl -mt-8 relative px-6 sm:px-8 pt-6 pb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <Dropdown>
                    <Dropdown.Trigger>
                      <button
                        type="button"
                        aria-label="More profile options"
                        className="cursor-pointer rounded-full p-2 text-slate-500"
                      >
                        <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md border border-slate-100 shrink-0 -mt-12 sm:-mt-14">
                          <div className="w-full h-full rounded-full overflow-hidden bg-[#e8f1f8] flex items-center justify-center">
                            {data?.photo ? (
                              <img
                                src={data.photo}
                                alt={data.name ?? "Profile photo"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <FaUsers className="h-8 w-8 text-slate-400" />
                            )}
                          </div>
                        </div>
                      </button>
                    </Dropdown.Trigger>
                    <Dropdown.Popover placement="bottom end">
                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() => setIsOpen(true)}
                          id="upload-photo"
                          textValue="Upload Photo"
                        >
                          <FiEdit3 className="size-4 shrink-0 text-slate-700" />
                          <Label className="text-black">
                            Upload Profile Photo
                          </Label>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>

                  <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
                    <Modal.Backdrop>
                      <Modal.Container>
                        <Modal.Dialog className="sm:max-w-100">
                          <Modal.CloseTrigger />
                          <Modal.Header>
                            <Modal.Heading>Upload Photo</Modal.Heading>
                          </Modal.Header>
                          <Modal.Body>
                            {isUploaded && (
                              <div className="relative">
                                <IoMdClose
                                  onClick={handleRemoveImage}
                                  size={24}
                                  className="absolute inset-e-2 top-2 text-black cursor-pointer"
                                />
                                <img
                                  alt="Profile preview"
                                  className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none"
                                  src={isUploaded}
                                />
                              </div>
                            )}
                          </Modal.Body>
                          <Modal.Footer>
                            <label htmlFor="update-image">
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
                              name="photo"
                              id="update-image"
                            />
                            <Button
                              onClick={handleUploadPhoto}
                              className="w-fit"
                              slot="close"
                            >
                              Upload Photo
                            </Button>
                          </Modal.Footer>
                        </Modal.Dialog>
                      </Modal.Container>
                    </Modal.Backdrop>
                  </Modal>

                  <div>
                    <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900">
                      {data?.name}
                    </h1>
                    <p className="text-slate-500 text-sm sm:text-base mt-0.5">
                      @{data?.username}
                    </p>
                  </div>
                </div>

                <div className="profile-stats grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:w-auto">
                  <div className="profile-stat border border-slate-200/80 px-4 py-3.5 text-center sm:px-7">
                    <div className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                      FOLLOWERS
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                      {data?.followersCount}
                    </div>
                  </div>
                  <div className="profile-stat border border-slate-200/80 px-4 py-3.5 text-center sm:px-7">
                    <div className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                      FOLLOWING
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                      {data?.followingCount}
                    </div>
                  </div>
                  <div className="profile-stat border border-slate-200/80 px-4 py-3.5 text-center sm:px-7">
                    <div className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                      POSTS
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                      {userposts?.length ?? 0}
                    </div>
                  </div>
                  <div className="profile-stat border border-slate-200/80 px-4 py-3.5 text-center sm:px-7">
                    <div className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                      SAVED
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                      {bookmarkedPosts?.length ?? 0}
                    </div>
                  </div>
                </div>
              </div>

              <div className="profile-about mt-7 border-t border-slate-200/70 pt-5">
                <h2 className="mb-3 text-sm font-bold text-slate-900">About</h2>
                <div className="flex flex-col items-start gap-2.5 text-xs text-slate-600 sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    <FaRegEnvelope className="w-4 h-4 text-slate-400" />
                    <span>{data?.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FaUsers className="w-4 h-4 text-slate-400" />
                    <span>Active on Route Posts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-tabs bg-white rounded-xl shadow-xs border border-slate-100 px-3 py-2.5 flex items-center justify-between">
            <div className="profile-tab-group inline-flex items-center rounded-lg bg-[#f1f5f9] p-1">
              <button
                type="button"
                aria-pressed={activeTab === "posts"}
                onClick={() => setActiveTab("posts")}
                className="profile-tab flex items-center gap-2 px-4 py-1.5 font-medium text-xs sm:text-sm"
              >
                <HiOutlineDocumentText className="w-4 h-4" />
                <span>My Posts</span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === "saved"}
                onClick={() => setActiveTab("saved")}
                className="profile-tab flex items-center gap-2 px-4 py-1.5 font-medium text-xs sm:text-sm"
              >
                <FaRegBookmark className="w-3.5 h-3.5" />
                <span>Saved</span>
              </button>
            </div>
          </div>

          {(activeTab === "saved" ? bookmarkedPosts : userposts)?.length ? (
            <div className="mx-auto max-w-6xl space-y-5 px-4 py-6">
              {(activeTab === "saved" ? bookmarkedPosts : userposts)?.map(
                (post: PostType) => (
                  <CardPost key={post._id} post={post} isTopComment={true} />
                ),
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xs border border-slate-100 px-6 py-5">
              <p className="text-xs sm:text-sm text-slate-500">
                {activeTab === "saved"
                  ? "You have no saved posts."
                  : "You have not posted yet."}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

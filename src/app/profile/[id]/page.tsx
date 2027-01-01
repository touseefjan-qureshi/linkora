
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

import {
  ArrowLeft,
  MessageCircle,
  UserRound,
  MapPin,
  Phone,
  Pencil,
  X,
  Save,
  Camera,
  Info,
} from "lucide-react";


import { conversations } from "@/components/chat/chatData";
import Avatar from "@/components/common/Avatar";

const ProfilePage = () => {
  const params = useParams();
  const userId = Number(params.id);

  const user = conversations.find(
    (conversation) => conversation.id === userId
  );

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: user?.name || "",
    about: "",
    phone: "",
    location: "",
    image: "",
  });

  const [savedProfile, setSavedProfile] = useState(profile);

  const handleChange = (
    field: keyof typeof profile,
    value: string
  ) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    handleChange("image", imageUrl);
  };

  const handleSave = () => {
    setSavedProfile(profile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setProfile(savedProfile);
    setIsEditing(false);
  };

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <h1 className="text-xl font-bold text-slate-800">
            User not found
          </h1>

          <Link
            href="/chat"
            className="mt-4 inline-flex items-center gap-2 text-sm text-[#334E70]"
          >
            <ArrowLeft size={17} />
            Back to chats
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F1F5F9] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/chat"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#334E70]"
        >
          <ArrowLeft size={18} />
          Back to chats
        </Link>

        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          {/* Cover */}
          <div className="h-40 bg-gradient-to-r from-[#253247] via-[#334E70] to-slate-500" />

          <div className="px-6 pb-8 sm:px-10">

            {/* Avatar and name */}
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex items-end gap-4">
                <div className="rounded-full border-4 border-white">
                  <Avatar
                    name={profile.name}
                    initials={user.initials}
                    image={profile.image || undefined}
                    color={user.color}
                    size="xl"
                    online={user.online}
                    showStatus
                  />
                </div>

                <div className="pb-1">
                  <h1 className="text-xl font-bold text-slate-900">
                    {profile.name}
                  </h1>

                  <p className="mt-1 text-sm text-slate-500">
                    {user.online ? "Online" : "Offline"}
                  </p>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#253247]"
                >
                  <Pencil size={16} />
                  Edit profile
                </button>
              )}
            </div>

            {/* Profile content */}
            <AnimatePresence mode="wait">
              {isEditing ? (
                <motion.div
                  key="edit"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-10"
                >
                  <h2 className="mb-6 text-lg font-bold text-slate-800">
                    Edit your profile
                  </h2>

                  {/* Image upload */}
                  <div className="mb-6 flex items-center gap-4">
                    <Avatar
                      name={profile.name}
                      initials={user.initials}
                      image={profile.image || undefined}
                      size="xl"
                      color={user.color}
                    />

                    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                      <Camera size={17} />
                      Change photo

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Full name
                      </label>

                      <input
                        value={profile.name}
                        onChange={(e) =>
                          handleChange("name", e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#334E70]"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Phone number
                      </label>

                      <input
                        value={profile.phone}
                        onChange={(e) =>
                          handleChange("phone", e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#334E70]"
                        placeholder="Enter phone number"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        About
                      </label>

                      <textarea
                        rows={4}
                        value={profile.about}
                        onChange={(e) =>
                          handleChange("about", e.target.value)
                        }
                        className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#334E70]"
                        placeholder="Tell people something about yourself..."
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        Location
                      </label>

                      <input
                        value={profile.location}
                        onChange={(e) =>
                          handleChange("location", e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#334E70]"
                        placeholder="Enter your location"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap justify-end gap-3">
                    <button
                      onClick={handleCancel}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <X size={16} />
                      Cancel
                    </button>

                    <button
                      onClick={handleSave}
                      disabled={!profile.name.trim()}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253247] disabled:opacity-50"
                    >
                      <Save size={16} />
                      Save changes
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-10 grid gap-6 md:grid-cols-2"
                >
                  <div className="rounded-2xl border border-slate-200 p-5">
                    <div className="mb-5 flex items-center gap-2">
                      <UserRound size={19} className="text-[#334E70]" />
                      <h2 className="font-semibold text-slate-800">
                        Personal information
                      </h2>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <p className="text-xs text-slate-400">Full name</p>
                        <p className="mt-1 text-sm font-medium text-slate-700">
                          {savedProfile.name}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">About</p>
                        <p className="mt-1 text-sm text-slate-600">
                          {savedProfile.about || "No introduction added yet."}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">Location</p>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
                          <MapPin size={15} />
                          {savedProfile.location || "Not provided"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-5">
                    <div className="mb-5 flex items-center gap-2">
                      <Info size={19} className="text-[#334E70]" />
                      <h2 className="font-semibold text-slate-800">
                        Contact information
                      </h2>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Phone number</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
                        <Phone size={15} />
                        {savedProfile.phone || "Not provided"}
                      </p>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs text-slate-400">Conversation</p>
                      <p className="mt-1 text-sm text-slate-700">
                        {user.message}
                      </p>
                    </div>

                    <Link
                      href="/chat"
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#334E70] px-4 py-3 text-sm font-medium text-white hover:bg-[#253247]"
                    >
                      <MessageCircle size={16} />
                      Back to conversation
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default ProfilePage;

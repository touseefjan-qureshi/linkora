
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

import {
  ArrowLeft,
  UserRound,
  ShieldCheck,
  Bell,
  Palette,
  Lock,
  Info,
  Save,
  Moon,
  Sun,
  Eye,
  EyeOff,
  Monitor,
  Check,
} from "lucide-react";

import Avatar from "@/components/common/Avatar";

const settingsItems = [
  { id: "account", label: "Account", icon: UserRound },
  { id: "privacy", label: "Privacy", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Lock },
  { id: "about", label: "About", icon: Info },
] as const;

type SettingsSection = (typeof settingsItems)[number]["id"];

type User = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
};

const SettingsPage = () => {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("account");

  // Current logged-in user
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [userError, setUserError] = useState("");

  // Editable account information
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [onlineStatus, setOnlineStatus] = useState(true);
  const [lastSeen, setLastSeen] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);

  const [messageNotifications, setMessageNotifications] =
    useState(true);
  const [soundNotifications, setSoundNotifications] =
    useState(true);
  const [desktopNotifications, setDesktopNotifications] =
    useState(false);

  const [theme, setTheme] = useState("light");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  // Fetch the currently logged-in user's information
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        setLoadingUser(true);
        setUserError("");

        const response = await fetch("/api/users/me");

        const data = await response.json();

        if (!response.ok || !data.success || !data.user) {
          throw new Error(data.message || "Unable to load user profile.");
        }

        const currentUser: User = data.user;

        setUser(currentUser);

        setName(
          `${currentUser.firstName} ${currentUser.lastName}`.trim()
        );

        setEmail(currentUser.email);
      } catch (error) {
        console.error("Fetch Current User Error:", error);

        setUserError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoadingUser(false);
      }
    };

    fetchCurrentUser();
  }, []);

  const handleSave = () => {
    // This currently saves only the UI state.
    // A profile update API is required to save changes in MongoDB.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Toggle = ({
    label,
    description,
    checked,
    onChange,
  }: {
    label: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-5 last:border-0">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          {label}
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#334E70]" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  const InputField = ({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    type?: string;
  }) => (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#334E70] focus:ring-2 focus:ring-[#334E70]/10"
      />
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "account":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Account settings
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage your personal account information.
              </p>
            </div>

            {loadingUser ? (
              <p className="text-sm text-slate-500">
                Loading your profile...
              </p>
            ) : userError ? (
              <p className="text-sm text-red-600">
                {userError}
              </p>
            ) : user ? (
              <>
                <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
                  <Avatar
                    name={name}
                    initials={`${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()}
                    size="xl"
                  />

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Linkora account
                    </p>

                    <Link
                      href={`/profile/${user._id}`}
                      className="mt-2 inline-block text-xs font-semibold text-[#334E70] hover:underline"
                    >
                      View profile
                    </Link>
                  </div>
                </div>

                <InputField
                  label="Full name"
                  value={name}
                  onChange={setName}
                  placeholder="Your full name"
                />

                <InputField
                  label="Email address"
                  value={email}
                  onChange={setEmail}
                  placeholder="Your email"
                  type="email"
                />

                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253247]"
                >
                  <Save size={17} />
                  Save account
                </button>
              </>
            ) : null}
          </div>
        );

      case "privacy":
        return (
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Privacy settings
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Control what other users can see.
            </p>

            <div className="mt-5">
              <Toggle
                label="Online status"
                description="Let others know when you are online."
                checked={onlineStatus}
                onChange={setOnlineStatus}
              />

              <Toggle
                label="Last seen"
                description="Allow others to see your last active time."
                checked={lastSeen}
                onChange={setLastSeen}
              />

              <Toggle
                label="Read receipts"
                description="Let others know when you have read their messages."
                checked={readReceipts}
                onChange={setReadReceipts}
              />
            </div>

            <button
              onClick={handleSave}
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253247]"
            >
              <Save size={17} />
              Save privacy
            </button>
          </div>
        );

      case "notifications":
        return (
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Notification settings
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose how Linkora notifies you.
            </p>

            <div className="mt-5">
              <Toggle
                label="Message notifications"
                description="Receive alerts for new messages."
                checked={messageNotifications}
                onChange={setMessageNotifications}
              />

              <Toggle
                label="Notification sounds"
                description="Play a sound when a message arrives."
                checked={soundNotifications}
                onChange={setSoundNotifications}
              />

              <Toggle
                label="Desktop notifications"
                description="Show notifications on your desktop."
                checked={desktopNotifications}
                onChange={setDesktopNotifications}
              />
            </div>

            <button
              onClick={handleSave}
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253247]"
            >
              <Save size={17} />
              Save notifications
            </button>
          </div>
        );

      case "appearance":
        return (
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Appearance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose your preferred interface appearance.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { id: "light", label: "Light", icon: Sun },
                { id: "dark", label: "Dark", icon: Moon },
                { id: "system", label: "System", icon: Monitor },
              ].map((option) => {
                const Icon = option.icon;

                return (
                  <button
                    key={option.id}
                    onClick={() => setTheme(option.id)}
                    className={`rounded-2xl border p-5 text-center transition ${
                      theme === option.id
                        ? "border-[#334E70] bg-slate-50 ring-2 ring-[#334E70]/10"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Icon
                      size={25}
                      className="mx-auto text-[#334E70]"
                    />

                    <p className="mt-3 text-sm font-semibold text-slate-800">
                      {option.label}
                    </p>

                    {theme === option.id && (
                      <Check
                        size={16}
                        className="mx-auto mt-2 text-emerald-600"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleSave}
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253247]"
            >
              <Save size={17} />
              Save appearance
            </button>
          </div>
        );

      case "security":
        return (
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Security settings
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage your account password.
            </p>

            <div className="mt-6 space-y-5">
              {[
                {
                  label: "Current password",
                  value: currentPassword,
                  setter: setCurrentPassword,
                },
                {
                  label: "New password",
                  value: newPassword,
                  setter: setNewPassword,
                },
                {
                  label: "Confirm new password",
                  value: confirmPassword,
                  setter: setConfirmPassword,
                },
              ].map((field) => (
                <div key={field.label}>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={field.value}
                      onChange={(e) => field.setter(e.target.value)}
                      placeholder={field.label}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-[#334E70]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                if (!currentPassword || !newPassword || !confirmPassword) {
                  alert("Please complete all password fields.");
                  return;
                }

                if (newPassword.length < 8) {
                  alert("New password must contain at least 8 characters.");
                  return;
                }

                if (newPassword !== confirmPassword) {
                  alert("New passwords do not match.");
                  return;
                }

                alert("Password UI validation successful. Backend integration is still required.");
              }}
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#334E70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#253247]"
            >
              <Lock size={17} />
              Update password
            </button>
          </div>
        );

      case "about":
        return (
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              About Linkora
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Information about your messaging application.
            </p>

            <div className="mt-6 rounded-2xl bg-slate-50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#253247] text-white">
                  <MessageIcon />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Linkora
                  </h3>
                  <p className="text-xs text-slate-500">
                    Messaging made simple.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Version</span>
                  <span className="font-medium text-slate-800">
                    1.0.0
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Application</span>
                  <span className="font-medium text-slate-800">
                    Linkora Chat
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Status</span>
                  <span className="font-medium text-emerald-600">
                    Development
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <main className="min-h-screen bg-[#F1F5F9] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/chat"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#334E70]"
        >
          <ArrowLeft size={18} />
          Back to chats
        </Link>

        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-900">
            Settings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your Linkora account and preferences.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[250px_1fr]">
          {/* Settings navigation */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-3">
            <div className="mb-4 px-3 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Preferences
              </p>
            </div>

            <nav className="space-y-1">
              {settingsItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                      active
                        ? "bg-[#334E70] text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Settings content */}
          <section className="min-h-[500px] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>

            {saved && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700"
              >
                <Check size={17} />
                Changes saved in this session.
              </motion.div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

const MessageIcon = () => <Bell size={23} />;

export default SettingsPage;

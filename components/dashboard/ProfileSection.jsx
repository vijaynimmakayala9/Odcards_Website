"use client";
import { useStore } from "@/context/Store";
import { field, btn } from "@/lib/utils";
export default function ProfileSection() {
  const s = useStore();
  return (
    <form
      className="max-w-xl space-y-4 rounded-xl bg-white p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget));
        s.patch({
          user: { ...s.user, ...f },
          users: s.users.map((u) =>
            u.email === s.user.email ? { ...u, ...f } : u,
          ),
        });
        s.toast("Profile saved");
      }}
    >
      <h1 className="font-serif text-3xl">My profile</h1>
      <label className="block">
        Name
        <input
          required
          name="name"
          defaultValue={s.user?.name}
          className={field}
        />
      </label>
      <label className="block">
        Email
        <input readOnly value={s.user?.email || ""} className={field} />
      </label>
      <label className="block">
        Phone
        <input
          required
          pattern="[0-9]{10}"
          name="phone"
          defaultValue={s.user?.phone}
          className={field}
        />
      </label>
      <button className={btn}>Save changes</button>
    </form>
  );
}

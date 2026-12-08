"use client";
import { useState } from "react";
import { useStore } from "@/context/Store";
import { field, btn } from "@/lib/utils";
export default function AddressesSection({ select, onSelect }) {
  const s = useStore(),
    [edit, E] = useState(null);
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl">Delivery addresses</h2>
      {s.addresses.map((a) => (
        <div key={a.id} className="rounded-xl bg-white p-5">
          <p className="font-semibold">{a.name}</p>
          <p>{a.address}</p>
          <p>{a.phone}</p>
          <div className="mt-3 flex gap-4 text-sm underline">
            {onSelect && (
              <button onClick={() => onSelect(a.id)}>
                {select === a.id ? "Selected ✓" : "Select address"}
              </button>
            )}
            <button onClick={() => E(a)}>Edit</button>
            <button
              onClick={() => {
                if (confirm("Delete address?"))
                  s.patch({
                    addresses: s.addresses.filter((x) => x.id !== a.id),
                  });
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <button
        className={btn}
        onClick={() => E({ id: "", name: "", address: "", phone: "" })}
      >
        Add address
      </button>
      {edit && (
        <form
          key={edit.id}
          className="space-y-3 rounded-xl bg-white p-5"
          onSubmit={(e) => {
            e.preventDefault();
            const a = {
              ...Object.fromEntries(new FormData(e.currentTarget)),
              id: edit.id || crypto.randomUUID(),
            };
            s.patch({
              addresses: [...s.addresses.filter((x) => x.id !== a.id), a],
            });
            E(null);
          }}
        >
          {["name", "address", "phone"].map((k) => (
            <label key={k} className="block capitalize">
              {k}
              <input
                required
                name={k}
                defaultValue={edit[k]}
                className={field}
              />
            </label>
          ))}
          <button className={btn}>Save address</button>
          <button
            type="button"
            className="ml-3 underline"
            onClick={() => E(null)}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}

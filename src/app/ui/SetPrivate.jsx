"use client";

import { setAccountPrivateById, setAccountPublicById } from "../lib/actions";

export function SetPrivate(user) {
  const setAccountPrivate = async () => {
    await setAccountPrivateById(user.user.id);
  };
  const setAccountPublic = async () => {
    await setAccountPublicById(user.user.id);
  };
  return (
    <>
      <button type="button" onClick={setAccountPrivate}>
        Set account private
      </button>
      <button type="button" onClick={setAccountPublic}>
        Set account public
      </button>
    </>
  );
}

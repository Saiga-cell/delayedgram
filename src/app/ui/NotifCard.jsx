"use client";

import { useEffect, useState } from "react";
import { getNotisByUserId } from "../lib/data";

export function NotifCard(userId) {
  const [notis, setNotis] = useState([]);
  console.log(userId);
  async function getNotis() {
    setNotis(await getNotisByUserId(userId.userId));
  }
  useEffect(() => {
    getNotis();
  }, []);

  return (
    <>
      {notis?.map((noti) => (
        <div key={noti.id}>
          <p>{noti.follower}</p>
        </div>
      ))}
    </>
  );
}

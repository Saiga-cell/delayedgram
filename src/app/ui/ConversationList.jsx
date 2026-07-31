/** biome-ignore-all lint/a11y/noStaticElementInteractions: <explanation> */
/** biome-ignore-all lint/a11y/useKeyWithClickEvents: <explanation> */
"use client";

import { useEffect, useState } from "react";
import { createConversation, sendMessageToConvo } from "../lib/actions";
import {
  getConversationsByUserId,
  getFollowersByUserId,
  getMessagesByConvoId,
  getUserDataById,
} from "../lib/data";
import { supabase } from "../lib/supabaseClient"; // ← Change this
import { GetConversaionIcon } from "./Icons";

export default function ConversationList({ user }) {
  const [conversations, setConversations] = useState([]);
  const [selectedConvo, setSelectedConvo] = useState(null);
  const [showCreateConvo, setShowCreateConvo] = useState(false);
  const [followers, setFollowers] = useState([]);
  const [participants, setParticipants] = useState([{ ...user }]);
  const [messageList, setMessageList] = useState([]);

  const sendMessage = sendMessageToConvo.bind(
    null,
    selectedConvo?.participants[0][0].conversationId,
    user.id
  );

  async function getConversations() {
    setConversations(await getConversationsByUserId(user.id));
  }

  const handleCreateConvo = async () => {
    setShowCreateConvo(!showCreateConvo);
    await createConversation(participants);
    getConversations();
  };

  async function getFollowers() {
    const followerIds = await getFollowersByUserId(user.id);

    const followersData = await Promise.all(
      followerIds?.map(async (follower) => {
        console.log(follower.followerId);
        const users = await getUserDataById(follower.followerId);
        return users;
      })
    );
    console.log(followersData);
    setFollowers(followersData);
  }

  async function selectedConversation(convo) {
    setSelectedConvo(convo);
    setMessageList(await getMessagesByConvoId(convo.participants[0][0].conversationId));
  }

  useEffect(() => {
    getConversations();
  }, []);

  useEffect(() => {
    if (!selectedConvo?.participants?.[0]?.[0]?.conversationId) {
      console.log("No conversationId found, skipping subscription");
      return;
    }

    const conversationId = selectedConvo.participants[0][0].conversationId;
    console.log("Subscribing to conversation:", conversationId);

    const channel = supabase.channel(`messages:${conversationId}`);

    channel
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "Message",
          filter: `conversationId=eq.${conversationId}`,
        },
        (payload) => {
          console.log("✅ Realtime payload received:", payload);
          const newMessage = payload.new;

          if (newMessage) {
            setMessageList((prev) => [...prev, newMessage]);
            console.log("NewMESSAGE: ", newMessage);
          }
        }
      )
      .subscribe((status) => {
        console.log("Subscription status:", status);
      });

    return () => {
      console.log("Unsubscribing from channel");
      supabase.removeChannel(channel);
    };
  }, [selectedConvo]);

  return (
    <div className="grid h-full grid-cols-[1fr_1px_3fr]">
      <div className="flex flex-col p-5">
        <div className="">
          <div className="flex w-full flex-row">
            <h3 className="text-xl">username</h3>
            <button
              type="button"
              className="ml-auto"
              onClick={() => {
                setShowCreateConvo(!showCreateConvo);
                getFollowers();
              }}
            >
              <GetConversaionIcon />
            </button>
            {showCreateConvo && (
              <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50">
                <div className="grid h-140 w-140 grid-rows-[75px_50px_1fr_50px] rounded-2xl bg-[#222329]">
                  <div className="flex w-full flex-row items-center justify-items-center p-3">
                    <h1 className="ml-48 font-semibold text-2xl">New Message</h1>

                    <button
                      type="button"
                      className="ml-auto text-3xl"
                      onClick={() => {
                        setShowCreateConvo(!showCreateConvo);
                      }}
                    >
                      X
                    </button>
                  </div>
                  <div>
                    <input
                      type="text"
                      name="search"
                      placeholder="Search"
                      className="w-full border-y p-2"
                    />
                  </div>
                  <div className="m-2 flex flex-col gap-2">
                    {followers?.map((follower) => (
                      <div
                        key={follower.id}
                        className="flex flex-row gap-2 rounded p-2 hover:bg-gray-500"
                      >
                        <div className="flex w-full flex-col">
                          <p>{follower.username}</p>
                          <p>{`${follower.firstName} ${follower.lastName}`}</p>
                        </div>
                        <div className="flex w-full flex-row items-center justify-items-center">
                          <button
                            type="button"
                            className="ml-auto rounded-2xl bg-[#17218b] p-1 px-2 text-[14px]"
                            onClick={() => {
                              setParticipants((prev) => [...prev, follower]);
                            }}
                          >
                            Add Participant
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-2">
                    <button
                      type="button"
                      onClick={handleCreateConvo}
                      className="w-full rounded-2xl bg-[#17218b] p-2 font-semibold"
                    >
                      Chat
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <form action="">
            <input
              type="text"
              placeholder="Search"
              className="my-3 w-full rounded-3xl bg-[#25282e] p-2 px-3"
            />
          </form>

          <h1 className="text-[18px]">Messages</h1>
          <div className="flex flex-col gap-2">
            {conversations?.map((convo) => (
              <div
                key={convo.id}
                className="flex flex-row"
                onClick={() => {
                  selectedConversation(convo);
                }}
              >
                <div>{/* <Image /> */}</div>
                <div className="flex flex-col">
                  <div>
                    <p>{convo.username}</p>
                  </div>
                  <div>
                    {/* <span className="text-[#808185]">message snippet</span>
                    <span>. time ago unread</span> */}
                  </div>
                </div>
                <div className="ml-auto self-center"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-white border-l"></div>
      {selectedConvo ? (
        <div className="grid grid-rows-[50px_1fr_50px] p-5">
          <div className="mb-auto h-10 w-full">
            <p>{selectedConvo.username}</p>
          </div>

          <div className="flex flex-col gap-2">
            {messageList?.map((message) => (
              <div key={message.id} className="flex flex-col items-center justify-items-center">
                {message.senderId === Number(user.id) ? (
                  <div className="ml-auto rounded-2xl bg-[#4d5bf6] p-2">{message.content}</div>
                ) : (
                  <span className="mr-auto rounded-2xl bg-[#25282e] p-2">{message.content}</span>
                )}
              </div>
            ))}
          </div>

          <form action={sendMessage} className="flex">
            <input
              type="text"
              name="message"
              placeholder="Type message and press Enter to send"
              className="my-5 mt-auto w-full rounded-2xl p-2.5"
            />
            <button type="submit" className="m-2">
              Send
            </button>
          </form>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2">
          <h1 className="text-2xl">Your messages</h1>
          <p className="text-[#808185]">Send private photos and messages to a friend or group.</p>
          <button type="button" className="rounded-xl bg-[#485ef4] p-2 font-semibold text-[14px]">
            Send message
          </button>
        </div>
      )}
    </div>
  );
}

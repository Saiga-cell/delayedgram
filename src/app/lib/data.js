"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../../lib/prisma";

export async function getUserById(username) {
  try {
    const user = await prisma.user.findUnique({
      where: { username: username },
    });
    return user;
  } catch (error) {
    console.error("Failed to get User by id", error);
  }
}

export async function getFollowersCountsByUserId(userId) {
  try {
    const followersCount = await prisma.follower.count({
      where: {
        userId: Number(userId),
      },
    });

    return followersCount;
  } catch (error) {
    console.error("Failed to get number of Followers", error);
  }
}

export async function getFollowingsCountsByUserId(userId) {
  try {
    const followingsCount = await prisma.following.count({
      where: {
        userId: Number(userId),
      },
    });

    return followingsCount;
  } catch (error) {
    console.error("Failed to get number of Follwings", error);
  }
}

export async function getPostsCountsByUserId(userId) {
  try {
    const postCount = await prisma.post.count({
      where: {
        userId: Number(userId),
      },
    });
    return postCount;
  } catch (error) {
    console.error("Failed to get user posts", error);
  }
}

export async function getFollowingByUserId(userId, userProfileId) {
  try {
    const isFollowing = await prisma.following.findFirst({
      where: {
        userId: Number(userId),
        followingId: userProfileId,
      },
    });
    return isFollowing;
  } catch (error) {
    console.error("failed to check if use is followed", error);
  }
}

export async function getIsAccountPrivate(userId) {
  try {
    const isPrivate = await prisma.user.findUnique({
      where: {
        id: Number(userId),
      },
    });
    return isPrivate;
  } catch (error) {
    console.error("Failed to fetch account privacy", error);
  }
}
export async function getIsAccountFollowedById(userId, followedId) {
  try {
    const isFollowing = await prisma.following.findFirst({
      where: {
        userId: Number(userId),
        followingId: followedId,
      },
    });
    return isFollowing;
  } catch (error) {
    console.log(error);
  }
}

export async function getNotisByUserId(userId) {
  try {
    const notis = await prisma.request.findMany({
      where: {
        userId: Number(userId),
      },
    });
    return notis;
  } catch (error) {
    console.error("Failed to get notis", error);
  }
}

export async function checkForRequest(userId, followerId) {
  try {
    const request = await prisma.request.findFirst({
      where: {
        userId: Number(followerId),
        followerId: Number(userId),
      },
    });
    return request;
  } catch (error) {
    console.error("Failed to check for request", error);
  }
}

export async function getConversationsByUserId(loggedUserId) {
  try {
    const userConvos = await prisma.conversationParticipant.findMany({
      where: {
        userId: Number(loggedUserId),
      },
    });
    console.log(userConvos);
    const participants = await Promise.all(
      userConvos.map(async (convo) => {
        console.log(convo);
        const users = await prisma.conversationParticipant.findMany({
          where: {
            conversationId: convo.conversationId,
            NOT: { userId: Number(loggedUserId) },
          },
        });
        return users;
      })
    );

    const participantsData = await Promise.all(
      participants?.map(async ([user]) => {
        console.log("Participant", user.userId);
        const users = await prisma.user.findUnique({
          where: {
            id: user.userId,
          },
        });
        return { ...users, participants };
      })
    );
    console.log(participantsData[0].participants[0][0].conversationId);
    return participantsData;
  } catch (error) {
    console.log(error);
  }
}

export async function getMessagesByConvoId(convoId) {
  try {
    const messages = await prisma.message.findMany({
      where: {
        conversationId: Number(convoId),
      },
    });
    return messages;
  } catch (error) {
    console.error("failed to get messages", error);
  }
  // revalidatePath("/inbox");
}

export async function getFollowersByUserId(userId) {
  try {
    const followers = await prisma.follower.findMany({
      where: {
        userId: Number(userId),
      },
    });
    return followers;
  } catch (error) {
    console.error("Failed to get followers", error);
  }
}

export async function getUserDataById(userId) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(userId) },
    });
    return user;
  } catch (error) {
    console.error("Failed to get User by id", error);
  }
}

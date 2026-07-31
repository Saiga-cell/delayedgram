"use server";

import { createClient } from "@supabase/supabase-js";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { prisma } from "../../../lib/prisma";
import { supabase } from "../lib/supabaseClient"; // ← Change this

const UserSchema = z.object({
  firstName: z.string().min(3).max(35),
  lastName: z.string().min(3).max(35),
  username: z.string().min(3).max(20),
  email: z.email(),
  password: z.string().min(8),
});

export async function createUser(formData) {
  const rawFormData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const validated = UserSchema.safeParse(rawFormData);
  if (!validated.success) {
    console.log(validated.error.issues);
    redirect("/signup");
  }

  if (rawFormData.password !== rawFormData.confirmPassword) {
    console.log("Passwords do not match, Try Again!");
    redirect("/signup");
  }

  const hashedPassword = await bcrypt.hash(rawFormData.password, 10);

  try {
    await prisma.user.create({
      data: {
        firstName: rawFormData.firstName,
        lastName: rawFormData.lastName,
        username: rawFormData.username,
        email: rawFormData.email,
        password: hashedPassword,
        imageURL: "",
      },
    });
    console.log("user created successfully!");
  } catch (error) {
    console.log("failed to create user", error);
    redirect("/signup");
  }
  revalidatePath("/");
  redirect("/");
}

export async function updateUser(id, formData) {
  const rawFormData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  if (rawFormData.password !== rawFormData.confirmPassword) {
    console.log("Passwords do not match");
    return;
  }

  const hashedPassword = await bcrypt.hash(rawFormData.password, 10);
  try {
    await prisma.user.update({
      where: { id: id },
      data: {
        firstName: rawFormData.firstName,
        lastName: rawFormData.lastName,
        username: rawFormData.username,
        email: rawFormData.email,
        password: hashedPassword,
      },
    });
  } catch (error) {
    console.error("Failed to update User", error);
  }
  revalidatePath(`/profile/${rawFormData.username}`);
  // await signOut({ redirectTo: "/" });
  redirect(`/profile/${rawFormData.username}`);
  console.log("Raw Form Data:", rawFormData);
}

export async function authenticate(prevState, formData) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials.";
        default:
          return "Something went wrong.";
      }
    }
    throw error;
  }
}

export async function uploadImage(username, imageUrl) {
  console.log(imageUrl);
  const filePath = `${imageUrl.name}-${Date.now()}`;

  const { error } = await supabase.storage.from("avatars").upload(filePath, imageUrl);

  if (error) {
    console.error("Error uploading image", error.message);
    return null;
  }

  const { data } = await supabase.storage.from("avatars").getPublicUrl(filePath);

  await prisma.user.update({
    where: { username: username },
    data: {
      imageURL: data.publicUrl,
    },
  });

  revalidatePath(`/profile/${username}`);
  // redirect(`/profile/${username}`);

  return { imageURL: data.publicUrl }; // ✅ this was missing
}

export async function uploadPost(userId, username, postUrl, caption) {
  const filePath = `${postUrl[0].name}-${Date.now()}`;

  const { error } = await supabase.storage.from("posts").upload(filePath, postUrl[0]);

  if (error) {
    console.error("Error Posting Image", error.message);
    return null;
  }

  const { data } = await supabase.storage.from("posts").getPublicUrl(filePath);

  await prisma.post.create({
    data: {
      userId: Number(userId),
      caption: caption,
      imageURL: data.publicUrl,
    },
  });

  revalidatePath(`/profile/${username}`);
  // redirect(`/profile/${username}`);
}

export async function findPosts(userId) {
  try {
    const posts = await prisma.post.findMany({
      where: {
        userId: Number(userId),
      },
    });

    // console.log("this is the post: ", posts);
    return posts;
  } catch (error) {
    console.error("Failed to get user posts", error);
  }
}

export async function postComment(postId, userId, comment) {
  try {
    await prisma.comment.create({
      data: {
        postId: postId,
        user: userId,
        content: comment,
      },
    });
  } catch (error) {
    console.error("Failed to post comment", error);
  }
}

export async function getComments(postId) {
  try {
    const comments = await prisma.comment.findMany({
      where: {
        postId: postId,
      },
    });
    return comments;
  } catch (error) {
    console.error("Failed to load comments", error);
  }
}

export async function getAllPosts() {
  try {
    const posts = await prisma.post.findMany();
    return posts;
  } catch (error) {
    console.error("Failed to fetch Posts", error);
  }
}

export async function likePost(postId, username) {
  try {
    await prisma.like.create({
      data: {
        user: username,
        postId: postId,
      },
    });
  } catch (error) {
    console.error("Failed to like post, try again later", error);
  }
}

export async function getLikesByPostId(postId) {
  try {
    const likes = await prisma.like.count({
      where: {
        postId: postId,
      },
    });
    return likes;
  } catch (error) {
    console.error("Failed to get number of likes for post", error);
  }
}

export async function createFollow(userId, followedId) {
  try {
    await prisma.follower.create({
      data: {
        userId,
        followerId: Number(followedId),
      },
    });

    await prisma.following.create({
      data: {
        userId: Number(followedId),
        followingId: userId,
      },
    });
  } catch (error) {
    console.error("failed to create a follow request, try again", error);
  }
}

export async function removeFollow(userId, followedId) {
  const follower = await prisma.follower.findFirst({
    where: {
      followerId: Number(followedId),
      userId: Number(userId),
    },
  });
  await prisma.follower.delete({
    where: {
      id: follower.id,
    },
  });

  const following = await prisma.following.findFirst({
    where: {
      followingId: Number(userId),
      userId: Number(followedId),
    },
  });
  await prisma.following.delete({
    where: {
      id: following.id,
    },
  });
}

export async function setAccountPrivateById(userId) {
  try {
    await prisma.user.update({
      where: {
        id: Number(userId),
      },
      data: {
        isPrivate: true,
      },
    });
  } catch (error) {
    console.error("Failed to set Account Private", error);
  }
}
export async function setAccountPublicById(userId) {
  try {
    await prisma.user.update({
      where: {
        id: Number(userId),
      },
      data: {
        isPrivate: false,
      },
    });
  } catch (error) {
    console.error("Failed to set Account Private", error);
  }
}

export async function createPrivateFollowRequest(profileId, userId, userUsername) {
  try {
    await prisma.request.create({
      data: {
        userId: profileId,
        followerId: Number(userId),
        follower: userUsername,
      },
    });
  } catch (error) {
    console.error("Failed to create a follow request", error);
  }
}

export async function removePrivateFollowRequest(userId, followerId) {
  try {
    const request = await prisma.request.findFirst({
      where: {
        userId: Number(followerId),
        followerId: Number(userId),
      },
    });
    await prisma.request.delete({
      where: {
        id: request.id,
      },
    });
  } catch (error) {
    console.error("Failed to cancel/delete request", error);
  }
}

export async function createConversation(participants) {
  try {
    const convo = await prisma.conversation.create();
    Promise.all(
      participants.map(async (user) => {
        await prisma.conversationParticipant.create({
          data: {
            conversationId: convo.id,
            userId: Number(user.id),
          },
        });
      })
    );
    return convo;
  } catch (error) {
    console.error("Failed to create a conversation, try again", error);
  }
}

export async function sendMessageToConvo(convoId, userId, formData) {
  const rawFormData = {
    message: formData.get("message"),
  };

  console.log("conversationId", convoId);

  try {
    await prisma.message.create({
      data: {
        conversationId: convoId,
        content: rawFormData.message,
        senderId: Number(userId),
      },
    });
  } catch (error) {
    console.error("Failed to send message, try again", error);
  }
}

function supabaseSubscription() {
  const channel = supabase.channel("messages-channel");
  channel.on(
    "postgres_changes",
    { event: "INSERT", schema: "public", table: "message" },
    (payload) => {
      const newMessage = payload.new;
    }
  );
}

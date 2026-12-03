"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSession, destroySession, requireUser } from "@/lib/auth";
import { saveImage } from "@/lib/uploads";
import { extractTags } from "@/lib/tags";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const fail = (path: string, msg: string): never => redirect(`${path}?error=${encodeURIComponent(msg)}`);

export async function signup(fd: FormData) {
  const username = str(fd, "username").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const displayName = str(fd, "displayName") || username;
  if (!/^[a-z0-9_]{3,20}$/.test(username)) fail("/signup", "Username: 3-20 letters, numbers or underscores.");
  if (password.length < 8) fail("/signup", "Password must be at least 8 characters.");
  if (await db.user.findUnique({ where: { username } })) fail("/signup", "That username is taken.");
  const user = await db.user.create({
    data: { username, displayName: displayName.slice(0, 50), passwordHash: await bcrypt.hash(password, 10) },
  });
  await createSession(user.id);
  redirect("/");
}

export async function login(fd: FormData) {
  const user = await db.user.findUnique({ where: { username: str(fd, "username").toLowerCase() } });
  const ok = user && (await bcrypt.compare(String(fd.get("password") ?? ""), user.passwordHash));
  if (!user || !ok) fail("/login", "Wrong username or password.");
  await createSession(user!.id);
  redirect("/");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}

export async function createPost(fd: FormData) {
  const user = await requireUser();
  const body = str(fd, "body").slice(0, 2000);
  if (!body) fail("/new", "Write something first.");
  let image: string | null = null;
  try {
    image = await saveImage(fd.get("image"));
  } catch (e) {
    fail("/new", (e as Error).message);
  }
  const tags = extractTags(body, str(fd, "tags"));
  const post = await db.post.create({
    data: {
      body,
      image,
      authorId: user.id,
      tags: { connectOrCreate: tags.map((name) => ({ where: { name }, create: { name } })) },
    },
  });
  redirect(`/post/${post.id}`);
}

export async function deletePost(fd: FormData) {
  const user = await requireUser();
  await db.post.deleteMany({ where: { id: str(fd, "postId"), authorId: user.id } });
  redirect("/");
}

export async function addComment(fd: FormData) {
  const user = await requireUser();
  const postId = str(fd, "postId");
  const body = str(fd, "body").slice(0, 1000);
  if (body && (await db.post.findUnique({ where: { id: postId } }))) {
    await db.comment.create({ data: { body, postId, authorId: user.id } });
  }
  revalidatePath(`/post/${postId}`);
}

export async function toggleLike(fd: FormData) {
  const user = await requireUser();
  const postId = str(fd, "postId");
  const key = { userId_postId: { userId: user.id, postId } };
  if (await db.like.findUnique({ where: key })) await db.like.delete({ where: key });
  else if (await db.post.findUnique({ where: { id: postId } })) await db.like.create({ data: { userId: user.id, postId } });
  revalidatePath("/", "layout");
}

export async function toggleFollow(fd: FormData) {
  const user = await requireUser();
  const followingId = str(fd, "userId");
  if (followingId === user.id) return;
  const key = { followerId_followingId: { followerId: user.id, followingId } };
  if (await db.follow.findUnique({ where: key })) await db.follow.delete({ where: key });
  else if (await db.user.findUnique({ where: { id: followingId } })) await db.follow.create({ data: { followerId: user.id, followingId } });
  revalidatePath("/", "layout");
}

export async function updateProfile(fd: FormData) {
  const user = await requireUser();
  let avatar: string | null = null;
  try {
    avatar = await saveImage(fd.get("avatar"));
  } catch (e) {
    fail(`/u/${user.username}`, (e as Error).message);
  }
  await db.user.update({
    where: { id: user.id },
    data: {
      displayName: str(fd, "displayName").slice(0, 50) || user.username,
      bio: str(fd, "bio").slice(0, 300),
      location: str(fd, "location").slice(0, 60),
      growing: str(fd, "growing").slice(0, 80),
      ...(avatar ? { avatar } : {}),
    },
  });
  revalidatePath("/", "layout");
  redirect(`/u/${user.username}`);
}

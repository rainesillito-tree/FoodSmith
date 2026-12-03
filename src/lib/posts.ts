import { db } from "./db";

export const postInclude = (viewerId?: string) => ({
  author: true,
  tags: true,
  _count: { select: { likes: true, comments: true } },
  likes: { where: { userId: viewerId ?? "" }, select: { userId: true } },
});

export async function listPosts(where: object, viewerId?: string) {
  return db.post.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 50,
    include: postInclude(viewerId),
  });
}

export type PostWithMeta = Awaited<ReturnType<typeof listPosts>>[number];

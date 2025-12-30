import { prisma } from '../../prisma';
import type { FastifyRequest, FastifyReply } from 'fastify';
import type { PostCreateInput } from '../../generated/prisma/internal/prismaNamespace';

export async function getPosts(req: FastifyRequest, res: FastifyReply) {

    const posts = await prisma.post.findMany({
        where: {
            published: true,
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return posts;
}

export async function createPost(data: PostCreateInput) {
    const { title, content, author, published = true } = data;

    const post = await prisma.post.create({
        data: {
            title,
            content,
            author,
            published
        }
    })

    return post;
}

export async function getPostById(postId: number) {
    return prisma.post.findUnique({
        where: {
            postId: postId,
        },
    });
}

export async function updatePost(postId: number, data: PostCreateInput) {
    return prisma.post.update({
        where: {
            postId: postId,
        },
        data,
    });
}

export async function deletePost(postId: number) {
    return prisma.post.delete({
        where: {
            postId: postId,
        },
    });
}
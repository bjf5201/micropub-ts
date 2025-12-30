import type { FastifyRequest, FastifyReply } from 'fastify';

import {
    getPosts,
    //createPost,
    // getPostById
} from './posts.service'

export async function getAllPostsHandler(req: FastifyRequest, res: FastifyReply) {
    try {
        const posts = await getPosts(req, res);
        return res.status(200).send(posts);
    } catch (err: any) {
        req.log.error('Error getting posts:', err);
        res.code(500).send({ error: 'Failed to get posts' });
    }
}

//export async function createPostHandler(req: FastifyRequest, res: FastifyReply) //{
//    try {
//        const post = await createPost(req.body);
//        return res.status(201).send(post);
//    } catch (err) {
//        req.log.error('Error creating post:', err as Error);
//        res.code(500).send({ error: 'Failed to create post.' });
//    }
//}
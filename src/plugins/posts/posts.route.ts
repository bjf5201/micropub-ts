import type { FastifyInstance } from 'fastify';
import {
    //createPostSchema,
    getAllPostsSchema
} from './posts.schema'
import {
    getAllPostsHandler,
    //createPostHandler
} from './posts.controller';

async function postRoutes(fastify: FastifyInstance): Promise<void> {
    fastify.get('/', { schema: getAllPostsSchema }, getAllPostsHandler);

    //fastify.post('/', { schema: createPostSchema }, createPostHandler);
}

export { postRoutes };
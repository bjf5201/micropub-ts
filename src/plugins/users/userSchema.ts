import { postSchema } from '../posts/posts.schema';

const userSchema = {
    type: 'object',
    properties: {
        id: { type: 'string', format: 'uuid' },
        name: { type: 'string' },
        email: { type: 'string' },
        posts: { type: [postSchema] },
    }
}

export { userSchema };
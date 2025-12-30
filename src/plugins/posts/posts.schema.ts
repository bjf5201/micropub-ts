const postSchema = {
    type: 'object',
    properties: {
        id: { type: 'string', format: 'uuid' },
        title: { type: 'string', },
        content: { type: 'string' },
        author: { type: 'string' },
        authorId: { type: 'string', format: 'uuid' },
        published: { type: 'boolean' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' }
    }
};

const createPostSchema = {
    body: {
        type: 'object',
        required: ['title', 'content', 'authorId'],
        properties: {
            title: {
                type: 'string',
                minLength: 3,
                maxLength: 100
            },
            content: {
                type: 'string',
                minLength: 10
            },
            authorId: {
                type: 'number'
            },
            published: {
                type: 'boolean',
                default: false
            }
        },
        additionalProperties: false
    },
    response: {
        201: postSchema
    }
};

const getAllPostsSchema = {
    queryString: {
        type: 'object',
        properties: {
            published: { type: 'boolean' }
        }
    },
    response: {
        200: {
            type: 'array',
            items: postSchema
        }
    }
};

const getPostSchema = {
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: {
                type: 'string',
                format: 'uuid'
            }
        }
    },
    response: {
        200: postSchema,
        404: {
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};

const updatePostSchema = {
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: { type: 'string', format: 'uuid'}
        }
    },
    body: {
        type: 'object',
        required: ['title', 'content'],
        properties: {
            title: {
                type: 'string',
                minLength: 3,
                maxLength: 10
            },
            content: {
                type: 'string',
                minLength: 10
            },
            published: {
                type: 'boolean'
            }
        },
        additionalProperties: false
    },
    response: {
        200: postSchema,
        404: {
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};

const deletePostSchema = {
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: {
                type: 'string',
                format: 'uuid'
            }
        }
    },
    response: {
        204: {
            type: 'null'
        },
        404: {
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};


export {
    postSchema,
    createPostSchema,
    getAllPostsSchema,
    getPostSchema,
    updatePostSchema,
    deletePostSchema
};
import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { testConnection } from './prisma';

// Create fastify instance
const fastify = Fastify({
    // pretty-printed logger for dev
    logger: {
        transport: {
            target: 'pino-pretty',
            options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname'
            }
        }
    }
});

// Register plugins
fastify.register(cors);

// Root route
fastify.get('/', async (request, reply) => {
    return { message: 'Welcome to the micropub API' };
});

// Start server
const start = async () => {
    try {
        // test database connection before starting the server
        const dbConnected = await testConnection();
        if ( !dbConnected ) {
            throw new Error('Failed to connect to the database');
        }
        await fastify.listen({ port: 3000, host: '0.0.0.0' });
        console.log('Server listening at port 3000')
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};


start();
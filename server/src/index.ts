import Fastify from 'fastify';
import cors from '@fastify/cors';
import {applicationRoutes} from "./routes/application.routes.js";

const app = Fastify({
    logger: true
});

await app.register(cors, {
    origin: [
        'http://localhost:3000',
        process.env.FRONTEND_URL,
    ].filter((origin): origin is string => Boolean(origin)),
});

app.register(applicationRoutes, {
    prefix: '/api',
});

const port = Number(process.env.PORT) || 3001;

// Run the server!
app.listen({port, host: '0.0.0.0'}, function (err, address) {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    console.log(`server on ${address}`);
    // Server is now listening on ${address}
});
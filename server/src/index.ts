import dotenv from 'dotenv';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import {routes} from "./routes/index.js";

dotenv.config({path: '.env'});


const app = Fastify({
    logger: true
});

await app.register(cors, {
    origin: process.env.FRONTEND_URL
});

app.register(routes);

const port = Number(process.env.PORT);

// Run the server!
app.listen({port, host: '0.0.0.0'}, function (err, address) {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    console.log(`server on ${address}`);
    // Server is now listening on ${address}
});
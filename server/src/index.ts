import Fastify from 'fastify';
import {applicationRoutes} from "./routes/application.routes";

const app = Fastify({
    logger: true
});

app.register(applicationRoutes, {
    prefix: '/api',
});

// Run the server!
app.listen({port: 3001}, function (err, address) {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    console.log(`server on ${address}`);
    // Server is now listening on ${address}
});
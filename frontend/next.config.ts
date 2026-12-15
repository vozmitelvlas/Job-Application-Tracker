import type {NextConfig} from "next";
import path from 'node:path';


const nextConfig: NextConfig = {
    reactCompiler: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'www.google.com',
                pathname: '/s2/favicons',
            },
        ],
    },
    output: "standalone",
    outputFileTracingRoot: path.resolve(process.cwd(), '..'),
};

export default nextConfig;

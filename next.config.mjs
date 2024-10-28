/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack(config, { isServer }) {
        // Disable source maps conditionally based on the environment variable
        if (process.env.NEXT_DISABLE_SOURCE_MAPS) {
            config.devtool = false; // Disable source maps
        }
        return config;
    },
};

export default nextConfig;

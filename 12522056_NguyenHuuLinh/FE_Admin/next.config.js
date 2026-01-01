module.exports = {
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: 'http://172.20.10.11:3001/api/:path*' // API server thật
            }
        ];
    }
};

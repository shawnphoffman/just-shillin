module.exports = {
	reactCompiler: true,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'media.zencastr.com',
				port: '',
				pathname: '/image-files/**',
			},
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
			},
			{
				protocol: 'https',
				hostname: 'storage.googleapis.com',
				port: '',
				pathname: '/goodpods-images-bucket/**',
			},
		],
	},
	async redirects() {
		return [
			{
				// shawn.justshillin.com exists only as an ATProto handle (see app/.well-known/atproto-did).
				// Everything else on that host goes to the real site.
				source: '/:path((?!\\.well-known/).*)',
				has: [{ type: 'host', value: 'shawn.justshillin.com' }],
				destination: 'https://justshillin.com/:path',
				permanent: false,
			},
			{
				source: '/studio',
				destination: 'https://pod-content-studio.vercel.app/studio',
				permanent: false,
			},
			{
				source: '/refresh',
				destination: '/api/revalidate/episodes',
				permanent: true,
			},
		]
	},
	// This is sanity-related
	// logging: {
	// 	fetches: {
	// 		fullUrl: true,
	// 	},
	// },
}

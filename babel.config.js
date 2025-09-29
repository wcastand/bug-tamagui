// config.babel.js

module.exports = (api) => {
	api.cache(true)
	return {
		plugins: [
			[
				"@tamagui/babel-plugin",
				{
					components: ["@tamagui/core"],
					config: "./src/tamagui/tamagui.config.ts",
					disableExtraction: process.env.NODE_ENV === "development",
					logTimings: false,
				},
			],
		],
		presets: [
			[
				"babel-preset-expo",
				{
					lazyImports: true,
				},
			],
		],
	}
}

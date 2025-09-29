import { createTokens } from "@tamagui/core"

export const light = {
	black: "#040600",

	blue50: "#fbfdff",
	blue100: "#f0f9ff",
	blue200: "#e4f5ff",
	blue300: "#d9f1ff",
	blue400: "#cdedff",
	blue500: "#C2E9FF",
	blue600: "#9bbacc",
	blue700: "#748b99",
	blue800: "#4d5d66",
	blue900: "#262e32",

	brightgreen50: "#fefefd",
	brightgreen100: "#fafcf6",
	brightgreen200: "#f6fbef",
	brightgreen300: "#f3f9e8",
	brightgreen400: "#eff7e1",
	brightgreen500: "#ECF6DB",
	brightgreen600: "#bcc4af",
	brightgreen700: "#8d9383",
	brightgreen800: "#5e6257",
	brightgreen900: "#2f312b",

	gray100: "#F9F9F9",
	gray200: "#E1E1E1",
	gray300: "#C9C9C9",
	gray400: "#B1B1B1",
	gray500: "#999999",
	gray600: "#818181",
	gray700: "#696969",
	gray800: "#515151",
	gray900: "#212121",

	green50: "#fcfef7",
	green100: "#f3fedc",
	green200: "#e9fdc0",
	green300: "#e0fca5",
	green400: "#d6fb89",
	green500: "#CDFB6E",
	green600: "#a4c858",
	green700: "#7b9642",
	green800: "#52642c",
	green900: "#283215",

	// OLD
	impact1: "#49A1B2",
	impact2: "#5B5176",
	impact3: "#B6F8AB",
	// END OLD

	lemon50: "#fefef7",
	lemon100: "#fbfcda",
	lemon200: "#f8f9bd",
	lemon300: "#f5f7a0",
	lemon400: "#f2f583",
	lemon500: "#F0F367",
	lemon600: "#c0c252",
	lemon700: "#90913d",
	lemon800: "#606129",
	lemon900: "#2f3014",

	olive50: "#f6f6f5",
	olive100: "#d4d7cf",
	olive200: "#b3b7aa",
	olive300: "#919884",
	olive400: "#70785f",
	olive500: "#4F593A",
	olive600: "#3f472e",
	olive700: "#2f3522",
	olive800: "#1f2317",
	olive900: "#0f110b",

	orange50: "#fffbf6",
	orange100: "#ffedd8",
	orange200: "#ffdfb9",
	orange300: "#ffd19b",
	orange400: "#ffc37c",
	orange500: "#FFB55E",
	orange600: "#cc904b",
	orange700: "#996c38",
	orange800: "#664825",
	orange900: "#322412",

	red50: "#fef7f8",
	red100: "#fedce1",
	red200: "#fdc0ca",
	red300: "#fca5b3",
	red400: "#fb899c",
	red500: "#fb6e86",
	red600: "#c8586b",
	red700: "#964250",
	red800: "#642c35",
	red900: "#32151a",

	transparent: "transparent",
	white: "#FFFFFF",
}

export const dark = {
	black: "#FFFFFF",

	blue50: "#262e32",
	blue100: "#4d5d66",
	blue200: "#748b99",
	blue300: "#9bbacc",
	blue400: "#C2E9FF",
	blue500: "#cdedff",
	blue600: "#d9f1ff",
	blue700: "#e4f5ff",
	blue800: "#f0f9ff",
	blue900: "#fbfdff",

	brightgreen50: "#2f312b",
	brightgreen100: "#5e6257",
	brightgreen200: "#8d9383",
	brightgreen300: "#bcc4af",
	brightgreen400: "#ECF6DB",
	brightgreen500: "#eff7e1",
	brightgreen600: "#f3f9e8",
	brightgreen700: "#f6fbef",
	brightgreen800: "#fafcf6",
	brightgreen900: "#fefefd",

	gray100: "#212121",
	gray200: "#515151",
	gray300: "#696969",
	gray400: "#818181",
	gray500: "#999999",
	gray600: "#B1B1B1",
	gray700: "#C9C9C9",
	gray800: "#E1E1E1",
	gray900: "#F9F9F9",

	green50: "#283215",
	green100: "#52642c",
	green200: "#7b9642",
	green300: "#a4c858",
	green400: "#CDFB6E",
	green500: "#d6fb89",
	green600: "#e0fca5",
	green700: "#e9fdc0",
	green800: "#f3fedc",
	green900: "#fcfef7",

	// OLD,
	impact1: "#49A1B2",
	impact2: "#5B5176",
	impact3: "#B6F8AB",
	// END OLD

	lemon50: "#2f3014",
	lemon100: "#606129",
	lemon200: "#90913d",
	lemon300: "#c0c252",
	lemon400: "#F0F367",
	lemon500: "#f2f583",
	lemon600: "#f5f7a0",
	lemon700: "#f8f9bd",
	lemon800: "#fbfcda",
	lemon900: "#fefef7",

	olive50: "#0f110b",
	olive100: "#1f2317",
	olive200: "#2f3522",
	olive300: "#3f472e",
	olive400: "#4F593A",
	olive500: "#70785f",
	olive600: "#919884",
	olive700: "#b3b7aa",
	olive800: "#d4d7cf",
	olive900: "#f6f6f5",

	orange50: "#322412",
	orange100: "#664825",
	orange200: "#996c38",
	orange300: "#cc904b",
	orange400: "#FFB55E",
	orange500: "#ffc37c",
	orange600: "#ffd19b",
	orange700: "#ffdfb9",
	orange800: "#ffedd8",
	orange900: "#fffbf6",

	red50: "#32151a",
	red100: "#642c35",
	red200: "#964250",
	red300: "#c8586b",
	red400: "#fb6e86",
	red500: "#fb899c",
	red600: "#fca5b3",
	red700: "#fdc0ca",
	red800: "#fedce1",
	red900: "#fef7f8",

	transparent: "transparent",
	white: "#040600",
}

export const size = {
	0: 0,
	0.5: 4,
	0.25: 2,
	1: 8,
	1.5: 12,
	2: 16,
	2.5: 20,
	3: 24,
	4: 32,
	5: 40,
	6: 48,
	7: 56,
	8: 64,
	9: 72,
	10: 80,
	true: 16,
}

type SizeKeys = keyof typeof size
type SpaceKeys = `-${Exclude<SizeKeys, "none" | "true">}` | SizeKeys

/**
 * Contains duplicated tokens from `size` in addition to the negative version of most of them
 */
const space: Record<SpaceKeys, number> = Object.fromEntries(
	Object.entries(size).flatMap(([key, value]) => {
		const entries = [[key, value]]
		// Don't add the negative value of those two keys
		if (!["none", "true", "0"].includes(key)) entries.unshift([`-${key}`, -value])
		return entries
	}),
)

export const tokens = createTokens({
	color: light,
	radius: {
		0: 0,
		0.5: 4,
		0.25: 2,
		1: 8,
		2: 16,
		3: 24,
		4: 32,
		5: 40,
		6: 48,
		7: 56,
		8: 64,
		9: 72,
		10: 80,

		none: 0,
		old_lightRounded: 12,
		old_rounded: 24,
		old_superLightRounded: 4,
	},
	size,
	space,
})

export type ColorTokens = `\$${keyof typeof light}`
export type SizeTokens = `\$${SizeKeys}`
export type SpaceTokens = `\$${SpaceKeys}`

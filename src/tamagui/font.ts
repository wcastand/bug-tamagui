import { createFont } from "@tamagui/core"

export const instrumentSansFont = createFont({
	face: {
		400: {
			italic: "InstrumentSans-Italic",
			normal: "InstrumentSans-Regular",
		},
		500: {
			italic: "InstrumentSans-MediumItalic",
			normal: "InstrumentSans-Medium",
		},
		600: {
			italic: "InstrumentSans-SemiBoldItalic",
			normal: "InstrumentSans-SemiBold",
		},
		700: {
			italic: "InstrumentSans-BoldItalic",
			normal: "InstrumentSans-Bold",
		},
	},
	family: "InstrumentSans",
	letterSpacing: { 1: 0 },
	lineHeight: {
		0: 10 * 1.5,
		1: 14 * 1.5,
		2: 16 * 1.5,
		3: 18 * 1.3,
		4: 20 * 1.3,
		5: 24 * 1.3,
		6: 30 * 1.15,
		7: 36 * 1.15,
		8: 48 * 1.15,
	},
	size: { 0: 10, 1: 14, 2: 16, 3: 18, 4: 20, 5: 24, 6: 30, 7: 36, 8: 48 },
	weight: { bold: 700, md: 500, regular: 400, "semi-bold": 600 },
})

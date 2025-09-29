import { createAnimations } from "@tamagui/animations-moti"
import type { CreateTamaguiProps } from "@tamagui/core"
import { createTamagui } from "@tamagui/core"
import { shorthands } from "@tamagui/shorthands"
import { instrumentSansFont } from "./font"
import { dark, light, tokens } from "./tokens"

export const tamaguiConfig = createTamagui({
	animations: createAnimations({
		fast: {
			damping: 20,
			mass: 1.2,
			stiffness: 250,
			type: "spring",
		},
		medium: {
			damping: 10,
			mass: 0.9,
			stiffness: 100,
			type: "spring",
		},
		slow: {
			damping: 20,
			stiffness: 60,
			type: "spring",
		},
	}),
	fonts: { body: instrumentSansFont, heading: instrumentSansFont },
	settings: {
		allowedStyleValues: "somewhat-strict",
		autocompleteSpecificTokens: true,
	},
	shorthands,
	themes: { dark, light },
	tokens,
} satisfies CreateTamaguiProps)

export default tamaguiConfig
export type AppConfig = typeof tamaguiConfig
export type BaseTheme = typeof light

declare module "@tamagui/core" {
	interface TamaguiCustomConfig extends AppConfig {}
}

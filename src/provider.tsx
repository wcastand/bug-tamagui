import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native"
import { tamaguiConfig } from "@tamagui-config/tamagui.config"
import { dark, light } from "@tamagui-config/tokens"
import { TamaguiProvider } from "@tamagui/core"
import { type PropsWithChildren, useMemo } from "react"
import { useColorScheme } from "react-native"

export const DSProvider = ({ children }: PropsWithChildren) => {
	const scheme = useColorScheme()
	const isLightOrUndefined = !scheme || scheme === "light"
	const white = isLightOrUndefined ? light.white : dark.white
	const MyTheme = useMemo(
		() =>
			isLightOrUndefined
				? {
						...DefaultTheme,
						colors: {
							...DefaultTheme.colors,
							background: white,
						},
					}
				: {
						...DarkTheme,
						colors: {
							...DarkTheme.colors,
							background: white,
						},
					},
		[isLightOrUndefined],
	)

	return (
		<TamaguiProvider config={tamaguiConfig} defaultTheme={scheme ?? "light"}>
			<ThemeProvider value={MyTheme}>{children}</ThemeProvider>
		</TamaguiProvider>
	)
}

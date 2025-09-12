const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Remove "svg" from assetExts
config.resolver.assetExts = config.resolver.assetExts.filter((ext) => ext !== "svg");

// Add "svg" to sourceExts
config.resolver.sourceExts = [...config.resolver.sourceExts, "svg"];

// Add the SVG transformer
config.transformer.babelTransformerPath = require.resolve("react-native-svg-transformer");

// Wrap with NativeWind
module.exports = withNativeWind(config, { input: "./app/globals.css" });

module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    // Vega Module Resolver Preset (VMRP): at bundle time it swaps a bare upstream
    // import (e.g. `react-native-svg`, INCLUDING transitive imports from a lib
    // like @fortawesome/react-native-fontawesome) for its Vega-ported native
    // equivalent `@amazon-devices/react-native-svg`. Without this, the bundle
    // ships UPSTREAM react-native-svg whose native components (RNSVGPath,
    // RNSVGCircle, ...) aren't registered on Vega -> redbox "requireNativeComponent:
    // RNSVGPath was not found in the UIManager" and nothing draws. Requires BOTH
    // the upstream pkg AND the @amazon-devices/* port at matching versions (see
    // dependencies); logs "Mapped react-native-svg to @amazon-devices/react-native-svg@...".
    // (The expo vega template has the same preset for expo-* ports.)
    'module:@amazon-devices/kepler-module-resolver-preset',
  ],
  // Vega pins Metro 0.76.9, whose metro-react-native-babel-preset predates
  // class-private-fields/methods support. Libraries that ship `#private` syntax
  // (e.g. @tanstack/query-core, react-native-audio-api, lru-cache) then fail to
  // bundle with: "Class private methods are not enabled. Please add
  // `@babel/plugin-transform-private-methods`". Fire OS doesn't hit this — it
  // uses the newer @react-native/babel-preset, which already enables these. Add
  // the three private-syntax transforms explicitly (all present transitively in
  // node_modules) so `#private` libs bundle on Vega instead of being marked
  // incompatible by our toolchain.
  // `@babel/plugin-transform-export-namespace-from` for the same reason: the old
  // preset doesn't transform `export * as ns from '...'`, so libs using it (e.g.
  // @react-native-blossom-ui/dates) fail with "Export namespace should be first
  // transformed by `@babel/plugin-transform-export-namespace-from`".
  plugins: [
    '@babel/plugin-transform-class-properties',
    '@babel/plugin-transform-private-methods',
    '@babel/plugin-transform-private-property-in-object',
    '@babel/plugin-transform-export-namespace-from',
    // react-native-reanimated's babel plugin MUST be listed last. Required by
    // @react-navigation/drawer. Pinned to reanimated 2.1.0 to EXACTLY match the
    // @amazon-devices/keplerscript-react-native-reanimated port's alias target —
    // VMRP only swaps on an exact version match (3.5.4 was skipped → SIGABRT).
    'react-native-reanimated/plugin',
  ],
};

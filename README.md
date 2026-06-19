# React Navigation on Fire OS **and** Vega

A **React Navigation** app — drawer + material top tabs — running on both Amazon TV
platforms: **Fire OS** (Android-based) and **Vega** (Amazon's Kepler OS). One app
exercises most of the family at once:

- `@react-navigation/native` (container)
- `@react-navigation/drawer` (outer drawer)
- `@react-navigation/material-top-tabs` (inner tabs)
- `@react-navigation/devtools`, plus transitive `core` / `routers` / `elements`
- `react-native-screens`, `react-native-safe-area-context`,
  `react-native-gesture-handler`, `react-native-reanimated`

| | Fire OS | Vega |
|---|---|---|
| **Tabs** | ![FOS tabs](docs/fireos-tabs.png) | ![Vega tabs](docs/vegaos-tabs.png) |
| **Drawer open** | ![FOS drawer](docs/fireos-drawer.png) | ![Vega drawer](docs/vegaos-drawer.png) |

## Why the demo differs per platform

Unlike the icons/charts demos, the two `App.tsx` files are **not** identical:

- **Fire OS** uses **react-navigation v7** (latest).
- **Vega** uses **react-navigation v6**, because the `@amazon-devices/react-navigation__*`
  native ports target v6 (`@react-navigation/native@6.1.9`, `drawer@6.6.5`, etc.). The
  navigator API is the same for what this demo uses, so the code is nearly identical — only
  the pinned versions differ.

## Fire OS (Android)

Standard bare React Native; all the native modules compile via Gradle.

```bash
cd fireos
npm install --legacy-peer-deps
cd android && ./gradlew assembleRelease
adb install -r app/build/outputs/apk/release/app-release.apk
```

> The committed build targets `armeabi-v7a` (the test stick is 32-bit). reanimated
> compiles its `.so` from source, so for a 64-bit device set
> `reactNativeArchitectures=arm64-v8a` (or both) in `android/gradle.properties`.

## Vega (Kepler)

Vega needs the VMRP preset, the v6 `@amazon-devices/react-navigation__*` ports, and a
**Release** build. The subtle part is **reanimated** (the drawer depends on it):

- The drawer port peer-depends on **`@amazon-devices/keplerscript-react-native-reanimated`**
  (Kepler's own reanimated fork), whose VMRP alias target is
  **`react-native-reanimated@2.1.0`** — so upstream reanimated must be pinned to **exactly
  2.1.0**. VMRP only swaps an import on an *exact* version match.
- ⚠️ A wrong pin (e.g. `3.5.4`) does **not** fail the build — VMRP silently logs
  `Skipped react-native-reanimated, Version Mismatch!` and ships the unmapped upstream JS,
  which then crashes at runtime (`SIGABRT` in `installCoreFunctions`). Always grep the
  build log for `Skipped ... Version Mismatch` after a Vega build.
- material-top-tabs renders via `react-native-tab-view`'s `PanResponderAdapter`, so it does
  **not** need `react-native-pager-view` (which has no Vega port).

```bash
cd vegaos
npm install --legacy-peer-deps
npx react-native build-vega --build-type Release
# install + launch the aarch64 .vpkg with `vega device install-app` / `launch-app`
```

A correct Vega build log shows
`Mapped react-native-reanimated to @amazon-devices/keplerscript-react-native-reanimated@2.1.0`
and `Mapped @react-navigation/drawer to @amazon-devices/react-navigation__drawer@6.6.5`.

## Key versions

| Library | Fire OS | Vega |
|---|---|---|
| @react-navigation/* | v7 | v6 (6.1.9 / drawer 6.6.5) |
| react-native-reanimated | ^3.16 | **2.1.0** (exact, for VMRP) |
| react-native-screens | ~4.4 | 3.25.0 |
| react-native-gesture-handler | ~2.21 | 2.13.0 |

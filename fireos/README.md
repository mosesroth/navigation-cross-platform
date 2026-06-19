# Fire OS build (react-navigation v7)

See the [top-level README](../README.md). Fire OS (bare RN) app — `npm install --legacy-peer-deps`, then `cd android && ./gradlew assembleRelease`.

Note: built for `armeabi-v7a` (the test stick is 32-bit). For a 64-bit device set `reactNativeArchitectures=arm64-v8a` (or both) in `android/gradle.properties`.

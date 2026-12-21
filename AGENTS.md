# SportWatch File Operations ReferenceApp

SportWatch reference app for the `@system.file` module. One scrolling page has a card per operation: move, copy, delete, list, get info, check access, create and remove a directory, write and read text, write an array buffer. Every result appears in an overlay message. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `entry/src/main/config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, FA model). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | HarmonyOS 5.1.1(19) target, 4.0.0(10) compatible (`build-profile.json5`) |
| System modules | `@system.file`, `@system.app` |
| Permissions | None: all files are in the app's own storage |
| Tested on | SportWatch devices listed in the README: Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/js/MainAbility/pages/index/index.js` | All file calls, the URIs in `data`, test file setup |
| `entry/src/main/js/MainAbility/pages/index/index.hml` | `list` with one `list-item` card per operation, plus the message overlay |
| `entry/src/main/js/MainAbility/pages/index/index.css` | Styles |
| `entry/src/main/config.json` | App and module config: bundle name, device type, page list |

## How the file calls work

- All paths use `internal://app/`, the app's private folder. The URIs are fixed in `data`; the page has no text input.
- Calls are asynchronous with `success` and `fail(data, code)` callbacks. Wait for `success` before using a file or folder in the next call.
- `initializeFileSystem()` recreates the test files on every launch. It starts all calls at once and counts failures as completed, so its success message does not prove that the files exist.
- Move and Delete remove their source file, so a second tap fails until the app restarts.
- Write Text uses `test.txt` and Read Text uses `text.txt`: they are different files.
- Check Access looks for `internal://app/test`, which exists only after Write Buffer has run.
- `readArrayBuffer()` exists in `index.js` but has no button.

## Build and run

1. Open the repository root in DevEco Studio 5.1.1 or later (`modelVersion` in `hvigor/hvigor-config.json5`) and let it sync.
2. Signing: `signingConfigs` in `build-profile.json5` is empty on purpose. Use File > Project Structure > Signing Configs, or a manual profile with the watch UDID.
3. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools.
4. Run on the SportWatch emulator or a physical watch: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).

## Conventions

- Lite JS only: no `@kit.*` imports and no ArkUI components. Imports are `@system.file` and `@system.app`.
- Show results through `showToastMessage(message, type)`; lite JS pages here do not use a system toast.
- README and project titles use title case for every word: "How To ...", not "How to ...".
- Write "SportWatch" in this repo, not "Lite Wearable". Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", never "HarmonyOS NEXT" or "Harmony OS".
- The first line of `README.md` is the catalog index note; keep it first.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.

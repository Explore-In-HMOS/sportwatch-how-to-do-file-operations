> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).
>
> **Catalog:** See this project with related samples on the [catalog website](https://explore-in-hmos.github.io/projects/sportwatch-how-to-do-file-operations/), or [browse all samples](https://explore-in-hmos.github.io/). New here? Read the [introduction article](https://medium.com/huawei-developers/600-open-source-samples-for-building-harmonyos-apps-24bbb370caf6).

# SportWatch File Operations ReferenceApp

This HarmonyOS SportWatch application demonstrates file and directory operations using the `@system.file` module.
It provides a user-friendly interface to perform common file system tasks such as moving, copying, deleting, reading,
and writing files, as well as creating and removing directories.

# Preview

<div>
    <img src="screenshots/preview_01.png" width="24%"/>
    <img src="screenshots/preview_02.png" width="24%"/>
    <img src="screenshots/preview_03.png" width="24%"/>
    <img src="screenshots/preview_03.png" width="24%"/>
</div>

# Use Cases

- Move, copy, and delete files
- Create and remove directories (with recursive options)
- Read and write text and binary (array buffer) data
- List files in a directory
- Check file or directory access
- Display operation results via toast notifications
- Initialize test files and folders on app launch

# Technology

## Stack

- **Language**: JavaScript (HarmonyOS SportWatch)
- **IDE**: Huawei DevEco Studio 5.1.1.840
- **APIs Used**:
    - [`@system.file`](https://developer.huawei.com/consumer/en/doc/harmonyos-references/js-apis-system-storage)
    - [`@system.app`](https://developer.huawei.com/consumer/en/doc/harmonyos-references/js-apis-system-app)

## Diagrams - Process

1. On launch, the app initializes the file system with test files and directories.
2. Users can perform operations via the UI:
    - File operations: move, copy, delete
    - Directory operations: list, create, remove
    - File info and access checks
    - Text and buffer read/write
3. Each action triggers a toast message with the result.

# Directory Structure

```
└───MainAbility
    │   app.js
    │
    ├───pages
    │   └───index
    │           index.css
    │           index.hml
    │           index.js
```

# Constraints and Restrictions

## Supported Devices

- Huawei Sport (Lite) Watch GT 4/5/6
- Huawei Sport (Lite) GT4/5 Pro
- Huawei Sport (Lite) Fit 3/4
- Huawei Sport (Lite) D2
- Huawei Sport (Lite) Ultimate

# LICENSE

**SportWatch File Operations ReferenceApp** is distributed under the terms of the MIT License. See
the [LICENSE](LICENSE) file for more information.
/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search` command */
  export type Search = ExtensionPreferences & {
  /** Max History Items - Maximum number of search history items to keep (default: 20) */
  "maxHistoryItems": string,
  /** Default Open Mode - How to open search results by default */
  "defaultOpenMode": "default" | "new-tab" | "new-window"
}
  /** Preferences accessible in the `quick-search` command */
  export type QuickSearch = ExtensionPreferences & {
  /** Max History Items - Maximum number of search history items to keep (default: 20) */
  "maxHistoryItems": string,
  /** Default Open Mode - How to open search results by default */
  "defaultOpenMode": "default" | "new-tab" | "new-window"
}
}

declare namespace Arguments {
  /** Arguments passed to the `search` command */
  export type Search = {}
  /** Arguments passed to the `quick-search` command */
  export type QuickSearch = {
  /** Search query */
  "query": string
}
}


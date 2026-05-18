/**
 * @amlplugins/zoom-rooms
 *
 * Thin namespaced re-export of the native @zoom/rest-api SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Zoom Rooms REST API — room locations, devices, controllers, calendar integration, ZR-CSAPI.
 */

import * as _sdk from "@zoom/rest-api";
export * from "@zoom/rest-api";
export { _sdk as sdk };
export default _sdk;

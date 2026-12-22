"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fromJSON = fromJSON;
exports.fromJSONTyped = fromJSONTyped;
exports.toJSON = toJSON;
function fromJSON(json) {
    return json == null ? json : { file: json.file };
}
function fromJSONTyped(json, _ignoreDiscriminator) {
    return fromJSON(json);
}
function toJSON(value) {
    return value == null ? value : { file: value.file };
}

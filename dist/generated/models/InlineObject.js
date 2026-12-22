"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InlineObjectToJSON = exports.InlineObjectFromJSONTyped = exports.InlineObjectFromJSON = void 0;
var legacyAttachment_1 = require("../../legacyAttachment");
Object.defineProperty(exports, "InlineObjectFromJSON", { enumerable: true, get: function () { return legacyAttachment_1.fromJSON; } });
Object.defineProperty(exports, "InlineObjectFromJSONTyped", { enumerable: true, get: function () { return legacyAttachment_1.fromJSONTyped; } });
Object.defineProperty(exports, "InlineObjectToJSON", { enumerable: true, get: function () { return legacyAttachment_1.toJSON; } });

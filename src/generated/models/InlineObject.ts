/** @deprecated Pass file directly to uploadMultipartForm. */
export type InlineObject = { file: Blob };
export {
  fromJSON as InlineObjectFromJSON,
  fromJSONTyped as InlineObjectFromJSONTyped,
  toJSON as InlineObjectToJSON,
} from '../../legacyAttachment';

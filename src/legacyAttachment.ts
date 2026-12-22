// Compatibility for the file wrappers exported before uploadMultipartForm
// accepted a Blob directly. These converters are not used to send the upload.
type AttachmentFile = { file: Blob };

export function fromJSON(json: any): AttachmentFile {
  return json == null ? json : { file: json.file };
}

export function fromJSONTyped(
  json: any,
  _ignoreDiscriminator: boolean
): AttachmentFile {
  return fromJSON(json);
}

export function toJSON(value?: AttachmentFile | null): any {
  return value == null ? value : { file: value.file };
}

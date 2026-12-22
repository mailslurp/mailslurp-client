'use strict';

const fs = require('node:fs');
const root = 'src/generated';

function replaceOnce(path, pattern, replacement) {
  const source = fs.readFileSync(path, 'utf8');
  const updated = source.replace(pattern, replacement);
  if (source === updated) {
    throw new Error(
      `Unexpected generated code in ${path}. Check ${pattern} before publishing.`
    );
  }
  fs.writeFileSync(path, updated);
}

// Generator 5.2.1 assumes URLSearchParams exists even for requests without a body.
replaceOnce(
  `${root}/runtime.ts`,
  'context.body instanceof URLSearchParams',
  '(typeof URLSearchParams !== "undefined" && $&)'
);

// Older generators numbered this file wrapper by position in the entire spec.
// Keep the historical names local to this operation. Never infer new aliases
// from the position of an unrelated anonymous schema.
const legacy = ['6', '4', '3', '2', '1', ''];
const api = `${root}/apis/AttachmentControllerApi.ts`;
const fields = legacy
  .map(
    (n) => `
  /** @deprecated Pass file directly to uploadMultipartForm. */
  inlineObject${n}?: {file: Blob};
`
  )
  .join('');
replaceOnce(
  api,
  /export interface UploadMultipartFormRequest \{\s*file: Blob;/,
  `export interface UploadMultipartFormRequest { file?: Blob; ${fields}`
);
const fallback = legacy
  .map((n) => `requestParameters.inlineObject${n}?.file`)
  .join(' ?? ');
replaceOnce(
  api,
  /(async uploadMultipartFormRaw\([^{]+\{)/,
  `$1
  if (requestParameters.file == null) {
    requestParameters = { ...requestParameters, file: ${fallback} };
  }`
);

// Preserve model imports and JSON helpers, including direct module imports.
for (const n of legacy) {
  const name = `InlineObject${n}`;
  fs.writeFileSync(
    `${root}/models/${name}.ts`,
    `
    /** @deprecated Pass file directly to uploadMultipartForm. */
    export type ${name} = { file: Blob };
    export {
      fromJSON as ${name}FromJSON,
      fromJSONTyped as ${name}FromJSONTyped,
      toJSON as ${name}ToJSON,
    } from '../../legacyAttachment';
  `,
    { flag: 'wx' }
  );
  fs.appendFileSync(
    `${root}/models/index.ts`,
    `\nexport * from './${name}';\n`
  );
}

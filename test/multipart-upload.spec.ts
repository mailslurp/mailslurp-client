import {
  AttachmentControllerApi,
  Configuration,
  InlineObject6,
  InlineObject6FromJSON,
  InlineObject6FromJSONTyped,
  InlineObject6ToJSON,
  UploadMultipartFormRequest,
} from '../dist';

describe('multipart attachment compatibility', () => {
  const file = new Blob([new Uint8Array([0, 17, 255, 128])], {
    type: 'application/octet-stream',
  });
  const legacy: InlineObject6 = { file };
  const requests: UploadMultipartFormRequest[] = [
    { file },
    { inlineObject6: legacy },
    { inlineObject4: legacy },
    { inlineObject3: legacy },
    { inlineObject2: legacy },
    { inlineObject1: legacy },
    { inlineObject: legacy },
    { file, inlineObject6: { file: new Blob(['ignored']) } },
  ];
  for (const input of requests) {
    test(
      'sends file bytes using ' + Object.keys(input).join(' and '),
      async () => {
        const api = new AttachmentControllerApi(
          new Configuration({
            basePath: 'https://example.invalid',
            fetchApi: async (url, init) => {
              const request = new Request(url, init);
              expect(request.method).toBe('POST');
              expect(request.url).toBe(
                'https://example.invalid/attachments/multipart?filename=test.bin'
              );
              expect(request.headers.get('content-type')).toMatch(
                /^multipart\/form-data; boundary=/
              );
              const form = await request.formData();
              expect(form.getAll('file')).toHaveLength(1);
              const uploaded = form.get('file') as Blob;
              expect(uploaded.type).toEqual(file.type);
              expect(await uploaded.arrayBuffer()).toEqual(
                await file.arrayBuffer()
              );
              return Response.json(['attachment-id'], { status: 201 });
            },
          })
        );
        await expect(
          api.uploadMultipartForm({ ...input, filename: 'test.bin' })
        ).resolves.toEqual(['attachment-id']);
      }
    );
  }

  test('keeps the old model helpers available', () => {
    expect(InlineObject6FromJSON(legacy).file).toBe(file);
    expect(InlineObject6FromJSONTyped(legacy, true).file).toBe(file);
    expect(InlineObject6ToJSON(legacy).file).toBe(file);
  });

  test('rejects a missing file before sending a request', async () => {
    await expect(
      new AttachmentControllerApi().uploadMultipartFormRaw({})
    ).rejects.toMatchObject({ name: 'RequiredError', field: 'file' });
  });
});

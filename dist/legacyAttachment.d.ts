type AttachmentFile = {
    file: Blob;
};
export declare function fromJSON(json: any): AttachmentFile;
export declare function fromJSONTyped(json: any, _ignoreDiscriminator: boolean): AttachmentFile;
export declare function toJSON(value?: AttachmentFile | null): any;
export {};

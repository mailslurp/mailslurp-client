# Changelog
## [17.8.0]
- Use `attachmentController.uploadMultipartForm({ file })` to upload a Blob as multipart form data. Earlier `inlineObject` file wrappers and their numbered variants remain available for compatibility.
- Remove MCP transport and OAuth protocol endpoints from the generated client. MCP clients still use the same URLs.
- Keep Auth V2, prepaid checks and the public inbox placement result claim in the admin SDK only. SCIM and the other inbox placement methods remain available.
- Restore support for runtimes without `URLSearchParams` after SDK regeneration.

## [17.7.0]
- Throw `MailSlurpApiError` for API errors from both convenience methods and controllers. It is a real `Error` whose `message` is the API's explanation (for example an upgrade-required limit), so test runners print the reason instead of `[object Object]` or a bare `Response`.
- Controller errors keep the Response members earlier versions threw (`status`, `statusText`, `ok`, `headers`, `url`, `text()`, `json()`, `blob()`, `arrayBuffer()`, `formData()`, `clone()`), and `response` is the original `Response`. Code that checks `e instanceof Response` should use `e.response` instead.
- Convenience methods keep every field of the API error body (`message`, `errorCode`, `messageLabel`) on the thrown error, as before.

## [17.5.0]
- Forward the documented `fetchApi` override to every generated controller.
- Guard `URLSearchParams` access so JSON requests continue to work on legacy Node.js runtimes.
- Verify the packed package with both CommonJS `require` and native ESM named imports.
- Document portable named imports for CommonJS, native ESM, and TypeScript consumers.

## [15.12.0]
- Add account info endpoints

## [15.10.0]
- Replace isomophic fetch with cross fetch and polyfill.
- Remove security issues in node modules.

## [15.0.2]
- Add graphql changes to README.

## [15.0.0]
- Change method signature of controllers to use a single request parameter instead of many individual parameters.

## [14.0.0]
- Add before and since parameters to paginated methods. Parameter count and order has changed for some non-single-parameter functions like `waitForLatestEmail`. Will migrate to all single parameter functions in a later version.

## [10.2.0]
- add more alias methods

## [10.1.3]
- Alter README
- Add replyTo method on emailController
- Add AliasController

## [10.0.0]
- Add sent email controllers and export all api endpoints

## [8.8.0]
- Add mail server endpoints to base client

## [8.7.x]
### Added aliases
- Create email aliases that can hide your email address and act as inbox proxies.

## [7.0.x]
### Added
- Export swagger generated client for better type support. Expose more functionality added to API include webhooks, templates, contacts, groups and more.

## [6.7.0]
### Added
- Add new controllers and tests. Add pagination support

## [6.6.0]
### Added
- Bump underlying swagger dependency to 6.0.0

## [6.4.1]
### Added
- Domain delete endpoints
### Fixed
- Fix bug in custom domain creation

## [6.4.0]
### Added
- Enable custom domains

## [6.3.0]
### Added
- Enable email templating

## [6.2.0]
### Added
- Enable attribution

## [6.1.0]
### Added
- Upload endpoints made public

## [6.0.0]
### Added
- Human-readable exceptions

## [5.*]
### Added
- New endpoints 

## [4.1.2]
### Added
- New dependency on a rebuilt swagger library
- MIT license

## [3.0.17]
### Added
- Bulk operation endpoints
- Raw email endpoints
- Non-breaking

## [3.0.16]
### Added
- Changelog
- More examples
- Descriptions for README
- Non-breaking

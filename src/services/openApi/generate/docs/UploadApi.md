# UploadApi

All URIs are relative to _http://localhost_

| Method                                                        | HTTP request             | Description                                     |
| ------------------------------------------------------------- | ------------------------ | ----------------------------------------------- |
| [**deleteImage**](UploadApi.md#deleteimage)                   | **DELETE** /upload/{key} | Delete image (Admin/Super Admin only)           |
| [**uploadMultipleImages**](UploadApi.md#uploadmultipleimages) | **POST** /upload/images  | Upload multiple images (Admin/Super Admin only) |
| [**uploadSingleImage**](UploadApi.md#uploadsingleimage)       | **POST** /upload/image   | Upload single image (Admin/Super Admin only)    |

## deleteImage

> DeleteImage200Response deleteImage(key)

Delete image (Admin/Super Admin only)

Delete an image from Cloudflare R2 by its key.

### Example

```ts
import { Configuration, UploadApi } from ''
import type { DeleteImageRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new UploadApi(config)

  const body = {
    // string | Image key/filename to delete
    key: key_example,
  } satisfies DeleteImageRequest

  try {
    const data = await api.deleteImage(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name    | Type     | Description                  | Notes                     |
| ------- | -------- | ---------------------------- | ------------------------- |
| **key** | `string` | Image key/filename to delete | [Defaults to `undefined`] |

### Return type

[**DeleteImage200Response**](DeleteImage200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Image deleted successfully           | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## uploadMultipleImages

> UploadMultipleImages201Response uploadMultipleImages(files)

Upload multiple images (Admin/Super Admin only)

Upload multiple images to Cloudflare R2 (max 10). All images will be automatically resized to 1000x1000 and converted to JPEG format with 80% quality for optimal file size and quality. Only ADMIN and SUPER_ADMIN can upload.

### Example

```ts
import { Configuration, UploadApi } from ''
import type { UploadMultipleImagesRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new UploadApi(config)

  const body = {
    // Array<Blob> | Image files (jpg, jpeg, png, gif, webp) - Max 10MB each, max 10 files. Will be resized to 1000x1000 and converted to JPEG format.
    files: /path/ot / file.txt,
  } satisfies UploadMultipleImagesRequest

  try {
    const data = await api.uploadMultipleImages(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name      | Type          | Description                                                                                                                       | Notes |
| --------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----- |
| **files** | `Array<Blob>` | Image files (jpg, jpeg, png, gif, webp) - Max 10MB each, max 10 files. Will be resized to 1000x1000 and converted to JPEG format. |       |

### Return type

[**UploadMultipleImages201Response**](UploadMultipleImages201Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                          | Response headers |
| ----------- | ---------------------------------------------------- | ---------------- |
| **201**     | Images uploaded successfully                         | -                |
| **400**     | Bad request - Invalid file type or no files provided | -                |
| **401**     | Unauthorized                                         | -                |
| **403**     | Forbidden - Admin only                               | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## uploadSingleImage

> UploadSingleImage201Response uploadSingleImage(file)

Upload single image (Admin/Super Admin only)

Upload a single image to Cloudflare R2. Image will be automatically resized to 1000x1000 and converted to JPEG format with 80% quality for optimal file size and quality. Only ADMIN and SUPER_ADMIN can upload.

### Example

```ts
import { Configuration, UploadApi } from ''
import type { UploadSingleImageRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new UploadApi(config)

  const body = {
    // Blob | Image file (jpg, jpeg, png, gif, webp) - Max 10MB. Will be resized to 1000x1000 and converted to JPEG format.
    file: BINARY_DATA_HERE,
  } satisfies UploadSingleImageRequest

  try {
    const data = await api.uploadSingleImage(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name     | Type   | Description                                                                                                   | Notes                     |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------- | ------------------------- |
| **file** | `Blob` | Image file (jpg, jpeg, png, gif, webp) - Max 10MB. Will be resized to 1000x1000 and converted to JPEG format. | [Defaults to `undefined`] |

### Return type

[**UploadSingleImage201Response**](UploadSingleImage201Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                         | Response headers |
| ----------- | --------------------------------------------------- | ---------------- |
| **201**     | Image uploaded successfully                         | -                |
| **400**     | Bad request - Invalid file type or no file provided | -                |
| **401**     | Unauthorized                                        | -                |
| **403**     | Forbidden - Admin only                              | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

# TagsApi

All URIs are relative to _http://localhost_

| Method                                  | HTTP request          | Description                             |
| --------------------------------------- | --------------------- | --------------------------------------- |
| [**createTag**](TagsApi.md#createtag)   | **POST** /tags        | Create new tag (Admin/Super Admin only) |
| [**deleteTag**](TagsApi.md#deletetag)   | **DELETE** /tags/{id} | Delete tag (Admin/Super Admin only)     |
| [**getAllTags**](TagsApi.md#getalltags) | **GET** /tags         | Get all tags (Login required)           |
| [**getTagById**](TagsApi.md#gettagbyid) | **GET** /tags/{id}    | Get tag by ID (Login required)          |
| [**updateTag**](TagsApi.md#updatetag)   | **PATCH** /tags/{id}  | Update tag (Admin/Super Admin only)     |

## createTag

> TagSingleResponseDto createTag(createTagDto)

Create new tag (Admin/Super Admin only)

### Example

```ts
import {
  Configuration,
  TagsApi,
} from '';
import type { CreateTagRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new TagsApi(config);

  const body = {
    // CreateTagDto
    createTagDto: ...,
  } satisfies CreateTagRequest;

  try {
    const data = await api.createTag(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name             | Type                            | Description | Notes |
| ---------------- | ------------------------------- | ----------- | ----- |
| **createTagDto** | [CreateTagDto](CreateTagDto.md) |             |       |

### Return type

[**TagSingleResponseDto**](TagSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **201**     | Tag created successfully             | -                |
| **400**     | Tag already exists                   | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## deleteTag

> DeleteTag200Response deleteTag(id)

Delete tag (Admin/Super Admin only)

Deletes tag and removes it from all products

### Example

```ts
import { Configuration, TagsApi } from ''
import type { DeleteTagRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new TagsApi(config)

  const body = {
    // string | Tag ID
    id: id_example,
  } satisfies DeleteTagRequest

  try {
    const data = await api.deleteTag(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name   | Type     | Description | Notes                     |
| ------ | -------- | ----------- | ------------------------- |
| **id** | `string` | Tag ID      | [Defaults to `undefined`] |

### Return type

[**DeleteTag200Response**](DeleteTag200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Tag deleted successfully             | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |
| **404**     | Tag not found                        | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getAllTags

> TagListResponseDto getAllTags()

Get all tags (Login required)

Get all tags with access control: - ADMIN/SUPER_ADMIN: Can see all tags - BUYER: Can only see tags associated with products in their allowed categories (productsAllow) - SALER: Cannot access tags

### Example

```ts
import { Configuration, TagsApi } from ''
import type { GetAllTagsRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new TagsApi(config)

  try {
    const data = await api.getAllTags()
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**TagListResponseDto**](TagListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                            | Response headers |
| ----------- | -------------------------------------- | ---------------- |
| **200**     | Tags list                              | -                |
| **401**     | Unauthorized                           | -                |
| **403**     | Forbidden - Sellers cannot access tags | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getTagById

> TagSingleResponseDto getTagById(id)

Get tag by ID (Login required)

Get tag details with access control: - ADMIN/SUPER_ADMIN: Can view any tag - BUYER: Can only view tags associated with products in their allowed categories - SALER: Cannot access tags

### Example

```ts
import { Configuration, TagsApi } from ''
import type { GetTagByIdRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new TagsApi(config)

  const body = {
    // number | Tag ID
    id: 8.14,
  } satisfies GetTagByIdRequest

  try {
    const data = await api.getTagById(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name   | Type     | Description | Notes                     |
| ------ | -------- | ----------- | ------------------------- |
| **id** | `number` | Tag ID      | [Defaults to `undefined`] |

### Return type

[**TagSingleResponseDto**](TagSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Tag details                       | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - No access to this tag | -                |
| **404**     | Tag not found                     | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateTag

> TagSingleResponseDto updateTag(id, updateTagDto)

Update tag (Admin/Super Admin only)

### Example

```ts
import {
  Configuration,
  TagsApi,
} from '';
import type { UpdateTagRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new TagsApi(config);

  const body = {
    // string | Tag ID
    id: id_example,
    // UpdateTagDto
    updateTagDto: ...,
  } satisfies UpdateTagRequest;

  try {
    const data = await api.updateTag(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name             | Type                            | Description | Notes                     |
| ---------------- | ------------------------------- | ----------- | ------------------------- |
| **id**           | `string`                        | Tag ID      | [Defaults to `undefined`] |
| **updateTagDto** | [UpdateTagDto](UpdateTagDto.md) |             |                           |

### Return type

[**TagSingleResponseDto**](TagSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Tag updated successfully             | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |
| **404**     | Tag not found                        | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

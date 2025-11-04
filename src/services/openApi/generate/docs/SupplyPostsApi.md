# SupplyPostsApi

All URIs are relative to _http://localhost_

| Method                                                             | HTTP request                       | Description                                         |
| ------------------------------------------------------------------ | ---------------------------------- | --------------------------------------------------- |
| [**createSupplyPost**](SupplyPostsApi.md#createsupplypost)         | **POST** /supply-posts             | Create supply request post (Admin/Super Admin only) |
| [**deleteSupplyPost**](SupplyPostsApi.md#deletesupplypost)         | **DELETE** /supply-posts/{id}      | Delete supply post (Admin/Super Admin only)         |
| [**getSupplyPostById**](SupplyPostsApi.md#getsupplypostbyid)       | **GET** /supply-posts/{id}         | Get supply post by ID (Admin/Seller only)           |
| [**searchSupplyPosts**](SupplyPostsApi.md#searchsupplyposts)       | **GET** /supply-posts/search       | Search supply posts (Admin/Seller only)             |
| [**toggleLikeSupplyPost**](SupplyPostsApi.md#togglelikesupplypost) | **POST** /supply-posts/toggle-like | Toggle like on supply post (Seller only)            |
| [**updateSupplyPost**](SupplyPostsApi.md#updatesupplypost)         | **PATCH** /supply-posts/{id}       | Update supply post (Admin/Super Admin only)         |

## createSupplyPost

> SupplyPostSingleResponseDto createSupplyPost(createSupplyPostDto)

Create supply request post (Admin/Super Admin only)

Create a new supply request post to list items needed from suppliers. - Posts are visible to SALER users - BUYER users cannot see these posts - Description is stored in both HTML format (for display) and plain text (for search)

### Example

```ts
import {
  Configuration,
  SupplyPostsApi,
} from '';
import type { CreateSupplyPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SupplyPostsApi(config);

  const body = {
    // CreateSupplyPostDto
    createSupplyPostDto: ...,
  } satisfies CreateSupplyPostRequest;

  try {
    const data = await api.createSupplyPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                    | Type                                          | Description | Notes |
| ----------------------- | --------------------------------------------- | ----------- | ----- |
| **createSupplyPostDto** | [CreateSupplyPostDto](CreateSupplyPostDto.md) |             |       |

### Return type

[**SupplyPostSingleResponseDto**](SupplyPostSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **201**     | Supply post created successfully  | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## deleteSupplyPost

> DeleteSupplyPost200Response deleteSupplyPost(id)

Delete supply post (Admin/Super Admin only)

Permanently delete a supply post and all its likes

### Example

```ts
import { Configuration, SupplyPostsApi } from ''
import type { DeleteSupplyPostRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new SupplyPostsApi(config)

  const body = {
    // number | Supply post ID
    id: 8.14,
  } satisfies DeleteSupplyPostRequest

  try {
    const data = await api.deleteSupplyPost(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name   | Type     | Description    | Notes                     |
| ------ | -------- | -------------- | ------------------------- |
| **id** | `number` | Supply post ID | [Defaults to `undefined`] |

### Return type

[**DeleteSupplyPost200Response**](DeleteSupplyPost200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Supply post deleted successfully  | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |
| **404**     | Supply post not found             | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getSupplyPostById

> SupplyPostSingleResponseDto getSupplyPostById(id)

Get supply post by ID (Admin/Seller only)

Get detailed information about a specific supply request post with like status

### Example

```ts
import { Configuration, SupplyPostsApi } from ''
import type { GetSupplyPostByIdRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new SupplyPostsApi(config)

  const body = {
    // number | Supply post ID
    id: 8.14,
  } satisfies GetSupplyPostByIdRequest

  try {
    const data = await api.getSupplyPostById(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name   | Type     | Description    | Notes                     |
| ------ | -------- | -------------- | ------------------------- |
| **id** | `number` | Supply post ID | [Defaults to `undefined`] |

### Return type

[**SupplyPostSingleResponseDto**](SupplyPostSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                        | Response headers |
| ----------- | ---------------------------------- | ---------------- |
| **200**     | Supply post retrieved successfully | -                |
| **401**     | Unauthorized                       | -                |
| **403**     | Forbidden - Buyers cannot access   | -                |
| **404**     | Supply post not found              | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## searchSupplyPosts

> SupplyPostListResponseDto searchSupplyPosts(keyword, status, page, limit)

Search supply posts (Admin/Seller only)

Search and filter supply request posts: - **ADMIN/SUPER_ADMIN**: Can see all posts and filter by status (ACTIVE, INACTIVE, CLOSED) - **SALER**: Can only see ACTIVE posts (no status filter available) - **BUYER**: Cannot access this endpoint - Search by keyword in title and description (plain text)

### Example

```ts
import { Configuration, SupplyPostsApi } from ''
import type { SearchSupplyPostsRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new SupplyPostsApi(config)

  const body = {
    // string | Search in title and description (optional)
    keyword: electronic,
    // 'ACTIVE' | 'INACTIVE' | 'CLOSED' | Filter by status (Admin only) (optional)
    status: status_example,
    // number | Page number (optional)
    page: 1,
    // number | Items per page (optional)
    limit: 20,
  } satisfies SearchSupplyPostsRequest

  try {
    const data = await api.searchSupplyPosts(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name        | Type                           | Description                     | Notes                                                                 |
| ----------- | ------------------------------ | ------------------------------- | --------------------------------------------------------------------- |
| **keyword** | `string`                       | Search in title and description | [Optional] [Defaults to `undefined`]                                  |
| **status**  | `ACTIVE`, `INACTIVE`, `CLOSED` | Filter by status (Admin only)   | [Optional] [Defaults to `undefined`] [Enum: ACTIVE, INACTIVE, CLOSED] |
| **page**    | `number`                       | Page number                     | [Optional] [Defaults to `1`]                                          |
| **limit**   | `number`                       | Items per page                  | [Optional] [Defaults to `20`]                                         |

### Return type

[**SupplyPostListResponseDto**](SupplyPostListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                         | Response headers |
| ----------- | ----------------------------------- | ---------------- |
| **200**     | Supply posts retrieved successfully | -                |
| **401**     | Unauthorized                        | -                |
| **403**     | Forbidden - Buyers cannot access    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## toggleLikeSupplyPost

> ToggleLikeResponseDto toggleLikeSupplyPost(toggleLikeDto)

Toggle like on supply post (Seller only)

Like or unlike a supply post (toggle functionality): - If post is already liked → Unlike it (returns liked: false) - If post is not liked → Like it (returns liked: true) - Only SALER can like posts

### Example

```ts
import {
  Configuration,
  SupplyPostsApi,
} from '';
import type { ToggleLikeSupplyPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SupplyPostsApi(config);

  const body = {
    // ToggleLikeDto
    toggleLikeDto: ...,
  } satisfies ToggleLikeSupplyPostRequest;

  try {
    const data = await api.toggleLikeSupplyPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name              | Type                              | Description | Notes |
| ----------------- | --------------------------------- | ----------- | ----- |
| **toggleLikeDto** | [ToggleLikeDto](ToggleLikeDto.md) |             |       |

### Return type

[**ToggleLikeResponseDto**](ToggleLikeResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Like toggled successfully         | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Only sellers can like | -                |
| **404**     | Supply post not found             | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateSupplyPost

> SupplyPostSingleResponseDto updateSupplyPost(id, updateSupplyPostDto)

Update supply post (Admin/Super Admin only)

Update supply post details including status. - Admin can hide posts by setting status to INACTIVE or CLOSED - All fields are optional

### Example

```ts
import {
  Configuration,
  SupplyPostsApi,
} from '';
import type { UpdateSupplyPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new SupplyPostsApi(config);

  const body = {
    // number | Supply post ID
    id: 8.14,
    // UpdateSupplyPostDto
    updateSupplyPostDto: ...,
  } satisfies UpdateSupplyPostRequest;

  try {
    const data = await api.updateSupplyPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                    | Type                                          | Description    | Notes                     |
| ----------------------- | --------------------------------------------- | -------------- | ------------------------- |
| **id**                  | `number`                                      | Supply post ID | [Defaults to `undefined`] |
| **updateSupplyPostDto** | [UpdateSupplyPostDto](UpdateSupplyPostDto.md) |                |                           |

### Return type

[**SupplyPostSingleResponseDto**](SupplyPostSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Supply post updated successfully  | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |
| **404**     | Supply post not found             | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

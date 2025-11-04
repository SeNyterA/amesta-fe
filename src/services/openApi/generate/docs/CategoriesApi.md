# CategoriesApi

All URIs are relative to _http://localhost_

| Method                                                    | HTTP request                | Description                                  |
| --------------------------------------------------------- | --------------------------- | -------------------------------------------- |
| [**createCategory**](CategoriesApi.md#createcategory)     | **POST** /categories        | Create new category (Admin/Super Admin only) |
| [**deleteCategory**](CategoriesApi.md#deletecategory)     | **DELETE** /categories/{id} | Delete category (Admin/Super Admin only)     |
| [**getAllCategories**](CategoriesApi.md#getallcategories) | **GET** /categories         | Get all categories (Public access)           |
| [**getCategoryById**](CategoriesApi.md#getcategorybyid)   | **GET** /categories/{id}    | Get category by ID (Public access)           |
| [**updateCategory**](CategoriesApi.md#updatecategory)     | **PATCH** /categories/{id}  | Update category (Admin/Super Admin only)     |

## createCategory

> CategorySingleResponseDto createCategory(createCategoryDto)

Create new category (Admin/Super Admin only)

### Example

```ts
import {
  Configuration,
  CategoriesApi,
} from '';
import type { CreateCategoryRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CategoriesApi(config);

  const body = {
    // CreateCategoryDto
    createCategoryDto: ...,
  } satisfies CreateCategoryRequest;

  try {
    const data = await api.createCategory(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                  | Type                                      | Description | Notes |
| --------------------- | ----------------------------------------- | ----------- | ----- |
| **createCategoryDto** | [CreateCategoryDto](CreateCategoryDto.md) |             |       |

### Return type

[**CategorySingleResponseDto**](CategorySingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                 | Response headers |
| ----------- | ------------------------------------------- | ---------------- |
| **201**     | Category created successfully               | -                |
| **400**     | Category already exists or parent not found | -                |
| **401**     | Unauthorized                                | -                |
| **403**     | Forbidden - insufficient permissions        | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## deleteCategory

> DeleteCategory200Response deleteCategory(id)

Delete category (Admin/Super Admin only)

Cannot delete category with children or products

### Example

```ts
import { Configuration, CategoriesApi } from ''
import type { DeleteCategoryRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CategoriesApi(config)

  const body = {
    // string | Category ID
    id: id_example,
  } satisfies DeleteCategoryRequest

  try {
    const data = await api.deleteCategory(body)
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
| **id** | `string` | Category ID | [Defaults to `undefined`] |

### Return type

[**DeleteCategory200Response**](DeleteCategory200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Category deleted successfully        | -                |
| **400**     | Category has children or products    | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |
| **404**     | Category not found                   | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getAllCategories

> CategoryListResponseDto getAllCategories()

Get all categories (Public access)

### Example

```ts
import { Configuration, CategoriesApi } from ''
import type { GetAllCategoriesRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const api = new CategoriesApi()

  try {
    const data = await api.getAllCategories()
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

[**CategoryListResponseDto**](CategoryListResponseDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description     | Response headers |
| ----------- | --------------- | ---------------- |
| **200**     | Categories list | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getCategoryById

> CategorySingleResponseDto getCategoryById(id)

Get category by ID (Public access)

### Example

```ts
import { Configuration, CategoriesApi } from ''
import type { GetCategoryByIdRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const api = new CategoriesApi()

  const body = {
    // string | Category ID
    id: id_example,
  } satisfies GetCategoryByIdRequest

  try {
    const data = await api.getCategoryById(body)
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
| **id** | `string` | Category ID | [Defaults to `undefined`] |

### Return type

[**CategorySingleResponseDto**](CategorySingleResponseDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description        | Response headers |
| ----------- | ------------------ | ---------------- |
| **200**     | Category details   | -                |
| **404**     | Category not found | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateCategory

> CategorySingleResponseDto updateCategory(id, updateCategoryDto)

Update category (Admin/Super Admin only)

### Example

```ts
import {
  Configuration,
  CategoriesApi,
} from '';
import type { UpdateCategoryRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CategoriesApi(config);

  const body = {
    // string | Category ID
    id: id_example,
    // UpdateCategoryDto
    updateCategoryDto: ...,
  } satisfies UpdateCategoryRequest;

  try {
    const data = await api.updateCategory(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                  | Type                                      | Description | Notes                     |
| --------------------- | ----------------------------------------- | ----------- | ------------------------- |
| **id**                | `string`                                  | Category ID | [Defaults to `undefined`] |
| **updateCategoryDto** | [UpdateCategoryDto](UpdateCategoryDto.md) |             |                           |

### Return type

[**CategorySingleResponseDto**](CategorySingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                | Response headers |
| ----------- | ------------------------------------------ | ---------------- |
| **200**     | Category updated successfully              | -                |
| **400**     | Category name exists or circular reference | -                |
| **401**     | Unauthorized                               | -                |
| **403**     | Forbidden - insufficient permissions       | -                |
| **404**     | Category not found                         | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

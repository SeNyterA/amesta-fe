# ProductsApi

All URIs are relative to _http://localhost_

| Method                                                        | HTTP request                      | Description                                                                  |
| ------------------------------------------------------------- | --------------------------------- | ---------------------------------------------------------------------------- |
| [**createProduct**](ProductsApi.md#createproduct)             | **POST** /products                | Create a new product (Admin/Super Admin only)                                |
| [**deleteProduct**](ProductsApi.md#deleteproduct)             | **DELETE** /products/{id}         | Soft delete a product - sets status to DISCONTINUED (Admin/Super Admin only) |
| [**getProductById**](ProductsApi.md#getproductbyid)           | **GET** /products/{id}            | Get a product by ID (Login required)                                         |
| [**searchProducts**](ProductsApi.md#searchproducts)           | **GET** /products/search/products | Search and filter products (Login required)                                  |
| [**updateProduct**](ProductsApi.md#updateproduct)             | **PATCH** /products/{id}          | Update a product (Admin/Super Admin only)                                    |
| [**updateProductStatus**](ProductsApi.md#updateproductstatus) | **PATCH** /products/{id}/status   | Update product status (Admin/Super Admin only)                               |

## createProduct

> ProductSingleResponseDto createProduct(createProductDto)

Create a new product (Admin/Super Admin only)

### Example

```ts
import {
  Configuration,
  ProductsApi,
} from '';
import type { CreateProductRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ProductsApi(config);

  const body = {
    // CreateProductDto
    createProductDto: ...,
  } satisfies CreateProductRequest;

  try {
    const data = await api.createProduct(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                 | Type                                    | Description | Notes |
| -------------------- | --------------------------------------- | ----------- | ----- |
| **createProductDto** | [CreateProductDto](CreateProductDto.md) |             |       |

### Return type

[**ProductSingleResponseDto**](ProductSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                            | Response headers |
| ----------- | ------------------------------------------------------ | ---------------- |
| **201**     | Product created successfully                           | -                |
| **400**     | Product with this SPU already exists or tags not found | -                |
| **401**     | Unauthorized                                           | -                |
| **403**     | Forbidden - insufficient permissions                   | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## deleteProduct

> DeleteProduct200Response deleteProduct(id)

Soft delete a product - sets status to DISCONTINUED (Admin/Super Admin only)

### Example

```ts
import { Configuration, ProductsApi } from ''
import type { DeleteProductRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new ProductsApi(config)

  const body = {
    // string
    id: id_example,
  } satisfies DeleteProductRequest

  try {
    const data = await api.deleteProduct(body)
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
| **id** | `string` |             | [Defaults to `undefined`] |

### Return type

[**DeleteProduct200Response**](DeleteProduct200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Product discontinued successfully    | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |
| **404**     | Product not found                    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getProductById

> ProductSingleResponseDto getProductById(id)

Get a product by ID (Login required)

       Get product details with access control:       - Admin/Super Admin: Can view any product       - Buyer: Can view ACTIVE products (filtered by productsAllow if configured)       - Seller: Cannot access products

### Example

```ts
import { Configuration, ProductsApi } from ''
import type { GetProductByIdRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new ProductsApi(config)

  const body = {
    // string
    id: id_example,
  } satisfies GetProductByIdRequest

  try {
    const data = await api.getProductById(body)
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
| **id** | `string` |             | [Defaults to `undefined`] |

### Return type

[**ProductSingleResponseDto**](ProductSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                           | Response headers |
| ----------- | ------------------------------------- | ---------------- |
| **200**     | Product retrieved successfully        | -                |
| **401**     | Unauthorized - Login required         | -                |
| **403**     | Forbidden - No access to this product | -                |
| **404**     | Product not found                     | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## searchProducts

> ProductListResponseDto searchProducts(keyword, tagIds, status, sortBy, page, limit)

Search and filter products (Login required)

       Search products with access control (Authentication required):       - Admin/Super Admin: Can see all products and filter by any status       - Buyer: Can see ACTIVE products (filtered by productsAllow if configured)       - Seller: Can see all ACTIVE products (no restrictions)              If Buyer has productsAllow configured:       - Only see products in specified categories (including child categories)       - Plus includeProducts       - Minus excludeProducts

### Example

```ts
import { Configuration, ProductsApi } from ''
import type { SearchProductsRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new ProductsApi(config)

  const body = {
    // string | Search in name, description, tag names (optional)
    keyword: laptop,
    // Array<number> | Filter by tag IDs (optional)
    tagIds: [1, 2, 3],
    // 'ACTIVE' | 'INACTIVE' | 'DISCONTINUED' | Filter by status (Admin only) (optional)
    status: status_example,
    // 'newest' | 'createdAt' | 'salesCount' | 'priceAsc' | 'priceDesc' | Sort by: newest, createdAt, salesCount, priceAsc, priceDesc (optional)
    sortBy: sortBy_example,
    // number | Page number (optional)
    page: 1,
    // number | Items per page (optional)
    limit: 20,
  } satisfies SearchProductsRequest

  try {
    const data = await api.searchProducts(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name        | Type                                                         | Description                                                 | Notes                                                                                                  |
| ----------- | ------------------------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **keyword** | `string`                                                     | Search in name, description, tag names                      | [Optional] [Defaults to `undefined`]                                                                   |
| **tagIds**  | `Array<number>`                                              | Filter by tag IDs                                           | [Optional]                                                                                             |
| **status**  | `ACTIVE`, `INACTIVE`, `DISCONTINUED`                         | Filter by status (Admin only)                               | [Optional] [Defaults to `undefined`] [Enum: ACTIVE, INACTIVE, DISCONTINUED]                            |
| **sortBy**  | `newest`, `createdAt`, `salesCount`, `priceAsc`, `priceDesc` | Sort by: newest, createdAt, salesCount, priceAsc, priceDesc | [Optional] [Defaults to `&#39;newest&#39;`] [Enum: newest, createdAt, salesCount, priceAsc, priceDesc] |
| **page**    | `number`                                                     | Page number                                                 | [Optional] [Defaults to `1`]                                                                           |
| **limit**   | `number`                                                     | Items per page                                              | [Optional] [Defaults to `20`]                                                                          |

### Return type

[**ProductListResponseDto**](ProductListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                     | Response headers |
| ----------- | ------------------------------- | ---------------- |
| **200**     | Products retrieved successfully | -                |
| **401**     | Unauthorized - Login required   | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateProduct

> ProductSingleResponseDto updateProduct(id, updateProductDto)

Update a product (Admin/Super Admin only)

### Example

```ts
import {
  Configuration,
  ProductsApi,
} from '';
import type { UpdateProductRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ProductsApi(config);

  const body = {
    // string
    id: id_example,
    // UpdateProductDto
    updateProductDto: ...,
  } satisfies UpdateProductRequest;

  try {
    const data = await api.updateProduct(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                 | Type                                    | Description | Notes                     |
| -------------------- | --------------------------------------- | ----------- | ------------------------- |
| **id**               | `string`                                |             | [Defaults to `undefined`] |
| **updateProductDto** | [UpdateProductDto](UpdateProductDto.md) |             |                           |

### Return type

[**ProductSingleResponseDto**](ProductSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                            | Response headers |
| ----------- | ------------------------------------------------------ | ---------------- |
| **200**     | Product updated successfully                           | -                |
| **400**     | Product with this SPU already exists or tags not found | -                |
| **401**     | Unauthorized                                           | -                |
| **403**     | Forbidden - insufficient permissions                   | -                |
| **404**     | Product not found                                      | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateProductStatus

> ProductSingleResponseDto updateProductStatus(id)

Update product status (Admin/Super Admin only)

### Example

```ts
import { Configuration, ProductsApi } from ''
import type { UpdateProductStatusRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new ProductsApi(config)

  const body = {
    // string
    id: id_example,
  } satisfies UpdateProductStatusRequest

  try {
    const data = await api.updateProductStatus(body)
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
| **id** | `string` |             | [Defaults to `undefined`] |

### Return type

[**ProductSingleResponseDto**](ProductSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Product status updated successfully  | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |
| **404**     | Product not found                    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

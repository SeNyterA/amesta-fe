# CartApi

All URIs are relative to _http://localhost_

| Method                                                                    | HTTP request                         | Description                                              |
| ------------------------------------------------------------------------- | ------------------------------------ | -------------------------------------------------------- |
| [**addProductToCart**](CartApi.md#addproducttocart)                       | **POST** /cart                       | Add product to cart (Buyer only)                         |
| [**adminClearUserCart**](CartApi.md#adminclearusercart)                   | **DELETE** /cart/admin/user/{userId} | Admin clear user cart (Admin/Super Admin only)           |
| [**adminGetUserCart**](CartApi.md#admingetusercart)                       | **GET** /cart/admin/user/{userId}    | Admin get user cart (Admin/Super Admin only)             |
| [**adminRemoveCartItem**](CartApi.md#adminremovecartitem)                 | **DELETE** /cart/admin/item/{id}     | Admin remove cart item (Admin/Super Admin only)          |
| [**adminUpdateCartItemQuantity**](CartApi.md#adminupdatecartitemquantity) | **PATCH** /cart/admin/item/{id}      | Admin update cart item quantity (Admin/Super Admin only) |
| [**clearCart**](CartApi.md#clearcart)                                     | **DELETE** /cart                     | Clear entire cart (Buyer only)                           |
| [**getUserCart**](CartApi.md#getusercart)                                 | **GET** /cart                        | Get own cart (Buyer only)                                |
| [**removeCartItem**](CartApi.md#removecartitem)                           | **DELETE** /cart/{id}                | Remove item from cart (Buyer only)                       |
| [**updateCartItemQuantity**](CartApi.md#updatecartitemquantity)           | **PATCH** /cart/{id}                 | Update cart item quantity (Buyer only)                   |

## addProductToCart

> CartSingleResponseDto addProductToCart(addToCartDto)

Add product to cart (Buyer only)

### Example

```ts
import {
  Configuration,
  CartApi,
} from '';
import type { AddProductToCartRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CartApi(config);

  const body = {
    // AddToCartDto
    addToCartDto: ...,
  } satisfies AddProductToCartRequest;

  try {
    const data = await api.addProductToCart(body);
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
| **addToCartDto** | [AddToCartDto](AddToCartDto.md) |             |       |

### Return type

[**CartSingleResponseDto**](CartSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                 | Response headers |
| ----------- | ------------------------------------------- | ---------------- |
| **201**     | Product added to cart successfully          | -                |
| **400**     | Insufficient stock or product not available | -                |
| **401**     | Unauthorized                                | -                |
| **403**     | Forbidden - Buyer access required           | -                |
| **404**     | Product or variant not found                | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## adminClearUserCart

> ClearCart200Response adminClearUserCart(userId)

Admin clear user cart (Admin/Super Admin only)

Admin can clear any user\&#39;s cart

### Example

```ts
import { Configuration, CartApi } from ''
import type { AdminClearUserCartRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CartApi(config)

  const body = {
    // number | User ID
    userId: 8.14,
  } satisfies AdminClearUserCartRequest

  try {
    const data = await api.adminClearUserCart(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name       | Type     | Description | Notes                     |
| ---------- | -------- | ----------- | ------------------------- |
| **userId** | `number` | User ID     | [Defaults to `undefined`] |

### Return type

[**ClearCart200Response**](ClearCart200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart cleared successfully         | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## adminGetUserCart

> CartListResponseDto adminGetUserCart(userId)

Admin get user cart (Admin/Super Admin only)

Admin can view any user\&#39;s cart items with full product details

### Example

```ts
import { Configuration, CartApi } from ''
import type { AdminGetUserCartRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CartApi(config)

  const body = {
    // number | User ID
    userId: 8.14,
  } satisfies AdminGetUserCartRequest

  try {
    const data = await api.adminGetUserCart(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name       | Type     | Description | Notes                     |
| ---------- | -------- | ----------- | ------------------------- |
| **userId** | `number` | User ID     | [Defaults to `undefined`] |

### Return type

[**CartListResponseDto**](CartListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart retrieved successfully       | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## adminRemoveCartItem

> RemoveCartItem200Response adminRemoveCartItem(id)

Admin remove cart item (Admin/Super Admin only)

Admin can remove any cart item

### Example

```ts
import { Configuration, CartApi } from ''
import type { AdminRemoveCartItemRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CartApi(config)

  const body = {
    // number | Cart item ID
    id: 8.14,
  } satisfies AdminRemoveCartItemRequest

  try {
    const data = await api.adminRemoveCartItem(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name   | Type     | Description  | Notes                     |
| ------ | -------- | ------------ | ------------------------- |
| **id** | `number` | Cart item ID | [Defaults to `undefined`] |

### Return type

[**RemoveCartItem200Response**](RemoveCartItem200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart item removed successfully    | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |
| **404**     | Cart item not found               | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## adminUpdateCartItemQuantity

> CartSingleResponseDto adminUpdateCartItemQuantity(id, updateCartItemDto)

Admin update cart item quantity (Admin/Super Admin only)

Admin can update any cart item quantity

### Example

```ts
import {
  Configuration,
  CartApi,
} from '';
import type { AdminUpdateCartItemQuantityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CartApi(config);

  const body = {
    // number | Cart item ID
    id: 8.14,
    // UpdateCartItemDto
    updateCartItemDto: ...,
  } satisfies AdminUpdateCartItemQuantityRequest;

  try {
    const data = await api.adminUpdateCartItemQuantity(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                  | Type                                      | Description  | Notes                     |
| --------------------- | ----------------------------------------- | ------------ | ------------------------- |
| **id**                | `number`                                  | Cart item ID | [Defaults to `undefined`] |
| **updateCartItemDto** | [UpdateCartItemDto](UpdateCartItemDto.md) |              |                           |

### Return type

[**CartSingleResponseDto**](CartSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart item updated successfully    | -                |
| **400**     | Insufficient stock                | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |
| **404**     | Cart item or variant not found    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## clearCart

> ClearCart200Response clearCart()

Clear entire cart (Buyer only)

User can clear their entire cart

### Example

```ts
import { Configuration, CartApi } from ''
import type { ClearCartRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CartApi(config)

  try {
    const data = await api.clearCart()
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

[**ClearCart200Response**](ClearCart200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart cleared successfully         | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Buyer access required | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getUserCart

> CartListResponseDto getUserCart()

Get own cart (Buyer only)

Get current user\&#39;s cart items with full product details including tags

### Example

```ts
import { Configuration, CartApi } from ''
import type { GetUserCartRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CartApi(config)

  try {
    const data = await api.getUserCart()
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

[**CartListResponseDto**](CartListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart retrieved successfully       | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Buyer access required | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## removeCartItem

> RemoveCartItem200Response removeCartItem(id)

Remove item from cart (Buyer only)

User can remove their own cart item

### Example

```ts
import { Configuration, CartApi } from ''
import type { RemoveCartItemRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new CartApi(config)

  const body = {
    // number | Cart item ID
    id: 8.14,
  } satisfies RemoveCartItemRequest

  try {
    const data = await api.removeCartItem(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name   | Type     | Description  | Notes                     |
| ------ | -------- | ------------ | ------------------------- |
| **id** | `number` | Cart item ID | [Defaults to `undefined`] |

### Return type

[**RemoveCartItem200Response**](RemoveCartItem200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart item removed successfully    | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Buyer access required | -                |
| **404**     | Cart item not found               | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateCartItemQuantity

> CartSingleResponseDto updateCartItemQuantity(id, updateCartItemDto)

Update cart item quantity (Buyer only)

User can update their own cart item quantity

### Example

```ts
import {
  Configuration,
  CartApi,
} from '';
import type { UpdateCartItemQuantityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CartApi(config);

  const body = {
    // number | Cart item ID
    id: 8.14,
    // UpdateCartItemDto
    updateCartItemDto: ...,
  } satisfies UpdateCartItemQuantityRequest;

  try {
    const data = await api.updateCartItemQuantity(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                  | Type                                      | Description  | Notes                     |
| --------------------- | ----------------------------------------- | ------------ | ------------------------- |
| **id**                | `number`                                  | Cart item ID | [Defaults to `undefined`] |
| **updateCartItemDto** | [UpdateCartItemDto](UpdateCartItemDto.md) |              |                           |

### Return type

[**CartSingleResponseDto**](CartSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Cart item updated successfully    | -                |
| **400**     | Insufficient stock                | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Buyer access required | -                |
| **404**     | Cart item or variant not found    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

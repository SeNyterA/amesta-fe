# WishlistApi

All URIs are relative to _http://localhost_

| Method                                                | HTTP request              | Description                |
| ----------------------------------------------------- | ------------------------- | -------------------------- |
| [**getUserWishlist**](WishlistApi.md#getuserwishlist) | **GET** /wishlist         | Get user wishlist          |
| [**toggleWishlist**](WishlistApi.md#togglewishlist)   | **POST** /wishlist/toggle | Toggle product in wishlist |

## getUserWishlist

> WishlistListResponseDto getUserWishlist()

Get user wishlist

Get current user\&#39;s wishlist with full product details including tags. - For BUYER: Only shows products they have access to (based on productsAllow) - Products are filtered by access control and only ACTIVE products are shown

### Example

```ts
import { Configuration, WishlistApi } from ''
import type { GetUserWishlistRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new WishlistApi(config)

  try {
    const data = await api.getUserWishlist()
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

[**WishlistListResponseDto**](WishlistListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                     | Response headers |
| ----------- | ------------------------------- | ---------------- |
| **200**     | Wishlist retrieved successfully | -                |
| **401**     | Unauthorized                    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## toggleWishlist

> WishlistToggleResponseDto toggleWishlist(toggleWishlistDto)

Toggle product in wishlist

Add or remove product from wishlist (toggle functionality): - If product is already in wishlist → Remove it (returns added: false) - If product is not in wishlist → Add it (returns added: true) - For BUYER: Only products they have access to can be added - SALER: Cannot access wishlist - Automatic access control based on productsAllow for BUYER

### Example

```ts
import {
  Configuration,
  WishlistApi,
} from '';
import type { ToggleWishlistRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new WishlistApi(config);

  const body = {
    // ToggleWishlistDto
    toggleWishlistDto: ...,
  } satisfies ToggleWishlistRequest;

  try {
    const data = await api.toggleWishlist(body);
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
| **toggleWishlistDto** | [ToggleWishlistDto](ToggleWishlistDto.md) |             |       |

### Return type

[**WishlistToggleResponseDto**](WishlistToggleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                              | Response headers |
| ----------- | ---------------------------------------- | ---------------- |
| **200**     | Product toggled in wishlist successfully | -                |
| **401**     | Unauthorized                             | -                |
| **403**     | Forbidden - No access to this product    | -                |
| **404**     | Product not found                        | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

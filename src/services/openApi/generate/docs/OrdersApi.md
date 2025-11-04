# OrdersApi

All URIs are relative to _http://localhost_

| Method                                                          | HTTP request                 | Description                                  |
| --------------------------------------------------------------- | ---------------------------- | -------------------------------------------- |
| [**acceptOrder**](OrdersApi.md#acceptorder)                     | **PATCH** /order/{id}/accept | Admin accept order (PENDING -&gt; CONFIRMED) |
| [**adminUpdateOrderItems**](OrdersApi.md#adminupdateorderitems) | **PATCH** /order/{id}/update | Admin update order items (add/remove/update) |
| [**checkoutOrder**](OrdersApi.md#checkoutorder)                 | **POST** /order/checkout     | Checkout cart and create order (Buyer only)  |
| [**getAllOrdersAdmin**](OrdersApi.md#getallordersadmin)         | **GET** /order/admin/all     | Get all orders (Admin/Super Admin only)      |
| [**getMyOrders**](OrdersApi.md#getmyorders)                     | **GET** /order               | Get my orders (Buyer only)                   |

## acceptOrder

> OrderSingleResponseDto acceptOrder(id)

Admin accept order (PENDING -&gt; CONFIRMED)

### Example

```ts
import { Configuration, OrdersApi } from ''
import type { AcceptOrderRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new OrdersApi(config)

  const body = {
    // string | Order ID
    id: id_example,
  } satisfies AcceptOrderRequest

  try {
    const data = await api.acceptOrder(body)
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
| **id** | `string` | Order ID    | [Defaults to `undefined`] |

### Return type

[**OrderSingleResponseDto**](OrderSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                               | Response headers |
| ----------- | ----------------------------------------- | ---------------- |
| **200**     | Order accepted successfully               | -                |
| **400**     | Order already confirmed or invalid status | -                |
| **401**     | Unauthorized                              | -                |
| **403**     | Forbidden - insufficient permissions      | -                |
| **404**     | Order not found                           | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## adminUpdateOrderItems

> OrderSingleResponseDto adminUpdateOrderItems(id, adminUpdateOrderDto)

Admin update order items (add/remove/update)

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from '';
import type { AdminUpdateOrderItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // string | Order ID
    id: id_example,
    // AdminUpdateOrderDto
    adminUpdateOrderDto: ...,
  } satisfies AdminUpdateOrderItemsRequest;

  try {
    const data = await api.adminUpdateOrderItems(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                    | Type                                          | Description | Notes                     |
| ----------------------- | --------------------------------------------- | ----------- | ------------------------- |
| **id**                  | `string`                                      | Order ID    | [Defaults to `undefined`] |
| **adminUpdateOrderDto** | [AdminUpdateOrderDto](AdminUpdateOrderDto.md) |             |                           |

### Return type

[**OrderSingleResponseDto**](OrderSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                    | Response headers |
| ----------- | ---------------------------------------------- | ---------------- |
| **200**     | Order updated successfully                     | -                |
| **400**     | Order cannot be modified or insufficient stock | -                |
| **401**     | Unauthorized                                   | -                |
| **403**     | Forbidden - insufficient permissions           | -                |
| **404**     | Order/Product/Variant not found                | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## checkoutOrder

> OrderSingleResponseDto checkoutOrder(checkoutDto)

Checkout cart and create order (Buyer only)

Create an order from cart items. If cartItemIds is empty, all items in the cart will be checked out.

### Example

```ts
import {
  Configuration,
  OrdersApi,
} from '';
import type { CheckoutOrderRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OrdersApi(config);

  const body = {
    // CheckoutDto
    checkoutDto: ...,
  } satisfies CheckoutOrderRequest;

  try {
    const data = await api.checkoutOrder(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name            | Type                          | Description | Notes |
| --------------- | ----------------------------- | ----------- | ----- |
| **checkoutDto** | [CheckoutDto](CheckoutDto.md) |             |       |

### Return type

[**OrderSingleResponseDto**](OrderSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                      | Response headers |
| ----------- | -------------------------------- | ---------------- |
| **201**     | Order created successfully       | -                |
| **400**     | Cart empty or insufficient stock | -                |
| **401**     | Unauthorized                     | -                |
| **403**     | Forbidden                        | -                |
| **404**     | Variant not found                | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getAllOrdersAdmin

> OrderListResponseDto getAllOrdersAdmin()

Get all orders (Admin/Super Admin only)

### Example

```ts
import { Configuration, OrdersApi } from ''
import type { GetAllOrdersAdminRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new OrdersApi(config)

  try {
    const data = await api.getAllOrdersAdmin()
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

[**OrderListResponseDto**](OrderListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Orders retrieved successfully        | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getMyOrders

> OrderListResponseDto getMyOrders()

Get my orders (Buyer only)

### Example

```ts
import { Configuration, OrdersApi } from ''
import type { GetMyOrdersRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new OrdersApi(config)

  try {
    const data = await api.getMyOrders()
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

[**OrderListResponseDto**](OrderListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                   | Response headers |
| ----------- | ----------------------------- | ---------------- |
| **200**     | Orders retrieved successfully | -                |
| **401**     | Unauthorized                  | -                |
| **403**     | Forbidden                     | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

# UsersApi

All URIs are relative to _http://localhost_

| Method                                               | HTTP request          | Description                             |
| ---------------------------------------------------- | --------------------- | --------------------------------------- |
| [**adminUpdateUser**](UsersApi.md#adminupdateuser)   | **PUT** /users/{id}   | Admin update user info                  |
| [**getOwnProfile**](UsersApi.md#getownprofile)       | **GET** /users/me     | Get own profile                         |
| [**getUserById**](UsersApi.md#getuserbyid)           | **GET** /users/{id}   | Get user by ID (Admin/Super Admin only) |
| [**searchUsers**](UsersApi.md#searchusers)           | **GET** /users/search | Search users (Admin/Super Admin only)   |
| [**updateOwnProfile**](UsersApi.md#updateownprofile) | **PUT** /users/me     | Update own profile                      |

## adminUpdateUser

> AdminUpdateUser200Response adminUpdateUser(id, adminUpdateUserDto)

Admin update user info

Admin can update user information including: - Basic info: name, email, phone - Role and status - productsAllow (for BUYER role - controls which products they can access) - Password (when set, user status will automatically change to InActive and user must reset password on next login) SUPER_ADMIN can create/update: ADMIN, BUYER, SALER ADMIN can create/update: BUYER, SALER

### Example

```ts
import {
  Configuration,
  UsersApi,
} from '';
import type { AdminUpdateUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new UsersApi(config);

  const body = {
    // number | User ID to update
    id: 8.14,
    // AdminUpdateUserDto
    adminUpdateUserDto: ...,
  } satisfies AdminUpdateUserRequest;

  try {
    const data = await api.adminUpdateUser(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                   | Type                                        | Description       | Notes                     |
| ---------------------- | ------------------------------------------- | ----------------- | ------------------------- |
| **id**                 | `number`                                    | User ID to update | [Defaults to `undefined`] |
| **adminUpdateUserDto** | [AdminUpdateUserDto](AdminUpdateUserDto.md) |                   |                           |

### Return type

[**AdminUpdateUser200Response**](AdminUpdateUser200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                           | Response headers |
| ----------- | ----------------------------------------------------- | ---------------- |
| **200**     | Update successful                                     | -                |
| **400**     | Invalid data or email already exists                  | -                |
| **403**     | Cannot update to this role - insufficient permissions | -                |
| **404**     | User not found                                        | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getOwnProfile

> UserSingleResponseDto getOwnProfile()

Get own profile

### Example

```ts
import { Configuration, UsersApi } from ''
import type { GetOwnProfileRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new UsersApi(config)

  try {
    const data = await api.getOwnProfile()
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

[**UserSingleResponseDto**](UserSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description  | Response headers |
| ----------- | ------------ | ---------------- |
| **200**     | User profile | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## getUserById

> UserSingleResponseDto getUserById(id)

Get user by ID (Admin/Super Admin only)

Retrieve detailed information about a specific user including productsAllow configuration

### Example

```ts
import { Configuration, UsersApi } from ''
import type { GetUserByIdRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new UsersApi(config)

  const body = {
    // number | User ID
    id: 8.14,
  } satisfies GetUserByIdRequest

  try {
    const data = await api.getUserById(body)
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
| **id** | `number` | User ID     | [Defaults to `undefined`] |

### Return type

[**UserSingleResponseDto**](UserSingleResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | User info retrieved successfully  | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |
| **404**     | User not found                    | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## searchUsers

> UserListResponseDto searchUsers(keyword, role, status, page, limit)

Search users (Admin/Super Admin only)

       Search and filter users with the following features:       - Search by keyword (name, email, phone number)       - Filter by role (ADMIN, BUYER, SALER - excluding SUPER_ADMIN)       - Filter by active status       - Results exclude SUPER_ADMIN users       - Supports pagination

### Example

```ts
import { Configuration, UsersApi } from ''
import type { SearchUsersRequest } from ''

async function example() {
  console.log('🚀 Testing  SDK...')
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: 'YOUR BEARER TOKEN',
  })
  const api = new UsersApi(config)

  const body = {
    // string | Search in name, email, phone (optional)
    keyword: john,
    // 'ADMIN' | 'BUYER' | 'SALER' | Filter by role (optional)
    role: role_example,
    // 'Active' | 'InActive' | 'Block' | Filter by user status (optional)
    status: status_example,
    // number | Page number (optional)
    page: 1,
    // number | Items per page (optional)
    limit: 20,
  } satisfies SearchUsersRequest

  try {
    const data = await api.searchUsers(body)
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

// Run the test
example().catch(console.error)
```

### Parameters

| Name        | Type                          | Description                  | Notes                                                                |
| ----------- | ----------------------------- | ---------------------------- | -------------------------------------------------------------------- |
| **keyword** | `string`                      | Search in name, email, phone | [Optional] [Defaults to `undefined`]                                 |
| **role**    | `ADMIN`, `BUYER`, `SALER`     | Filter by role               | [Optional] [Defaults to `undefined`] [Enum: ADMIN, BUYER, SALER]     |
| **status**  | `Active`, `InActive`, `Block` | Filter by user status        | [Optional] [Defaults to `undefined`] [Enum: Active, InActive, Block] |
| **page**    | `number`                      | Page number                  | [Optional] [Defaults to `1`]                                         |
| **limit**   | `number`                      | Items per page               | [Optional] [Defaults to `20`]                                        |

### Return type

[**UserListResponseDto**](UserListResponseDto.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                       | Response headers |
| ----------- | --------------------------------- | ---------------- |
| **200**     | Users retrieved successfully      | -                |
| **401**     | Unauthorized                      | -                |
| **403**     | Forbidden - Admin access required | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## updateOwnProfile

> UpdateOwnProfile200Response updateOwnProfile(updateUserDto)

Update own profile

Users can update their own basic information (name, email, phone). Cannot update role, status, or productsAllow.

### Example

```ts
import {
  Configuration,
  UsersApi,
} from '';
import type { UpdateOwnProfileRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new UsersApi(config);

  const body = {
    // UpdateUserDto
    updateUserDto: ...,
  } satisfies UpdateOwnProfileRequest;

  try {
    const data = await api.updateOwnProfile(body);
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
| **updateUserDto** | [UpdateUserDto](UpdateUserDto.md) |             |       |

### Return type

[**UpdateOwnProfile200Response**](UpdateOwnProfile200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Profile updated successfully         | -                |
| **400**     | Invalid data or email already exists | -                |
| **401**     | Unauthorized                         | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

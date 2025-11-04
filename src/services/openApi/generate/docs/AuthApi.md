# AuthApi

All URIs are relative to _http://localhost_

| Method                                                                  | HTTP request                        | Description                                        |
| ----------------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------- |
| [**adminResetUserPassword**](AuthApi.md#adminresetuserpassword)         | **POST** /auth/admin/reset-password | Admin reset user password (Admin/Super Admin only) |
| [**changeOwnPassword**](AuthApi.md#changeownpassword)                   | **POST** /auth/change-password      | Change own password                                |
| [**createNewUser**](AuthApi.md#createnewuser)                           | **POST** /auth/create-user          | Create new user (Admin/Super Admin only)           |
| [**loginUser**](AuthApi.md#loginuser)                                   | **POST** /auth/login                | User login                                         |
| [**setPasswordForInactiveUser**](AuthApi.md#setpasswordforinactiveuser) | **POST** /auth/set-password         | Set password for inactive user                     |

## adminResetUserPassword

> SetPasswordForInactiveUser200Response adminResetUserPassword(adminResetPasswordDto)

Admin reset user password (Admin/Super Admin only)

Admin can reset user password and set user to inactive state.

### Example

```ts
import {
  Configuration,
  AuthApi,
} from '';
import type { AdminResetUserPasswordRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AuthApi(config);

  const body = {
    // AdminResetPasswordDto
    adminResetPasswordDto: ...,
  } satisfies AdminResetUserPasswordRequest;

  try {
    const data = await api.adminResetUserPassword(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name                      | Type                                              | Description | Notes |
| ------------------------- | ------------------------------------------------- | ----------- | ----- |
| **adminResetPasswordDto** | [AdminResetPasswordDto](AdminResetPasswordDto.md) |             |       |

### Return type

[**SetPasswordForInactiveUser200Response**](SetPasswordForInactiveUser200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                          | Response headers |
| ----------- | ------------------------------------ | ---------------- |
| **200**     | Password reset successfully          | -                |
| **400**     | User not found                       | -                |
| **401**     | Unauthorized                         | -                |
| **403**     | Forbidden - insufficient permissions | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## changeOwnPassword

> SetPasswordForInactiveUser200Response changeOwnPassword(changePasswordDto)

Change own password

Active users can change their own password.

### Example

```ts
import {
  Configuration,
  AuthApi,
} from '';
import type { ChangeOwnPasswordRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AuthApi(config);

  const body = {
    // ChangePasswordDto
    changePasswordDto: ...,
  } satisfies ChangeOwnPasswordRequest;

  try {
    const data = await api.changeOwnPassword(body);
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
| **changePasswordDto** | [ChangePasswordDto](ChangePasswordDto.md) |             |       |

### Return type

[**SetPasswordForInactiveUser200Response**](SetPasswordForInactiveUser200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                                     | Response headers |
| ----------- | ----------------------------------------------- | ---------------- |
| **200**     | Password changed successfully                   | -                |
| **400**     | New password cannot be same as current password | -                |
| **401**     | Current password is incorrect                   | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## createNewUser

> SetPasswordForInactiveUser200Response createNewUser(createUserDto)

Create new user (Admin/Super Admin only)

Admin can create BUYER and SALER. Super Admin can create all roles. Created users are inactive by default.

### Example

```ts
import {
  Configuration,
  AuthApi,
} from '';
import type { CreateNewUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: bearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AuthApi(config);

  const body = {
    // CreateUserDto
    createUserDto: ...,
  } satisfies CreateNewUserRequest;

  try {
    const data = await api.createNewUser(body);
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
| **createUserDto** | [CreateUserDto](CreateUserDto.md) |             |       |

### Return type

[**SetPasswordForInactiveUser200Response**](SetPasswordForInactiveUser200Response.md)

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description                         | Response headers |
| ----------- | ----------------------------------- | ---------------- |
| **201**     | User created successfully           | -                |
| **400**     | Email already exists                | -                |
| **401**     | Unauthorized                        | -                |
| **403**     | Forbidden - Cannot create this role | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## loginUser

> LoginUser200Response loginUser(loginDto)

User login

Active users receive access_token. Inactive users receive tempToken to set password.

### Example

```ts
import {
  Configuration,
  AuthApi,
} from '';
import type { LoginUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AuthApi();

  const body = {
    // LoginDto
    loginDto: ...,
  } satisfies LoginUserRequest;

  try {
    const data = await api.loginUser(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name         | Type                    | Description | Notes |
| ------------ | ----------------------- | ----------- | ----- |
| **loginDto** | [LoginDto](LoginDto.md) |             |       |

### Return type

[**LoginUser200Response**](LoginUser200Response.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description         | Response headers |
| ----------- | ------------------- | ---------------- |
| **200**     | Login successful    | -                |
| **401**     | Invalid credentials | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

## setPasswordForInactiveUser

> SetPasswordForInactiveUser200Response setPasswordForInactiveUser(setPasswordDto)

Set password for inactive user

Inactive users use tempToken to set new password and activate account.

### Example

```ts
import {
  Configuration,
  AuthApi,
} from '';
import type { SetPasswordForInactiveUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AuthApi();

  const body = {
    // SetPasswordDto
    setPasswordDto: ...,
  } satisfies SetPasswordForInactiveUserRequest;

  try {
    const data = await api.setPasswordForInactiveUser(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

| Name               | Type                                | Description | Notes |
| ------------------ | ----------------------------------- | ----------- | ----- |
| **setPasswordDto** | [SetPasswordDto](SetPasswordDto.md) |             |       |

### Return type

[**SetPasswordForInactiveUser200Response**](SetPasswordForInactiveUser200Response.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

### HTTP response details

| Status code | Description               | Response headers |
| ----------- | ------------------------- | ---------------- |
| **200**     | Password set successfully | -                |
| **401**     | Invalid or expired token  | -                |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

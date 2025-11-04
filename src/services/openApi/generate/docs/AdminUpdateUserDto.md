# AdminUpdateUserDto

## Properties

| Name            | Type                                    |
| --------------- | --------------------------------------- |
| `name`          | string                                  |
| `email`         | string                                  |
| `phone`         | string                                  |
| `role`          | string                                  |
| `status`        | string                                  |
| `productsAllow` | [ProductsAllowDto](ProductsAllowDto.md) |
| `password`      | string                                  |

## Example

```typescript
import type { AdminUpdateUserDto } from ''

// TODO: Update the object below with actual values
const example = {
  "name": John Doe,
  "email": user@example.com,
  "phone": +84901234567,
  "role": BUYER,
  "status": Active,
  "productsAllow": null,
  "password": TempPassword123,
} satisfies AdminUpdateUserDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminUpdateUserDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

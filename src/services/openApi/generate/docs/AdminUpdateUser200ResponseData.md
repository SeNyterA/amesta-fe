# AdminUpdateUser200ResponseData

## Properties

| Name            | Type                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------- |
| `id`            | number                                                                                        |
| `email`         | string                                                                                        |
| `name`          | string                                                                                        |
| `phone`         | string                                                                                        |
| `role`          | string                                                                                        |
| `status`        | string                                                                                        |
| `productsAllow` | [AdminUpdateUser200ResponseDataProductsAllow](AdminUpdateUser200ResponseDataProductsAllow.md) |
| `updatedAt`     | Date                                                                                          |

## Example

```typescript
import type { AdminUpdateUser200ResponseData } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "email": user@example.com,
  "name": John Doe,
  "phone": +84901234567,
  "role": BUYER,
  "status": Active,
  "productsAllow": null,
  "updatedAt": null,
} satisfies AdminUpdateUser200ResponseData

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminUpdateUser200ResponseData
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

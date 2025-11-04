# UserResponseDto

## Properties

| Name            | Type   |
| --------------- | ------ |
| `id`            | number |
| `email`         | string |
| `name`          | object |
| `phone`         | object |
| `role`          | string |
| `status`        | string |
| `createdBy`     | object |
| `productsAllow` | object |
| `createdAt`     | Date   |
| `updatedAt`     | Date   |

## Example

```typescript
import type { UserResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "email": user@example.com,
  "name": John Doe,
  "phone": 0912345678,
  "role": BUYER,
  "status": Active,
  "createdBy": 1,
  "productsAllow": {"tags":[1,2,3],"includeProducts":[10,20],"excludeProducts":[5,15]},
  "createdAt": null,
  "updatedAt": null,
} satisfies UserResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UserResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

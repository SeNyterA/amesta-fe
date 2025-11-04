# CreatedByUserDto

## Properties

| Name    | Type   |
| ------- | ------ |
| `id`    | number |
| `email` | string |
| `name`  | object |

## Example

```typescript
import type { CreatedByUserDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "email": admin@example.com,
  "name": Admin User,
} satisfies CreatedByUserDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreatedByUserDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

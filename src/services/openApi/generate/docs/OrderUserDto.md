# OrderUserDto

## Properties

| Name    | Type   |
| ------- | ------ |
| `id`    | number |
| `email` | object |
| `name`  | object |
| `phone` | object |

## Example

```typescript
import type { OrderUserDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "email": john.doe@example.com,
  "name": John Doe,
  "phone": +1234567890,
} satisfies OrderUserDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrderUserDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

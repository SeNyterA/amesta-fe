# LoginUser200ResponseDataOneOfUser

## Properties

| Name     | Type   |
| -------- | ------ |
| `id`     | number |
| `email`  | string |
| `name`   | string |
| `role`   | string |
| `status` | string |

## Example

```typescript
import type { LoginUser200ResponseDataOneOfUser } from ''

// TODO: Update the object below with actual values
const example = {
  id: null,
  email: null,
  name: null,
  role: null,
  status: null,
} satisfies LoginUser200ResponseDataOneOfUser

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(
  exampleJSON,
) as LoginUser200ResponseDataOneOfUser
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

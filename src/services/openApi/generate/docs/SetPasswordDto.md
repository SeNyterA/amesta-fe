# SetPasswordDto

## Properties

| Name          | Type   |
| ------------- | ------ |
| `token`       | string |
| `newPassword` | string |

## Example

```typescript
import type { SetPasswordDto } from ''

// TODO: Update the object below with actual values
const example = {
  token: temp_token_here,
  newPassword: newPassword123,
} satisfies SetPasswordDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SetPasswordDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

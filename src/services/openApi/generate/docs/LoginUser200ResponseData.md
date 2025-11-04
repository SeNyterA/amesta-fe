# LoginUser200ResponseData

## Properties

| Name                    | Type                                                                      |
| ----------------------- | ------------------------------------------------------------------------- |
| `accessToken`           | string                                                                    |
| `user`                  | [LoginUser200ResponseDataOneOfUser](LoginUser200ResponseDataOneOfUser.md) |
| `requirePasswordChange` | boolean                                                                   |
| `tempToken`             | string                                                                    |

## Example

```typescript
import type { LoginUser200ResponseData } from ''

// TODO: Update the object below with actual values
const example = {
  accessToken: null,
  user: null,
  requirePasswordChange: null,
  tempToken: null,
} satisfies LoginUser200ResponseData

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as LoginUser200ResponseData
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

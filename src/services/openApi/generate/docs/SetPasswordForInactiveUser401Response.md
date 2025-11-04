# SetPasswordForInactiveUser401Response

## Properties

| Name   | Type   |
| ------ | ------ |
| `code` | string |
| `data` | object |

## Example

```typescript
import type { SetPasswordForInactiveUser401Response } from ''

// TODO: Update the object below with actual values
const example = {
  code: AUTH_1002,
  data: null,
} satisfies SetPasswordForInactiveUser401Response

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(
  exampleJSON,
) as SetPasswordForInactiveUser401Response
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

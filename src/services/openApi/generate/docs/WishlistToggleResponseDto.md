# WishlistToggleResponseDto

## Properties

| Name   | Type                                                              |
| ------ | ----------------------------------------------------------------- |
| `code` | string                                                            |
| `data` | [WishlistToggleResponseDtoData](WishlistToggleResponseDtoData.md) |

## Example

```typescript
import type { WishlistToggleResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  code: SUCCESS,
  data: null,
} satisfies WishlistToggleResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WishlistToggleResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

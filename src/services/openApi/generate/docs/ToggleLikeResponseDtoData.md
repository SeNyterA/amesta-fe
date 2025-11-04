# ToggleLikeResponseDtoData

## Properties

| Name         | Type    |
| ------------ | ------- |
| `liked`      | boolean |
| `message`    | string  |
| `totalLikes` | number  |

## Example

```typescript
import type { ToggleLikeResponseDtoData } from ''

// TODO: Update the object below with actual values
const example = {
  "liked": true,
  "message": Post liked successfully,
  "totalLikes": 6,
} satisfies ToggleLikeResponseDtoData

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ToggleLikeResponseDtoData
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

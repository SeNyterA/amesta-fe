# UpdateTagDto

## Properties

| Name    | Type   |
| ------- | ------ |
| `name`  | string |
| `slug`  | string |
| `color` | string |

## Example

```typescript
import type { UpdateTagDto } from ''

// TODO: Update the object below with actual values
const example = {
  name: Electronics,
  slug: electronics,
  color: #FF5733,
} satisfies UpdateTagDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateTagDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

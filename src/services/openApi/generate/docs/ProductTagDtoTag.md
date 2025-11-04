# ProductTagDtoTag

## Properties

| Name    | Type   |
| ------- | ------ |
| `id`    | number |
| `name`  | string |
| `slug`  | string |
| `color` | string |

## Example

```typescript
import type { ProductTagDtoTag } from ''

// TODO: Update the object below with actual values
const example = {
  id: 1,
  name: Electronics,
  slug: electronics,
  color: #FF5733,
} satisfies ProductTagDtoTag

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductTagDtoTag
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

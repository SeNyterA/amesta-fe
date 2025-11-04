# ProductTagDto

## Properties

| Name    | Type                                    |
| ------- | --------------------------------------- |
| `tagId` | number                                  |
| `tag`   | [ProductTagDtoTag](ProductTagDtoTag.md) |

## Example

```typescript
import type { ProductTagDto } from ''

// TODO: Update the object below with actual values
const example = {
  tagId: 1,
  tag: null,
} satisfies ProductTagDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductTagDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

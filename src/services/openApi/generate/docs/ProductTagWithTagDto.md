# ProductTagWithTagDto

## Properties

| Name        | Type                |
| ----------- | ------------------- |
| `productId` | number              |
| `tagId`     | number              |
| `tag`       | [TagDto](TagDto.md) |
| `createdAt` | Date                |
| `updatedAt` | Date                |

## Example

```typescript
import type { ProductTagWithTagDto } from ''

// TODO: Update the object below with actual values
const example = {
  productId: 1,
  tagId: 1,
  tag: null,
  createdAt: null,
  updatedAt: null,
} satisfies ProductTagWithTagDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductTagWithTagDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

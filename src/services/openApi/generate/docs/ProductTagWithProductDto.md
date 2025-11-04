# ProductTagWithProductDto

## Properties

| Name        | Type                                      |
| ----------- | ----------------------------------------- |
| `productId` | number                                    |
| `tagId`     | number                                    |
| `product`   | [ProductSummaryDto](ProductSummaryDto.md) |
| `createdAt` | Date                                      |
| `updatedAt` | Date                                      |

## Example

```typescript
import type { ProductTagWithProductDto } from ''

// TODO: Update the object below with actual values
const example = {
  productId: 1,
  tagId: 1,
  product: null,
  createdAt: null,
  updatedAt: null,
} satisfies ProductTagWithProductDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductTagWithProductDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

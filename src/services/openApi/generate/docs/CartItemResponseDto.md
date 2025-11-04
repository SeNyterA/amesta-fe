# CartItemResponseDto

## Properties

| Name        | Type                                        |
| ----------- | ------------------------------------------- |
| `id`        | number                                      |
| `userId`    | number                                      |
| `productId` | number                                      |
| `sku`       | string                                      |
| `quantity`  | number                                      |
| `product`   | [ProductResponseDto](ProductResponseDto.md) |
| `createdAt` | Date                                        |
| `updatedAt` | Date                                        |

## Example

```typescript
import type { CartItemResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "userId": 1,
  "productId": 1,
  "sku": PROD-001-RED-L,
  "quantity": 2,
  "product": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies CartItemResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CartItemResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

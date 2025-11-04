# OrderItemWithProductDto

## Properties

| Name              | Type                                  |
| ----------------- | ------------------------------------- |
| `id`              | number                                |
| `sku`             | string                                |
| `quantity`        | number                                |
| `unitPrice`       | number                                |
| `totalPrice`      | number                                |
| `productSnapshot` | object                                |
| `product`         | [ProductBasicDto](ProductBasicDto.md) |
| `createdAt`       | Date                                  |
| `updatedAt`       | Date                                  |

## Example

```typescript
import type { OrderItemWithProductDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "sku": PROD-001-RED-L,
  "quantity": 2,
  "unitPrice": 29.99,
  "totalPrice": 59.98,
  "productSnapshot": null,
  "product": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies OrderItemWithProductDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrderItemWithProductDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

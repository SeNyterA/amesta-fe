# UpdateOrderItemDto

## Properties

| Name        | Type   |
| ----------- | ------ |
| `productId` | number |
| `sku`       | string |
| `quantity`  | number |
| `unitPrice` | number |

## Example

```typescript
import type { UpdateOrderItemDto } from ''

// TODO: Update the object below with actual values
const example = {
  productId: null,
  sku: null,
  quantity: null,
  unitPrice: null,
} satisfies UpdateOrderItemDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateOrderItemDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

# AddToCartDto

## Properties

| Name        | Type   |
| ----------- | ------ |
| `productId` | number |
| `sku`       | string |
| `quantity`  | number |

## Example

```typescript
import type { AddToCartDto } from ''

// TODO: Update the object below with actual values
const example = {
  "productId": 1,
  "sku": PROD-001-RED-L,
  "quantity": 2,
} satisfies AddToCartDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AddToCartDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

# ProductVariantDto

## Properties

| Name     | Type                |
| -------- | ------------------- |
| `name`   | string              |
| `sku`    | string              |
| `units`  | string              |
| `price`  | number              |
| `images` | Array&lt;string&gt; |
| `stock`  | number              |

## Example

```typescript
import type { ProductVariantDto } from ''

// TODO: Update the object below with actual values
const example = {
  "name": Red - Large,
  "sku": PROD-001-RED-L,
  "units": pcs,
  "price": 99.99,
  "images": ["https://example.com/image1.jpg"],
  "stock": 100,
} satisfies ProductVariantDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductVariantDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

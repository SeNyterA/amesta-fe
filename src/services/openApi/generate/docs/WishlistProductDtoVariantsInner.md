# WishlistProductDtoVariantsInner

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
import type { WishlistProductDtoVariantsInner } from ''

// TODO: Update the object below with actual values
const example = {
  "name": Black,
  "sku": PROD-001-BLK,
  "units": pcs,
  "price": 99.99,
  "images": ["https://example.com/img.avif"],
  "stock": 50,
} satisfies WishlistProductDtoVariantsInner

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WishlistProductDtoVariantsInner
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

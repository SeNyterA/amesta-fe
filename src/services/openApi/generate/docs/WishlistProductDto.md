# WishlistProductDto

## Properties

| Name          | Type                                                                               |
| ------------- | ---------------------------------------------------------------------------------- |
| `id`          | number                                                                             |
| `spu`         | string                                                                             |
| `name`        | string                                                                             |
| `description` | object                                                                             |
| `price`       | number                                                                             |
| `totalStock`  | number                                                                             |
| `variants`    | [Array&lt;WishlistProductDtoVariantsInner&gt;](WishlistProductDtoVariantsInner.md) |
| `status`      | string                                                                             |
| `productTags` | [Array&lt;ProductTagDto&gt;](ProductTagDto.md)                                     |
| `createdAt`   | Date                                                                               |
| `updatedAt`   | Date                                                                               |

## Example

```typescript
import type { WishlistProductDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "spu": PROD-001,
  "name": Wireless Headphones,
  "description": High quality wireless headphones,
  "price": 99.99,
  "totalStock": 100,
  "variants": null,
  "status": ACTIVE,
  "productTags": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies WishlistProductDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WishlistProductDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

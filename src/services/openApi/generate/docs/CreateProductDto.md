# CreateProductDto

## Properties

| Name          | Type                                                   |
| ------------- | ------------------------------------------------------ |
| `spu`         | string                                                 |
| `name`        | string                                                 |
| `description` | string                                                 |
| `price`       | number                                                 |
| `variants`    | [Array&lt;ProductVariantDto&gt;](ProductVariantDto.md) |
| `tagIds`      | Array&lt;number&gt;                                    |

## Example

```typescript
import type { CreateProductDto } from ''

// TODO: Update the object below with actual values
const example = {
  "spu": PROD-001,
  "name": T-Shirt,
  "description": High quality cotton t-shirt,
  "price": 29.99,
  "variants": null,
  "tagIds": [1,2,3],
} satisfies CreateProductDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateProductDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

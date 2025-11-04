# ProductResponseDto

## Properties

| Name          | Type                                                         |
| ------------- | ------------------------------------------------------------ |
| `id`          | number                                                       |
| `spu`         | string                                                       |
| `name`        | string                                                       |
| `description` | object                                                       |
| `price`       | number                                                       |
| `totalStock`  | number                                                       |
| `variants`    | object                                                       |
| `status`      | string                                                       |
| `productTags` | [Array&lt;ProductTagWithTagDto&gt;](ProductTagWithTagDto.md) |
| `createdAt`   | Date                                                         |
| `updatedAt`   | Date                                                         |

## Example

```typescript
import type { ProductResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "spu": PROD-001,
  "name": T-Shirt,
  "description": High quality cotton t-shirt,
  "price": 29.99,
  "totalStock": 150,
  "variants": null,
  "status": ACTIVE,
  "productTags": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies ProductResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProductResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

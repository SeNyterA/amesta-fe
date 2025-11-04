# OrderResponseDto

## Properties

| Name              | Type                                                               |
| ----------------- | ------------------------------------------------------------------ |
| `id`              | number                                                             |
| `orderNumber`     | string                                                             |
| `status`          | string                                                             |
| `paymentStatus`   | string                                                             |
| `totalAmount`     | number                                                             |
| `shippingFee`     | number                                                             |
| `taxAmount`       | number                                                             |
| `discountAmount`  | number                                                             |
| `finalAmount`     | number                                                             |
| `shippingAddress` | object                                                             |
| `paymentMethod`   | object                                                             |
| `notes`           | object                                                             |
| `orderItems`      | [Array&lt;OrderItemWithProductDto&gt;](OrderItemWithProductDto.md) |
| `user`            | [OrderUserDto](OrderUserDto.md)                                    |
| `createdAt`       | Date                                                               |
| `updatedAt`       | Date                                                               |

## Example

```typescript
import type { OrderResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "orderNumber": ORD-1712345678901-5,
  "status": null,
  "paymentStatus": null,
  "totalAmount": 120.5,
  "shippingFee": 0,
  "taxAmount": 0,
  "discountAmount": 0,
  "finalAmount": 120.5,
  "shippingAddress": null,
  "paymentMethod": COD,
  "notes": Please deliver between 9am-6pm,
  "orderItems": null,
  "user": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies OrderResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OrderResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

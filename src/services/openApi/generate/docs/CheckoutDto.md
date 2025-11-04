# CheckoutDto

## Properties

| Name              | Type                |
| ----------------- | ------------------- |
| `cartItemIds`     | Array&lt;number&gt; |
| `shippingAddress` | object              |
| `paymentMethod`   | string              |
| `notes`           | string              |

## Example

```typescript
import type { CheckoutDto } from ''

// TODO: Update the object below with actual values
const example = {
  "cartItemIds": [1,2,3],
  "shippingAddress": {"street":"123 Main Street","city":"Hanoi","district":"Cau Giay","ward":"Dich Vong","country":"Vietnam","zipCode":"100000","phone":"+84901234567","recipientName":"John Doe"},
  "paymentMethod": COD,
  "notes": Please deliver in the morning,
} satisfies CheckoutDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CheckoutDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

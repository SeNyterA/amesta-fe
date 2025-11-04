# AdminUpdateOrderDto

## Properties

| Name         | Type                                                     |
| ------------ | -------------------------------------------------------- |
| `orderItems` | [Array&lt;UpdateOrderItemDto&gt;](UpdateOrderItemDto.md) |

## Example

```typescript
import type { AdminUpdateOrderDto } from ''

// TODO: Update the object below with actual values
const example = {
  orderItems: null,
} satisfies AdminUpdateOrderDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminUpdateOrderDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

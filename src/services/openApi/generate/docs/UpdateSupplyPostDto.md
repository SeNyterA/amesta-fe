# UpdateSupplyPostDto

## Properties

| Name              | Type   |
| ----------------- | ------ |
| `title`           | string |
| `descriptionHtml` | string |
| `descriptionText` | string |
| `status`          | string |

## Example

```typescript
import type { UpdateSupplyPostDto } from ''

// TODO: Update the object below with actual values
const example = {
  "title": Need suppliers for electronic components,
  "descriptionHtml": <h1>Electronic Components Needed</h1><p>We are looking for suppliers of <strong>Arduino boards</strong>, sensors, and LEDs.</p>,
  "descriptionText": Electronic Components Needed. We are looking for suppliers of Arduino boards, sensors, and LEDs.,
  "status": ACTIVE,
} satisfies UpdateSupplyPostDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateSupplyPostDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

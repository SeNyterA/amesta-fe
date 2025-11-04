# SupplyPostDto

## Properties

| Name              | Type                                    |
| ----------------- | --------------------------------------- |
| `id`              | number                                  |
| `title`           | string                                  |
| `descriptionHtml` | string                                  |
| `descriptionText` | string                                  |
| `status`          | string                                  |
| `createdBy`       | number                                  |
| `createdByUser`   | [CreatedByUserDto](CreatedByUserDto.md) |
| `count`           | object                                  |
| `isLiked`         | boolean                                 |
| `createdAt`       | Date                                    |
| `updatedAt`       | Date                                    |

## Example

```typescript
import type { SupplyPostDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "title": Need suppliers for electronic components,
  "descriptionHtml": <h1>Electronic Components Needed</h1><p>We are looking for suppliers.</p>,
  "descriptionText": Electronic Components Needed. We are looking for suppliers.,
  "status": ACTIVE,
  "createdBy": 1,
  "createdByUser": null,
  "count": 5,
  "isLiked": false,
  "createdAt": null,
  "updatedAt": null,
} satisfies SupplyPostDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SupplyPostDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

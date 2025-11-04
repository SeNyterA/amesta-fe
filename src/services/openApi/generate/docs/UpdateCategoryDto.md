# UpdateCategoryDto

## Properties

| Name          | Type   |
| ------------- | ------ |
| `name`        | string |
| `description` | string |
| `parentId`    | number |

## Example

```typescript
import type { UpdateCategoryDto } from ''

// TODO: Update the object below with actual values
const example = {
  "name": Electronics,
  "description": Electronic devices and gadgets,
  "parentId": 1,
} satisfies UpdateCategoryDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateCategoryDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

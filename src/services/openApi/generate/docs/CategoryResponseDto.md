# CategoryResponseDto

## Properties

| Name          | Type   |
| ------------- | ------ |
| `id`          | number |
| `name`        | string |
| `description` | object |
| `parentId`    | object |
| `path`        | object |
| `createdAt`   | Date   |
| `updatedAt`   | Date   |

## Example

```typescript
import type { CategoryResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "name": Electronics,
  "description": Electronic devices and gadgets,
  "parentId": 1,
  "path": 1.2.3,
  "createdAt": null,
  "updatedAt": null,
} satisfies CategoryResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CategoryResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

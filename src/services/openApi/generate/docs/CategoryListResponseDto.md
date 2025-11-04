# CategoryListResponseDto

## Properties

| Name   | Type                                                       |
| ------ | ---------------------------------------------------------- |
| `code` | string                                                     |
| `data` | [Array&lt;CategoryResponseDto&gt;](CategoryResponseDto.md) |

## Example

```typescript
import type { CategoryListResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  code: SUCCESS,
  data: [
    {
      id: 1,
      name: 'Electronics',
      description: 'Electronic devices',
      parentId: null,
      path: '1',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    },
  ],
} satisfies CategoryListResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CategoryListResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

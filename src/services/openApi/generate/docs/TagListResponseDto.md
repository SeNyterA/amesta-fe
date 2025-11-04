# TagListResponseDto

## Properties

| Name   | Type                                             |
| ------ | ------------------------------------------------ |
| `code` | string                                           |
| `data` | [Array&lt;TagResponseDto&gt;](TagResponseDto.md) |

## Example

```typescript
import type { TagListResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  code: SUCCESS,
  data: [
    {
      id: 1,
      name: 'Electronics',
      slug: 'electronics',
      color: '#3B82F6',
      _count: { productTags: 5 },
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    },
  ],
} satisfies TagListResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TagListResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

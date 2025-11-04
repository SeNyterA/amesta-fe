# CartListResponseDto

## Properties

| Name   | Type                                                       |
| ------ | ---------------------------------------------------------- |
| `code` | string                                                     |
| `data` | [Array&lt;CartItemResponseDto&gt;](CartItemResponseDto.md) |

## Example

```typescript
import type { CartListResponseDto } from ''

// TODO: Update the object below with actual values
const example = {
  code: SUCCESS,
  data: [
    {
      id: 1,
      userId: 1,
      productId: 1,
      sku: 'PROD-001-RED-L',
      quantity: 2,
      product: {
        id: 1,
        spu: 'PROD-001',
        name: 'T-Shirt',
        price: 29.99,
        totalStock: 100,
        variants: null,
        status: 'ACTIVE',
        productTags: [
          {
            productId: 1,
            tagId: 1,
            tag: {
              id: 1,
              name: 'Electronics',
              slug: 'electronics',
              color: '#3B82F6',
              createdAt: '2024-01-01T00:00:00.000Z',
              updatedAt: '2024-01-01T00:00:00.000Z',
            },
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
          },
        ],
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
    },
  ],
} satisfies CartListResponseDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CartListResponseDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

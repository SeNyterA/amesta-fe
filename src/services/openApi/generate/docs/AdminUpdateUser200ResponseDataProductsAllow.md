# AdminUpdateUser200ResponseDataProductsAllow

## Properties

| Name              | Type                |
| ----------------- | ------------------- |
| `tags`            | Array&lt;number&gt; |
| `includeProducts` | Array&lt;number&gt; |
| `excludeProducts` | Array&lt;number&gt; |

## Example

```typescript
import type { AdminUpdateUser200ResponseDataProductsAllow } from ''

// TODO: Update the object below with actual values
const example = {
  tags: [1, 2, 3],
  includeProducts: [10, 20],
  excludeProducts: [15],
} satisfies AdminUpdateUser200ResponseDataProductsAllow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(
  exampleJSON,
) as AdminUpdateUser200ResponseDataProductsAllow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

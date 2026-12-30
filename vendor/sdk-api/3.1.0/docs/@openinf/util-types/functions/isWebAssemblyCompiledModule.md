[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isWebAssemblyCompiledModule

# Function: isWebAssemblyCompiledModule()

```ts
function isWebAssemblyCompiledModule(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-web-assembly-compiled-module.ts:33](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-web-assembly-compiled-module.ts#L33)

Detects whether `value` is a compiled
[`WebAssembly.Module`](https://mdn.io/WebAssembly/Module) instance.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a `WebAssembly.Module`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isWebAssemblyCompiledModule } from '@openinf/util-types';

// The bytes of a module are not yet a module; compiling them with
// `new WebAssembly.Module(bytes)` gives one, for which this is `true`.
const bytes = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]);

isWebAssemblyCompiledModule(bytes); // ↪ false
isWebAssemblyCompiledModule({}); // ↪ false
```

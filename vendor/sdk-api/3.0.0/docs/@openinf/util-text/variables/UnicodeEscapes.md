[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / UnicodeEscapes

# Variable: UnicodeEscapes

```ts
const UnicodeEscapes: object;
```

Defined in: [packages/util-text/src/types.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-text/src/types.ts#L23)

The Unicode characters the text helpers print, such as the curly quotes
`curlyQuote` wraps a string in.

## Type Declaration

### ellipsis

```ts
readonly ellipsis: "…" = '…';
```

### errorSymbol

```ts
readonly errorSymbol: "ⓧ" = 'ⓧ';
```

### infoSymbol

```ts
readonly infoSymbol: "ⓘ" = 'ⓘ';
```

### leftDoubleQuotes

```ts
readonly leftDoubleQuotes: "“" = '“';
```

### midlineEllipsis

```ts
readonly midlineEllipsis: "⋯" = '⋯';
```

### rightDoubleQuotes

```ts
readonly rightDoubleQuotes: "”" = '”';
```

### warningSymbol

```ts
readonly warningSymbol: "⚠" = '⚠';
```

## Since

1.0.0

## See

 - [`console.assert`](https://console.spec.whatwg.org/#assert) in the Console Standard
 - [`console`](https://developer.mozilla.org/en-US/docs/Web/API/console) on MDN

## Example

```ts
import { UnicodeEscapes } from '@openinf/util-text';

UnicodeEscapes.ellipsis; // ↪ '…'
UnicodeEscapes.warningSymbol; // ↪ '⚠'
```

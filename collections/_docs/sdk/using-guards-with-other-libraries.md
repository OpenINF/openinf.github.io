---
title: Using Guards With Other Libraries
key_point: Short examples for AI libraries, forms, routes and settings.
description: >-
  How to use an OpenINF guard as the answer of a language model, the input of a
  tool, a request body, a form or a set of environment variables, with an
  example for each library.
---

Many libraries take any validator that follows
[Standard Schema](https://standardschema.dev), and `toStandardSchema` makes one
from a guard. The examples need version 3.1 or later of the SDK, and
[Versions](#versions) names the version of each library they were run with. An
older one may refuse a guard, or take it and check nothing.

Each example is complete except for your own API key, and uses one of these two
files:

```ts
// order.ts
import {
  hasInterface,
  isArrayOf,
  isNull,
  isNumber,
  isString,
  or,
  toStandardSchema,
} from '@openinf/util-core';

export interface Order {
  customer: string;
  items: { name: string; count: number }[];
  note: string | null;
}

const isOrder = hasInterface<Order>('Order', {
  customer: isString,
  items: isArrayOf(
    hasInterface<{ name: string; count: number }>('Item', {
      name: isString,
      count: isNumber,
    })
  ),
  note: or(isString, isNull),
});

export const order = toStandardSchema(isOrder);
```

```ts
// forecast.ts
import {
  hasInterface,
  isNumber,
  isString,
  toStandardSchema,
} from '@openinf/util-core';

export interface ForecastQuery {
  city: string;
  days: number;
}

export const forecastQuery = toStandardSchema(
  hasInterface<ForecastQuery>('ForecastQuery', {
    city: isString,
    days: isNumber,
  })
);
```

## The answer of a model

A model can be asked to answer with data in a set shape. The library sends the
JSON Schema of the guard along with the question, and checks the answer with the
guard. An answer that does not pass is an error, so what you read afterward has
the type of the guard.

The guards used here bring their JSON Schema with them. A guard of your own
needs one to describe itself to a model, as
[Checking the Shape of Data](https://open.inf.is/docs/sdk/guides/checking-data/)
shows.

Ask for every property, and let one that may be unknown be `null`, as `note` is
above. OpenAI's strict mode, which most of these libraries use, refuses a schema
in which a property can be left out, so prefer `null` to `optional` here. It
also needs an object on the outside, and refuses `isTupleOf` and `isRecordOf`. A
list of objects with a name and a value does the work of a record.

### Vercel AI SDK

This needs version 6.0.30 or later:

```ts
import { openai } from '@ai-sdk/openai';
import { generateText, Output } from 'ai';
import { order } from './order.ts';

const { output } = await generateText({
  model: openai('gpt-5'),
  prompt: 'Two pencils for Ada Lovelace, please.',
  output: Output.object({ schema: order }),
});

console.log(output.customer);
```

### OpenAI SDK

```ts
import OpenAI from 'openai';
import { standardTextFormat } from 'openai/helpers/standard-schema';
import { order } from './order.ts';

const client = new OpenAI();

const response = await client.responses.parse({
  model: 'gpt-5',
  input: 'Two pencils for Ada Lovelace, please.',
  text: { format: standardTextFormat(order, 'order') },
});

console.log(response.output_parsed?.customer);
```

### Anthropic SDK

```ts
import Anthropic from '@anthropic-ai/sdk';
import { betaStandardSchemaOutputFormat } from '@anthropic-ai/sdk/helpers/beta/standard-schema';
import { order } from './order.ts';

const client = new Anthropic();

const message = await client.beta.messages.parse({
  model: 'claude-opus-5-6',
  max_tokens: 1024,
  messages: [
    { role: 'user', content: 'Two pencils for Ada Lovelace, please.' },
  ],
  output_config: { format: betaStandardSchemaOutputFormat(order) },
});

console.log(message.parsed_output?.customer);
```

### OpenAI Agents SDK

```ts
import { Agent, run } from '@openai/agents';
import { order } from './order.ts';

const reader = new Agent({
  name: 'Order reader',
  model: 'gpt-5',
  outputType: order,
});

const result = await run(reader, 'Two pencils for Ada Lovelace, please.');

console.log(result.finalOutput?.customer);
```

### TanStack AI

```ts
import { chat } from '@tanstack/ai';
import { openaiText } from '@tanstack/ai-openai';
import { order } from './order.ts';

const answer = await chat({
  adapter: openaiText('gpt-5'),
  threadId: 'order-1',
  messages: [
    { role: 'user', content: 'Two pencils for Ada Lovelace, please.' },
  ],
  outputSchema: order,
});

console.log(answer.customer);
```

### LangChain

```ts
import { ChatOpenAI } from '@langchain/openai';
import { order } from './order.ts';

const reader = new ChatOpenAI({ model: 'gpt-5' }).withStructuredOutput(order);
const answer = await reader.invoke('Two pencils for Ada Lovelace, please.');

console.log(answer.customer);
```

## The input of a tool

The same kind of schema describes a tool to a model, and checks each call before
your code runs. There is an example for the Vercel AI SDK in
[Checking the Shape of Data](https://open.inf.is/docs/sdk/guides/checking-data/),
and one for an MCP server in
[Checking What an Agent Sends Your Tool](https://open.inf.is/docs/sdk/guides/checking-tool-input/).

### Tools in the Anthropic SDK

```ts
import Anthropic from '@anthropic-ai/sdk';
import { betaStandardSchemaTool } from '@anthropic-ai/sdk/helpers/beta/standard-schema';
import { forecastQuery } from './forecast.ts';

const client = new Anthropic();

const forecast = betaStandardSchemaTool({
  name: 'forecast',
  description: 'The weather of the coming days',
  inputSchema: forecastQuery,
  run: ({ city, days }) => `${city}: sun for ${days} days`,
});

const message = await client.beta.messages.toolRunner({
  model: 'claude-opus-5-6',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Will it rain in Oslo?' }],
  tools: [forecast],
});

console.log(message.content);
```

### Tools in the OpenAI Agents SDK

```ts
import { Agent, run, tool } from '@openai/agents';
import { forecastQuery } from './forecast.ts';

const forecast = tool({
  name: 'forecast',
  description: 'The weather of the coming days',
  parameters: forecastQuery,
  execute: async ({ city, days }) => `${city}: sun for ${days} days`,
});

const helper = new Agent({
  name: 'Weather helper',
  model: 'gpt-5',
  tools: [forecast],
});

const result = await run(helper, 'Will it rain in Oslo?');

console.log(result.finalOutput);
```

A property made with `optional` works here, although the tool is in strict mode.
The SDK asks the model for `null` instead, and leaves the property out of what
your function gets.

### Tools in LangChain

LangChain does not check a call against a guard given as a Standard Schema. Give
it the JSON Schema of the guard, which version 1 or later does check:

```ts
import { tool } from '@langchain/core/tools';
import { type ForecastQuery, forecastQuery } from './forecast.ts';

const forecast = tool(
  async (query) => {
    const { city, days } = query as ForecastQuery;
    return `${city}: sun for ${days} days`;
  },
  {
    name: 'forecast',
    description: 'The weather of the coming days',
    schema: forecastQuery['~standard'].jsonSchema.input({
      target: 'draft-2020-12',
    }),
  }
);

console.log(await forecast.invoke({ city: 'Oslo', days: 3 }));
```

## Requests, forms and settings

### Hono

```ts
import { sValidator } from '@hono/standard-validator';
import { Hono } from 'hono';
import { forecastQuery } from './forecast.ts';

const app = new Hono();

app.post('/forecast', sValidator('json', forecastQuery), (c) => {
  const { city, days } = c.req.valid('json');
  return c.text(`${city}: sun for ${days} days`);
});

export default app;
```

A request that does not pass gets the status 400, with what was expected.

### tRPC

```ts
import { initTRPC } from '@trpc/server';
import { forecastQuery } from './forecast.ts';

const t = initTRPC.create();

export const router = t.router({
  forecast: t.procedure
    .input(forecastQuery)
    .query(({ input }) => `${input.city}: sun for ${input.days} days`),
});
```

### React Hook Form

```jsx
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { useForm } from 'react-hook-form';
import { forecastQuery } from './forecast.ts';

export function ForecastForm() {
  const { register, handleSubmit, formState } = useForm({
    resolver: standardSchemaResolver(forecastQuery),
  });
  return (
    <form onSubmit={handleSubmit((query) => console.log(query.city))}>
      <label>
        City <input {...register('city')} />
      </label>
      <label>
        Days{' '}
        <input
          type="number"
          {...register('days', {
            setValueAs: (text) => (text === '' ? undefined : Number(text)),
          })}
        />
      </label>
      <p>{formState.errors.days?.message}</p>
      <button>Ask</button>
    </form>
  );
}
```

A field holds text, and a guard leaves values as they are, so `setValueAs` turns
the text into a number before the check. An empty field becomes `undefined`,
which the guard refuses. With `valueAsNumber` it would be `NaN`, which
`isNumber` lets through.

### T3 Env

```ts
import { isString, toStandardSchema } from '@openinf/util-core';
import { createEnv } from '@t3-oss/env-core';

export const env = createEnv({
  server: { DATABASE_URL: toStandardSchema(isString) },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
```

An environment variable is text or missing, so check it with a guard for
strings. An empty text is a string too, and `emptyStringAsUndefined` has it
count as missing.

## Versions

| Library           | Packages                                              |
| ----------------- | ----------------------------------------------------- |
| Vercel AI SDK     | `ai` 7.1.23, `@ai-sdk/openai` 4.0.145                 |
| OpenAI SDK        | `openai` 7.83.0                                       |
| Anthropic SDK     | `@anthropic-ai/sdk` 1.25.0                            |
| OpenAI Agents SDK | `@openai/agents` 0.25.0                               |
| TanStack AI       | `@tanstack/ai` 1.16.0, `@tanstack/ai-openai` 1.5.0    |
| LangChain         | `@langchain/core` 1.5.7, `@langchain/openai` 1.9.1    |
| Hono              | `hono` 5.0.7, `@hono/standard-validator` 0.4.3        |
| tRPC              | `@trpc/server` 11.37.2                                |
| React Hook Form   | `react-hook-form` 7.94.0, `@hookform/resolvers` 7.1.2 |
| T3 Env            | `@t3-oss/env-core` 0.13.11                            |

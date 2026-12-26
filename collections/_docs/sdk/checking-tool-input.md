---
title: Checking What an Agent Sends Your Tool
key_point: Give an MCP tool a guard, and the agent reads what was wrong.
description: >-
  How to check the input of an MCP tool with OpenINF guards, so that an agent
  that sends a wrong value is told which one and what was expected.
---

An agent fills in a tool's input by itself, and sometimes gets it wrong. When
the answer says which value was wrong and what belongs there, the agent has what
it needs to correct its next call. OpenINF guards already carry those words.

## Give a tool a guard

This is a tool for the official TypeScript package for MCP servers, version 2:

```ts
import { fromJsonSchema, McpServer } from '@modelcontextprotocol/server';
import { hasInterface, isOneOf, toStandardSchema } from '@openinf/util-core';
import { isPositiveInteger } from '@openinf/util-number';

interface Refund {
  cents: number;
  reason: 'damaged' | 'late';
}

const isRefund = hasInterface<Refund>('Refund', {
  cents: isPositiveInteger,
  reason: isOneOf('damaged', 'late'),
});

// What the agent is told before it calls.
const described = fromJsonSchema<Refund>({
  type: 'object',
  properties: {
    cents: { type: 'integer', minimum: 1, description: 'In cents' },
    reason: { enum: ['damaged', 'late'] },
  },
  required: ['cents', 'reason'],
});

const inputSchema = {
  '~standard': {
    ...toStandardSchema(isRefund)['~standard'],
    jsonSchema: described['~standard'].jsonSchema,
  },
};

const server = new McpServer({ name: 'shop', version: '1.0.0' });

server.registerTool(
  'refund',
  { description: 'Refunds an order', inputSchema },
  async ({ cents, reason }) => ({
    content: [{ type: 'text', text: `Refunded ${cents} cents: ${reason}` }],
  })
);
```

The JSON Schema describes the input to the agent, and the guard decides what is
let in. The handler runs only for a value that passed, with its type known.

## What the agent reads

Suppose the agent sends `{ "cents": 0, "reason": "broken" }`. The handler does
not run, and the agent gets this back, which is wrapped here to fit:

```text
Input validation error: Invalid arguments for tool refund:
cents: Expected value to be a positive integer,
reason: Expected value to be one of 'damaged', 'late'
```

Every value that is wrong is named at once, so one more call can fix them all.

## Before you rely on it

A clear error helps an agent send a value that passes. It cannot tell whether
the value is true. For anything that costs money or cannot be undone, look up
the facts yourself, such as the price of the order, and ask a person to confirm.

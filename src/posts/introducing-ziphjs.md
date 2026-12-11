---
title: 'Introducing ziphjs'
date: '2026-11-25'
excerpt: 'Our JavaScript and TypeScript SDK for Ziph is here. Add WhatsApp and SMS messaging to your server-side application with a few lines of code.'
tags: ['Open Source', 'Engineering']
authors: ['Team']
draft: false
---

We've released [ziphjs](https://github.com/spikenardco/ziphjs), our JavaScript and TypeScript SDK for [Ziph](/blog/introducing-ziph).

You can now send WhatsApp and SMS messages from your Node.js application without writing the HTTP integration yourself. Use it to send an order update from a server route or add notifications to a background job.

## From installation to your first message

Install the package from npm:

```bash
npm install ziphjs
```

Create a client with your server-side API key, then send:

```javascript
import { ZiphClient } from 'ziphjs';

const client = new ZiphClient({
  apiKey: process.env.ZIPH_API_KEY,
});

const { data: message } = await client.sendText({
  channel_type: 'whatsapp',
  to: '+23276123456',
  text: 'Order 42 is ready for collection.',
  idempotencyKey: 'order-42-ready',
});

console.log(message.id, message.status);
```

Change the channel to `sms` for an SMS notification. Keep your API key on the server.

## Built for JavaScript and TypeScript projects

The first release supports text messages, WhatsApp images, and interactive lists and buttons. TypeScript declarations give you editor suggestions for request fields and responses, whether your project uses TypeScript or JavaScript.

The package has no runtime dependencies and requires Node.js 20 or later. Idempotency keys help prevent duplicate sends when you retry the same notification. The SDK leaves retry decisions to your application.

## Start building

You'll need a Ziph account, an API key, and a connected number for WhatsApp. The [SDK guide](https://ziph.dev/docs/sdk) covers setup and message examples.

ziphjs is open source. [Browse the code](https://github.com/spikenardco/ziphjs), try it in your application, and [open an issue](https://github.com/spikenardco/ziphjs/issues) if something gets in your way.

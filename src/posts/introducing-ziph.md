---
title: 'Introducing Ziph'
date: '2026-11-20'
excerpt: 'We built Ziph for indie developers who want affordable WhatsApp and SMS messaging for small apps. It also started with a challenge: could we build the infrastructure ourselves?'
tags: ['Product', 'Engineering']
authors: ['Team']
draft: false
---

[Ziph](https://ziph.dev) is now available: WhatsApp and SMS messaging for indie developers and small apps.

We kept seeing indie developers pay more than they wanted to send messages from a small app. Large providers and their alternatives could make a modest feature expensive, and we were tired of fighting the platform to get it working. We wanted an affordable way to add messaging without so much friction.

Ziph also began as a hobby project. Building messaging infrastructure sounded like a fun challenge, and we wanted to see how much we could build ourselves. Keeping it affordable for other developers gave that challenge a practical goal.

With Ziph, you connect a WhatsApp number, create an API key, and start sending messages from your application. The dashboard gives your team a place to manage those connections and follow message status.

## WhatsApp and SMS in one integration

Use WhatsApp for conversations and messages that need more than plain text. Send a product image, share an update, or offer customers a choice through interactive buttons and menus. Connect your number using a QR code or phone pairing code, then send through the API.

SMS covers text notifications through a separately configured service and segment allowance. Your application uses the same messaging endpoint to choose the channel that fits the notification.

For a shop, that could mean a WhatsApp collection notice with a photo of an order. For an appointment service, it could be an SMS reminder. You choose the channel for each send.

## Give customers a way to reply

Ziph can forward incoming WhatsApp messages to your application through signed webhooks. Use replies to start a support conversation or feed a customer response into an existing workflow.

## Manage messaging from one dashboard

The dashboard brings together connected numbers, API keys, message records, and usage. Your team can check a connection or inspect a message's status without building its own administration screens.

The API also supports idempotency keys, which help prevent duplicate sends when your application retries a request. Setup and sending examples are in the [quickstart](https://ziph.dev/docs/quickstart).

## Try Ziph

New workspaces get a seven-day WhatsApp trial with one number and 50 messages. SMS has a separate allowance.

[Create your workspace](https://ziph.dev/register), connect a number, and send your first message. If you're building a small app and messaging has felt too expensive or cumbersome, give Ziph a try.

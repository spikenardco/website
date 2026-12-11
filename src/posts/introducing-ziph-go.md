---
title: 'Introducing ziph-go'
date: '2026-12-01'
excerpt: 'Send WhatsApp and SMS messages from Go with our new Ziph SDK. Built for Go services, with typed requests and no third-party dependencies.'
tags: ['Open Source', 'Engineering']
authors: ['Team']
draft: false
---

[ziph-go](https://github.com/spikenardco/ziph-go) is now available. Go developers can use [Ziph](/blog/introducing-ziph) to send WhatsApp and SMS messages directly from their applications.

Following the release of [ziphjs](/blog/introducing-ziphjs), we're bringing the same messaging capabilities to Go. Add an order notification to an existing service, send appointment reminders from a worker, or share an image with a customer through WhatsApp.

## Messaging that fits your Go application

The SDK supports text messages, WhatsApp images, and interactive actions and menus. Typed requests make message fields available in your editor, and API errors work with Go's standard error handling.

Every send accepts a context, so it fits the deadlines and cancellation your service already uses. Explicit idempotency keys help prevent duplicate sends when retrying a notification. Your application decides when to retry.

ziph-go uses only the standard library and requires Go 1.24 or later.

## Get started

Install the module:

```bash
go get github.com/spikenardco/ziph-go
```

Create a Ziph workspace, connect your WhatsApp number, and generate an API key. The [repository's quickstart](https://github.com/spikenardco/ziph-go#quick-start) includes a complete example you can adapt to your service. SMS uses a separate segment allowance.

The SDK is open source. [Explore ziph-go](https://github.com/spikenardco/ziph-go) or [share feedback](https://github.com/spikenardco/ziph-go/issues) as you build your integration.

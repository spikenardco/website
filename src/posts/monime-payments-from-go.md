---
title: 'Monime payments from Go'
date: '2026-11-25'
excerpt: 'monime-go v0.2.0 is out. Our unofficial Go SDK makes it easier to add Monime payment collection and payouts to your application.'
tags: ['Open Source', 'Engineering']
authors: ['Team']
draft: false
---

We've released [monime-go v0.2.0](https://github.com/spikenardco/monime-go/releases/tag/v0.2.0), an update to our unofficial Go SDK for Monime.

After building [monimejs](/blog/building-a-payment-sdk), we wanted Go developers to have a convenient way to work with the same payments API. monime-go brings payment collection and payouts into your Go application without requiring you to build and maintain an HTTP client for each operation.

## Add payments to your Go service

Use the SDK to create payment codes, look up payments, and initiate payouts. It also covers bank and provider lookups, with typed inputs and responses to help you build the integration in your editor.

For a business collecting payments against invoices, that means creating a payment code and checking its status from the same client. Go services can keep that work alongside their existing application logic.

## What's new in v0.2.0

Payment operations are now methods directly on the client, including `CreatePaymentCode`, `GetPayment`, and `CreatePayout`. The updated interface makes the operation you need easier to find and call.

The SDK includes explicit idempotency keys and automatic retries for supported requests. Context support and standard Go errors let payment calls fit into your service's existing request handling.

It requires Go 1.24 or later and has no third-party dependencies. Existing users should check the [updated documentation](https://github.com/spikenardco/monime-go/tree/v0.2.0) before upgrading: this release changes the client interface.

## Try monime-go

Install the module:

```bash
go get github.com/spikenardco/monime-go
```

You'll need a Monime space ID and access token. The [quickstart](https://github.com/spikenardco/monime-go#quick-start) walks through creating a payment code. Use test credentials to check your payment flow before going live.

monime-go is an independent, open-source project. [Browse the repository](https://github.com/spikenardco/monime-go) and [let us know](https://github.com/spikenardco/monime-go/issues) which payment workflows you're building.

---
title: Amazon Bedrock vs. OpenRouter and AI Gateways
description: >-
  Compare Amazon Bedrock, OpenRouter, and self-hosted AI gateways by where
  inference runs, how failover works, and who handles your data.
date: '2026-11-30'
category: Practical AI
tags:
  - Amazon Bedrock
  - OpenRouter
  - AI Gateways
  - LLM Model Routing
  - AI Engineering
cover: /illustrations/articles/amazon-bedrock-openrouter-cover.png
coverAlt: >-
  An application can call Bedrock directly, use OpenRouter to select an
  inference provider, or use a self-hosted gateway to route to an approved provider.
coverWidth: 1200
coverHeight: 630
takeaway: >-
  Choose where inference can run first. Add a gateway when you need one place to
  enforce routing, fallback, and spending rules across providers.
draft: false
---
In production AI systems, **AWS Bedrock** and **AI Gateways** (such as **OpenRouter**, **LiteLLM**, or **Portkey**) are mentioned because both expose multi-model inference behind unified APIs.

Architecturally, however, they occupy different layers of the stack:

- **AWS Bedrock is a managed inference and compute platform.** AWS hosts the model weights on its own infrastructure inside your AWS security boundary.
- **OpenRouter (and other AI gateways) is a control and routing layer.** It operates as a reverse proxy in front of multiple upstream inference providers—including OpenAI, Anthropic, open-weight hosts, and even AWS Bedrock itself—to handle schema normalization, cross-provider failover, and centralized governance.

&#xA;Amazon Bedrock and OpenRouter both let your app call models from different labs through one API. The difference shows up after you send the prompt. **Bedrock runs inference on AWS-managed infrastructure. OpenRouter routes your request to a provider that runs inference, and that provider can be Bedrock.**

## Food Analogy

Imagine your company needs to provide lunch for 500 employees every day.

- **Bedrock is like a cafeteria run by a contractor.** One operator runs the kitchen and serves recipes from different chefs. With Bedrock, AWS runs the inference service and you use IAM to control who can call it.
- **OpenRouter is like Swiggy, Zomato, or DoorDash.** You use one menu and one checkout, and the app sends your order to an eligible kitchen. If a kitchen is unavailable, the routing policy can send the order to another one.
- **A self-hosted gateway like LiteLLM is a dispatch desk you run yourself.** You set the rules for which kitchens can take each order, including the AWS-run kitchen.

## Follow one request to inference

```diagram
{"title":"Three request paths to model inference","layout":"comparison","input":{"label":"Application","detail":"Sends a prompt to one API."},"steps":[{"label":"Amazon Bedrock directly","detail":"Your app calls Bedrock. AWS runs inference."},{"label":"OpenRouter","detail":"A hosted gateway selects an eligible provider and forwards the request."},{"label":"Self-hosted gateway","detail":"Your gateway applies policy, then forwards the request to Bedrock or another approved provider."}],"caption":"A gateway can sit in front of Bedrock. The chosen upstream runs the model."}
```

| Decision                         | Bedrock directly                                                                    | OpenRouter                                                         | Self-hosted gateway                                                  |
| -------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Who handles the request?         | Your app and AWS's managed inference service                                        | Your app, OpenRouter, and the selected upstream                    | Your app, your gateway, and the selected upstream                    |
| What can change during failover? | AWS can route within the destinations of a supported cross-Region inference profile | Provider, or model if you configure model fallbacks                | The deployments, providers, or models your policy allows             |
| Where do controls live?          | AWS IAM, endpoint policies, inference profiles, and service settings                | OpenRouter routing preferences, privacy settings, and guardrails   | Gateway configuration, virtual keys, and upstream controls           |
| What do you operate and pay for? | AWS integration and Bedrock usage                                                   | Client integration and OpenRouter usage, with credit or BYOK terms | Gateway availability, upgrades, and storage alongside upstream usage |

## Amazon Bedrock: choose where inference runs

To evaluate AWS Bedrock against external AI gateways, it helps to understand how Bedrock actually routes, authenticates, and stores requests. Unlike calling a single third-party API endpoint, Bedrock separates **API protocol support**, **network connectivity**, **geographic routing**, and **data retention** into distinct configuration layers. [AWS inference endpoints](https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html)

![An application uses an IAM role and an interface VPC endpoint to call AWS-managed Bedrock over PrivateLink. Bedrock runs inference and applies the chosen routing and retention settings.](/illustrations/articles/amazon-bedrock-direct-inference.png "Pattern 1. Direct Bedrock inference over AWS PrivateLink.")

### 1. Endpoints and API Formats

Bedrock provides two endpoints depending on which API format and features you need:

- **`bedrock-runtime` (Main Endpoint):** Supports AWS’s native **`InvokeModel`** (model-specific JSON) and **`Converse`** (a single unified AWS format) APIs. It also supports OpenAI-compatible **`Chat Completions`** and **`Responses`** APIs, plus the **Anthropic `Messages`** API. Here, the `Responses` API runs synchronously and uses client-side tools (your backend executes tool calls).
- **`bedrock-mantle` (Specialized Endpoint):** Built specifically for OpenAI-compatible and Anthropic `Messages` workloads. It unlocks **background mode** (async execution) and **server-side tools** (tools executed automatically by AWS) on the `Responses` API.

Because feature and model support varies by endpoint and AWS Region, always verify your exact model, endpoint, and Region combination before building.

### 2. Authentication and Private Networking

- **Authentication:** Apps running on AWS can authenticate using an **IAM role** with signed requests (no static keys needed). For external tools or standard OpenAI/Anthropic SDKs, Bedrock also supports **bearer API keys**.
- **Private Connectivity:** Adding an **Interface VPC Endpoint (AWS PrivateLink)** keeps traffic between your VPC and Bedrock completely off the public internet.

PrivateLink gives your VPC a private connection to Bedrock. AWS runs the inference service, and the inference profile determines which Regions can process the request. [AWS PrivateLink for Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html)

### 3. Data Residency (`Inference Profiles`)

Calling a Bedrock endpoint in a specific Region (like Mumbai) does not automatically keep your data in that country. Routing is controlled by the **inference profile** you pass in your request:

- **Geographic Profiles:** Keep traffic inside specific borders. For example, India geographic profiles route supported models strictly between **Mumbai (`ap-south-1`)** and **Hyderabad (`ap-south-2`)**.
- **Global Profiles:** Route requests across Regions worldwide for higher capacity. A call to the Mumbai endpoint with a global profile can still be processed outside India.

### 4. Data Retention and Logging

Private networking, processing location, and data storage are separate decisions. Three independent settings control whether your prompts are saved:

1. **Retention Mode (`default` vs. `none`):** In `default` mode, retention depends on the model. AWS may retain prompts and responses for abuse prevention. In `none` mode, AWS skips durable storage of inference content and limits access to models eligible for zero data retention. [Bedrock data retention](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html)
2. **`store: false` (Responses API):** Passing `store: false` prevents the `Responses` API from saving outputs for later retrieval, but it does not disable underlying model safety retention.
3. **Invocation & App Logs:** Separately from model retention, check whether **Bedrock Invocation Logging** (which writes request/response bodies to your S3 or CloudWatch) or your own application logs are recording payloads.

## OpenRouter: Hosted Routing Across Models and Providers

OpenRouter provides a hosted, OpenAI-compatible API with consolidated billing across dozens of upstream providers. You can test multiple models through a single integration, restrict production traffic to approved providers, and prioritize eligible routes by price, throughput, or latency. [OpenRouter provider selection](https://openrouter.ai/docs/guides/routing/provider-selection) · [OpenRouter pricing](https://openrouter.ai/pricing)

![An application calls OpenRouter over HTTPS. The hosted gateway applies provider, model fallback, and retention settings before forwarding the request to an eligible inference provider.](/illustrations/articles/openrouter-hosted-gateway.png "Pattern 2. An example hosted OpenRouter path over public HTTPS.")

### Two Layers of Fallback

- **Provider fallback (same model):** Automatically retries another eligible host for the exact same model when one provider hits a rate limit or outage.
- **Model fallback (different model):** Tries a backup from an ordered `models` list if the primary model is unavailable. Backup models can handle tool calls, JSON schemas, and context windows differently. Test each one against the same representative requests. [OpenRouter model fallbacks](https://openrouter.ai/docs/guides/routing/model-fallbacks)

### Privacy and Retention Controls

Every OpenRouter request passes through OpenRouter’s proxy before reaching the upstream provider—even when the upstream is AWS Bedrock.

- **Enforcing Zero Data Retention (ZDR):** Check both your account/guardrail `ZDR only` setting and any per-request `provider.zdr` flag. OpenRouter notes that the per-request flag can still route to safety-retention endpoints if your broader account or guardrail settings allow them.
- **Tools and plugins:** Review third-party tools and plugins separately, as they enforce their own data policies. [OpenRouter data collection](https://openrouter.ai/docs/guides/privacy/data-collection) · [OpenRouter retention controls](https://openrouter.ai/docs/guides/features/zdr)

## Self-Hosted Gateways: Running Your Own Routing Policy

When you need to operate the routing layer yourself, you can run an open-source AI gateway such as **LiteLLM** in your own environment. On AWS, your apps could call an internal gateway running on ECS with Fargate or on EKS.

![Applications call an internal load balancer and gateway replicas backed by PostgreSQL and Redis. The gateway calls Bedrock through PrivateLink or uses public egress for an approved external fallback.](/illustrations/articles/self-hosted-ai-gateway.png "Pattern 3. A self-hosted gateway calls AWS-managed Bedrock privately and uses public egress for eligible external fallbacks.")

### Inside the Gateway Architecture

In a production AWS deployment, a self-hosted gateway splits into two planes:

- **Data Plane (Stateless Proxy Replicas):** Containerized proxy instances behind an internal Application Load Balancer (ALB) that accept OpenAI-compatible requests, translate schemas, and forward traffic to upstream providers.
- **Control Plane & State Stores:** A managed database such as Amazon RDS stores virtual keys, team budgets, model allowlists, and spend logs. **Redis** (Amazon ElastiCache) can share rate-limit counters, router cooldown states, and cached responses across proxy replicas.

### Virtual Keys, Team Budgets, and Scoped Access

Rather than distributing raw AWS IAM credentials or vendor API keys across dozens of microservices, platform teams issue **virtual keys** from the gateway:

- **Spend Limits:** You can give a virtual key a monthly budget, such as $500. LiteLLM can reject a request before forwarding it when the applicable budget would be exceeded. Check the error body to distinguish a budget rejection from a rate limit because the HTTP status can depend on configuration. [LiteLLM budgets and rate limits](https://docs.litellm.ai/docs/proxy/users)
- **Model Allowlists:** A key issued to an internal batch job can be restricted strictly to approved low-cost models, making frontier models invisible to that service.
- **Instant Revocation & Chargeback:** Every request logs `team_id`, `user_id`, token counts, and cost in Postgres, enabling accurate internal chargeback and instant key revocation without redeploying application code.

### Workload-Specific Routing and Failover Policies

A self-hosted gateway lets you define distinct routing policies per workload using model aliases and ordered fallback chains:

- **Hybrid Resilience Route (Customer Support Assistant):** The primary route sends traffic to **AWS Bedrock over PrivateLink**, keeping normal inference traffic inside your AWS network. If Bedrock returns `429 ThrottlingException` or `5xx` errors past your retry threshold, the router places that Bedrock deployment into a temporary cooldown window and automatically fails over eligible requests to a secondary provider (such as direct Anthropic or OpenAI).
- **Strict Compliance Route (Regulated / AWS-Only Workload):** For workloads prohibited from sending data outside AWS, you configure a separate route alias whose fallback list contains *only* approved Bedrock regions (for example, failing over from `ap-south-1` Mumbai strictly to `ap-south-2` Hyderabad).

**Important boundary check:** Hosting the gateway inside your VPC only secures the internal hop from your application to your proxy. Once the gateway forwards a request outbound, that call is still governed by the upstream provider’s network path, rate limits, and data-retention policies.

[LiteLLM request architecture](https://docs.litellm.ai/docs/proxy/architecture) · [LiteLLM provider failover](https://docs.litellm.ai/docs/proxy/reliability)

## Which architecture fits?

- **Call Bedrock directly** for a workload that already runs on AWS and whose approved models, Regions, and quota fit Bedrock. A support assistant that handles customer records in one approved geography is a good example.
- **Use OpenRouter** when a team needs to compare models quickly and can send the workload through a hosted proxy. An internal tool testing several models on synthetic examples fits that path.
- **Put a self-hosted gateway in front of Bedrock** when several teams need one internal endpoint with shared budgets, visibility, and different fallback policies. The trade-off is owning another production service.

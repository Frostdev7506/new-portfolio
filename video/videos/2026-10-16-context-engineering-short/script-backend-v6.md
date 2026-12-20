# Day 6 — backend example revision

17 October 2026. Revised from the user's expanded LinkedIn post for natural spoken delivery. No spoken code syntax or guaranteed-answer claim.

You type one sentence into ChatGPT or Claude. Is that all the AI sees?

Context engineering means choosing and organizing the information a model receives at each step. That includes instructions, conversation history, relevant facts, and available tools.

Let's say a customer asks: can I return it?

Your app needs to identify the order. Login tells it who the customer is. The order page or earlier conversation can identify the purchase. If it's still unclear, the assistant asks.

You give the model an instruction: check the order and return policy before answering. You also provide a tool that can fetch those details.

The model requests the lookup.

Your backend checks that the order belongs to this customer, then fetches the delivery date and applicable policy.

Your app includes those results in a new model request, alongside the relevant conversation.

Now it has the customer's message saying the headphones are unopened, delivery ten days ago, and a thirty-day policy for unopened returns. It can explain eligibility using those facts.

For predictable workflows, the app can fetch the details before the first model call.

Prompt engineering is part of this. Context engineering also covers what to retrieve, keep, summarize, or leave out.

A bigger context window gives you more room. You still need to test whether the model uses the information correctly.

Follow for Day seven.

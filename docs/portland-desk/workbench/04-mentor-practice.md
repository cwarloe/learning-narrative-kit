# The Name Is Not the Number — 15-minute mentor practice

Read the [complete story](../narrative/04-the-name-is-not-the-number.md) and the [worked example](04-the-name-is-not-the-number.md#worked-example-the-hillsboro-vpn-users) first. You already know Ethan's solution. No extra story events, software installation, certification study or live network changes. This short exercise tests whether the mental model transfers, not whether you remember his fix.

## A different support ticket

A remote employee cannot open the inventory portal. An authorized lab colleague recorded these **fictional** excerpts:

| Observation | Result |
|---|---|
| Default DNS query for inventory.training.example | A record 192.0.2.41 |
| Explicit query to corporate resolver 192.0.2.53 for the same FQDN | A record 192.0.2.41 |
| Application error | Connection timed out |
| Test-NetConnection 192.0.2.41 -Port 443 | TcpTestSucceeded: False |
| VPN client | Connected |

The addresses and name are reserved for documentation. Do not run commands against them. The results describe this ticket only.

The desk lead wants to know whether to assign this to DNS or to another team. Explain what these observations establish, what they do not establish, and what you would check next. Predict one result that would make you change your explanation. Keep your first response.

## Work with the mentor

Open a new conversation with an AI assistant. Give it the case above, your first response and this instruction:

```text
Coach me as a help-desk practitioner. I have read the Portland Desk DNS
story and worked example. This is a different fictional ticket. Use the
supplied observations only; do not invent configuration or log results.
Ask one question tied to my actual reasoning. Distinguish a missing
technical fact, a faulty mental model, and an unsupported conclusion.
Explain syntax or a technical term directly if I ask. Ask me to predict
what a discriminating check would show. After I respond, offer a concise
technical correction if needed, then let me revise my handoff. Preserve
my first response; no grade or fixed sequence of commands. If my reasoning
is sound, say specifically why and move on.
```

For more practice, ask the mentor to change **one** observation (for example an explicit resolver returns a different address) and have you explain what changes in the next action. It should label the variation fictional, preserve the original ticket, and not supply the conclusion until you respond.

<details>
<summary>Reviewer reference — open after the first response</summary>

Both tested DNS queries returned the same address. That does not guarantee the application used that resolver or address (cache, hosts file and app-specific behavior are possible). The TCP test to that address failed; a connected VPN does not establish routing, firewall passage, listener availability or TLS/application success. DNS failure is not demonstrated by these results. A defensible next check could compare the application's actual resolved destination with the DNS answers, or inspect the authorized client-side route/connection attempt and request relevant server/path evidence. Do not claim a particular firewall drop or service outage from the failed TCP test alone.

The story describes a particular fictional Windows/VPN profile; do not generalize its exact fix. A search suffix affects unqualified names, not the selection of resolver for an already fully qualified name by itself. Windows resolver selection depends on configuration and policies; do not assume every adapter races or fastest NXDOMAIN always wins. A DNS-only query need not reproduce an application's resolution path. The negative cache lifetime varies with implementation and response. These caveats preserve the principle without requiring a real VPN.

</details>

Compare the two handoffs. Did the learner distinguish name resolution from connection reachability? Did feedback change the explanation or the next check? This is a small prototype, not a learner-tested outcome. The chapter and original lab are unchanged.

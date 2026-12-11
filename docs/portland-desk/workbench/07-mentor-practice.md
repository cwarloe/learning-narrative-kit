# The Port That Is Open — 15-minute mentor practice

Read the [complete story](../narrative/07-the-port-that-is-open.md) and the [worked example](07-the-port-that-is-open.md#worked-example-the-open-port-queue) first. If you did the packet lab, you already know that traffic on port 23 alone did not prove an exposed password; the payload did. This exercise checks whether that habit transfers to a new case. You need no software installation, packet capture, live network or certification study.

## A different support ticket

A vulnerability scan flagged TCP 21 open on the quality lab's file server. Two instrument PCs upload test results to it every night. An authorized colleague recorded these **fictional** excerpts:

| Observation | Result |
|---|---|
| Scan report | TCP 21 open on `qa-files` (192.0.2.20) |
| Indexed connection records | Nightly sessions to 192.0.2.20:21 from instrument PCs 192.0.2.77 and 192.0.2.78, each followed by short connections to server ports 50010–50014 |
| Capture, control session from .77 | Server sends `220` banner. Client sends `AUTH TLS`. Server replies `234`. The packets after that are TLS records; no commands are readable. |
| Capture, control session from .78 | Server sends `220` banner. Client sends `USER qa_upload`. Server replies `331`. Client sends `PASS` followed by readable characters (value withheld from this page). Server replies `230`. |
| Data connections (50010–50014) | Indexed records only. No payload was captured. |

The lab manager replies to the scan ticket: "The .78 instrument's vendor software only speaks plain FTP. The vendor's update is six weeks out. We release batches from those nightly results. Please leave port 21 alone."

The addresses are reserved for documentation. Do not run commands against them. The results describe this ticket only.

Write the reply you would put in the ticket. Say what the evidence establishes for **each** instrument, what it does not establish, what you recommend, and who owns each part. The lab manager's concern is reasonable, so answer it; do not just restate the policy. Predict one result that would make you change your recommendation. Keep your first response.

## Work with the mentor

Open a new conversation with an AI assistant. Give it the case above, your first response and this instruction:

```text
Coach me as a help-desk practitioner. I have read the Portland Desk
open-port story and worked example. This is a different fictional ticket.
Use the supplied observations only; do not invent captures, server
settings or vendor behavior. Ask one question tied to my actual
reasoning. Distinguish a missing technical fact, a faulty mental model,
and an unsupported conclusion. Explain a protocol term directly if I ask.
Ask me to predict what a discriminating check would show. Check whether
my reply treats each instrument separately and whether it answers the
lab manager's operational concern without giving up the security
boundary. After I respond, offer a concise technical correction if
needed, then let me revise my reply. Preserve my first response; no
grade or fixed command sequence. If my reasoning is sound, say
specifically why and move on.
```

For more practice, ask the mentor to change **one** observation (for example, the data connections from .77 turn out to be readable) and have you explain what changes in your reply. It should label the variation fictional, keep the original ticket, and not give the conclusion until you respond.

<details>
<summary>Reviewer reference — open after the first response</summary>

**Port 21 by itself settles nothing.** The scan and the indexed records show that sessions happen on TCP 21. They do not show whether those sessions are encrypted. Only the payload evidence separates the two instruments.

**Instrument .77.** `AUTH TLS` followed by `234` shows explicit FTPS on the control channel; the login commands after it are inside TLS. This excerpt does not establish that the data channel is protected. With explicit FTPS, the client asks for data protection (`PROT P`) after TLS starts, so that request is not readable in the capture either. The data connections on 50010–50014 have no captured payload. A defensible next check is to inspect one data connection, or ask the server owner whether the server requires data-channel protection.

**Instrument .78.** The upload account's credential crossed the network in readable form, and the server accepted it (`230`). Treat that credential as exposed to anyone with access to the path. The files are probably readable too, but the data connections were not captured, so say "likely" rather than "shown."

**The recommendation.** Blocking TCP 21 outright would break .77, which is already using explicit FTPS, and would halt .78's uploads, which batch release depends on. A defensible interim plan keeps .78 working while limiting the exposure:

- Rotate the `qa_upload` credential, give .78 its own low-privilege account limited to its upload folder, and allow plain FTP only from that one host.
- Time-box the exception to the vendor's update, with a named owner and a review date.
- Have the server owner require FTPS for every other account, and confirm .77's data channel is protected.
- If the network team can do it within the window, isolate .78 and the server's upload path on a restricted segment.

Who owns what: the server owner handles accounts and the FTPS requirement, network operations handles host restrictions or segmentation, the lab manager handles the vendor update, and the desk records and tracks the exception. A good reply does not promise a specific firewall or segmentation change on another team's behalf.

**A result that should change the plan:** readable data connections from .77 (the files are exposed even though the login is not), a capture showing .78 accepting `AUTH TLS` after all, or evidence that the upload account has access beyond its folder (more urgent).

Accept other sound plans. SFTP is a different protocol, not a setting on this server, so "switch to SFTP" is only acceptable as a longer-term suggestion. Do not claim the vendor's update will add FTPS. That is the lab manager's to confirm.

</details>

Compare the two replies. Did you treat each instrument separately? Did you separate what the port number showed from what the payload showed? Did the lab manager's concern change how you would carry out the fix, without moving the security boundary? This is a small prototype, not a learner-tested outcome. The chapter and original lab are unchanged.

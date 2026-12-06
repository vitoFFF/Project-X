# Venture #78 — AGENT-LOCK // CTAP 2.3 — Hardware-Signed AI Agent Firewall

- **Category:** ai (frontier)
- **Target Buyer:** FinTech / Banks / Enterprise SecOps
- **Ticket:** $2.5k–$15k/mo per Org
- **Moat:** Hardware-Signed Policy Kernel

## Summary
Rust-hardened Zero-Trust MCP/API firewall intercepting destructive or financial agent tool calls, running adversarial policy verification, and requiring physical CTAP 2.3 / YubiKey authorization.

## 3D Interactive Demo Blueprint
- Mechanism: Rust MCP/tool-call interceptor, risk-tier classifier, dynamic spend ceilings, and FIDO2/CTAP 2.3 cryptographic countersigning.
- Edge: LLM guardrails get jailbroken daily; deterministic Rust proxies and hardware FIDO2 keys cannot be prompt-injected.
- Guardrail: All financial and destructive actions enforce deterministic spend ceilings and physical user presence.
- Tech Stack: CTAP 2.3 / FIDO2, Rust MCP Proxy, Prompt-Injection Shield, Spend Caps, Immutable Audit

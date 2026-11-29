# Security

Do not expose NEXUS directly to untrusted networks without authentication. The MVP uses no authentication and is intended for local development.

## Sensitive data

NEXUS stores execution inputs and outputs. Operators should not send secrets or regulated data until retention and redaction policies are configured.

## Replay

Ordinary replay does not execute external operations. Controlled live replay is intentionally disabled in the MVP.

## Reporting

Do not publish secrets or private reports in public issues. Open a private security report through the repository's security-advisory mechanism.

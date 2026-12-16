# Sage theme instructions

## For the agent
Select one provider for the theme slot and connect it to consumers. Do not select look names inside application code.

- Select package `pkg:clod/com.clodhub/theme-sage` version `0.1.0`.
- Settings to configure:
  - `primaryColour` (string, label; optional; default `none`)
- Connect the provided `theme` (com.clodhub/theme 2.0.0) to the consumer that needs it.
- No accounts or keys are needed.

## For the developer
Read the shared token roles and declared font assets. Use a separate animated-background component for motion.

## How to check
From the component directory:

- `node --test tests/web.test.ts` (web, required-local; tools: node 26.14)
- `python3 -m clod review <digest> --store STORE --policy POLICY --trusted --allow-network` runs the packaged checks.

# Security Policy

## Scope

CipherVault is a browser-based cryptography utility and learning project. It is not a formally audited cryptographic product and should not be treated as the sole protection for high-value, regulated, or safety-critical information.

The application performs its cryptographic operations in the browser and does not require an application backend. The current page loads Tailwind Play CDN as a third-party JavaScript dependency. This script executes in the page context and can access the page DOM, including values entered into CipherVault. This is a meaningful trust boundary, not merely a stylesheet download. Until the runtime CDN script is removed or replaced with a reviewed, self-hosted stylesheet, do not use the hosted build for high-value or highly sensitive secrets.

## Supported security expectations

- Prefer authenticated encryption such as AES-256-GCM or ChaCha20-Poly1305 for new data.
- The AES-256-CTR + HMAC-SHA256 mode uses encrypt-then-MAC and verifies the authentication code before decryption.
- ChaCha20-Poly1305 and SHA3-256 currently use custom JavaScript implementations rather than native Web Crypto primitives. They have not received an independent cryptographic audit; passing built-in tests does not establish a formal security guarantee.
- OpenSSL Salted__ AES-256-CBC and Universal Web AES-256-CBC are compatibility modes. CBC does not authenticate ciphertext.
- XOR + Vigenère is educational only.
- SHA-1 is included for legacy/learning purposes and should not be used for new security-sensitive applications.
- A plain hash is not a password-storage scheme or a keyed authenticity check.

## Reporting a vulnerability

Please do not publish exploit details, private keys, passwords, ciphertext containing private information, or other sensitive material in a public issue.

Contact the repository owner privately through their GitHub profile and include:
- A concise description of the suspected issue.
- The affected file or feature.
- Reproduction steps using non-sensitive test data.
- The impact you believe it may have.

Allow time for investigation before publicly disclosing details.

## User precautions

- Use a modern browser and HTTPS or localhost.
- Keep passwords, RSA private keys, and parameter recipes backed up securely and separately from ciphertext.
- Do not use shared/public devices for sensitive work.
- Verify important backups independently.
- Treat a passing self-test as a development check, not as proof of a formal security audit.

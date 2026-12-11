# CipherVault

**A browser-based encryption, decryption, file-locking, and hash analysis studio.**

> **Live app:** [Open CipherVault](https://ayoItzzseb.github.io/CipherVault/) · **Source:** [GitHub repository](https://github.com/ayoItzzseb/CipherVault)

CipherVault brings several encryption formats and a SHA/HMAC workbench into one dark, client-side interface. It is designed for experimenting with cryptographic formats, protecting files, checking digests, and learning how common cryptographic building blocks differ.

> **Current repository contents:** the browser application is provided as `index.html`. A separate Windows desktop application (`ciphervault_desktop.py`) is not included in this repository yet.

## Contents

- [Features](#features)
- [Live demo](#live-demo)
- [Getting started](#getting-started)
- [How to use CipherVault](#how-to-use-ciphervault)
- [Encryption methods](#encryption-methods)
- [Hash and HMAC lab](#hash-and-hmac-lab)
- [Compatibility notes](#compatibility-notes)
- [Security notes](#security-notes)
- [Technology](#technology)

## Live demo

The hosted application is available at **[ayoItzzseb.github.io/CipherVault](https://ayoItzzseb.github.io/CipherVault/)**. It is published from the repository's `main` branch using GitHub Pages. Use a current browser over HTTPS for Web Crypto API support.

## Screenshots

A look at CipherVault's main workspaces:

<p align="center">
  <img src="assets/encrypt.png" alt="CipherVault encryption workspace" width="32%" />
  <img src="assets/decrypt.png" alt="CipherVault decryption workspace" width="32%" />
  <img src="assets/hash-lab.png" alt="CipherVault SHA hash lab" width="32%" />
</p>

<p align="center">
  <sub>Encrypt · Decrypt · SHA Hash Lab</sub>
</p>

## Features

### Encryption and decryption

| Method | What it does | Notes |
| --- | --- | --- |
| **AES-256-GCM** | Password-based authenticated encryption | Recommended default for new message and file encryption. |
| **ChaCha20-Poly1305** | Authenticated stream encryption | Uses the RFC 8439 AEAD construction. |
| **RSA-OAEP + AES-256-GCM** | Public-key hybrid encryption | Encrypt to a recipient's RSA public key; the AES key is wrapped with RSA-OAEP/SHA-256. |
| **AES-256-CTR + HMAC-SHA256** | Encrypt-then-MAC | Verifies the HMAC before decrypting. |
| **OpenSSL Salted__ AES-256-CBC** | Legacy OpenSSL-compatible passphrase format | Uses the legacy MD5-based EVP_BytesToKey derivation for this format. |
| **Universal Web AES-256-CBC** | Raw AES-CBC with a separate parameter recipe | Useful for compatible web tools when you provide the IV, salt, and KDF settings. |
| **XOR + Vigenère** | Educational reversible transformation | Not suitable for protecting real data. |

### File protection

- Encrypt files as binary data rather than treating them as text.
- Restore decrypted files and download them using their stored filename.
- Drag and drop files into the supported file areas.
- Hash files directly from their raw bytes.

### SHA and HMAC workbench

- SHA-256, SHA3-256, SHA-384, SHA-512, and legacy SHA-1.
- HMAC-SHA256 and HMAC-SHA512 using a secret key.
- Optional prefix salt for digest experiments.
- Hexadecimal and Base64 digest output.
- Expected-digest verification.
- SHA-256 avalanche meter to compare digest changes when the input changes.

### Additional tools

- Cipher-format detection for supported payloads.
- Hex, Base64, and Base64URL input/output handling where supported.
- Password/passphrase strength feedback and secure passphrase generation.
- Copyable parameter recipes for compatible decryptors.
- Built-in self-tests and a browser benchmark.
- Responsive dark interface with obsidian, orange, and violet accents.

## Getting started

CipherVault is a static browser application. No package installation or build step is required.

### Option 1: Use the hosted version

Open the live application: **[CipherVault](https://ayoItzzseb.github.io/CipherVault/)**.

The site is published with GitHub Pages from the `main` branch. The application uses the browser's Web Crypto API, so use a modern browser over HTTPS or localhost.

### Option 2: Run it locally

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Start a local static server:

   **Windows**
   ```powershell
   py -m http.server 8000
   ```

   **macOS / Linux**
   ```bash
   python3 -m http.server 8000
   ```

4. Open [http://localhost:8000](http://localhost:8000).

You can also open `index.html` directly, but a localhost server is the more reliable option for browser cryptography APIs.

### Requirements

- A current version of Chrome, Edge, Firefox, or another browser with Web Crypto API support.
- HTTPS or localhost for reliable Web Crypto API access.
- The prebuilt stylesheet is served from this repository; no external styling CDN is required at runtime.

## Rebuilding the stylesheet

The generated stylesheet is committed under `assets/`, so using the hosted app or opening a local copy does not require Node.js or a build step. To change Tailwind classes or theme settings and regenerate the stylesheet, install Node.js 22 or later and run:

```bash
npm ci
npm run build:css
```

The build scans `index.html` using `tailwind.config.js` and writes the minified result to `assets/ciphervault.css`. Commit the regenerated stylesheet together with any class or theme changes.

## How to use CipherVault

### 1. Encrypt a message

1. Open the **Encrypt** tab.
2. Enter or paste the message.
3. Choose an encryption method.
4. Enter a strong password/passphrase, or provide the required RSA public key for RSA hybrid encryption.
5. Select the output encoding if the interface offers a choice.
6. Run **Encrypt**.
7. Copy or save the ciphertext.
8. Save the generated recipe/parameters when the selected format requires them.

**Important:** a password-based ciphertext is not enough on its own if the format also needs a salt, IV/nonce, or PBKDF2 iteration count. Keep the recipe with your encrypted backup. Send the password through a separate trusted channel.

### 2. Decrypt a message

1. Open the **Decrypt** tab.
2. Paste the ciphertext.
3. Choose the detected or matching encryption method. Raw AES-CBC has no self-identifying header and must be selected manually.
4. Enter the original password, or provide the RSA private key for RSA hybrid decryption.
5. For formats that use a separate recipe, paste the exact recipe/parameters into the recipe field.
6. Run **Decrypt**.

If authentication fails or the password/parameters are wrong, authenticated modes should reject the payload rather than return unauthenticated plaintext.

### 3. Encrypt a file

1. In the Encrypt tab, choose or drop a file into the file input.
2. Select a suitable encryption method. AES-256-GCM is the recommended general-purpose option.
3. Enter the password and encrypt.
4. Save the ciphertext and any generated recipe.

The file is packaged as binary data before encryption so the original bytes and filename can be restored.

### 4. Restore a file

1. Paste or load the encrypted file payload in the Decrypt tab.
2. Select the matching method and supply the original password/private key and any required recipe.
3. Decrypt the payload.
4. Use the restored-file download control to save the original file.

### 5. Generate and verify hashes

1. Open the **SHA Lab** tab.
2. Type text into the input or choose a file.
3. Read the generated SHA digests.
4. Choose the output format if needed.
5. To verify a digest, paste the expected value into **Verify Expected Digest**.
6. To calculate HMAC values, enable HMAC and enter the shared secret key.

A plain SHA digest is not a keyed authenticity check. Use HMAC when you need a keyed message-authentication value and both parties share the secret key.

### 6. Run the built-in checks

Open **Ciphers vs. SHA & Benchmark** and select **Run Self-Test & Benchmark**. This exercises the built-in test cases and reports a browser-side SHA-256 benchmark. A passing self-test is useful evidence that those test vectors and round trips work in your current browser; it is not a formal cryptographic audit.

## Project validation

The repository includes a dependency-free Node.js validation script and a GitHub Actions workflow. To run the same checks locally, install Node.js 22 or later and run:

```bash
node scripts/validate.mjs
```

The checks verify inline JavaScript syntax, duplicate HTML IDs, statically referenced element IDs, and the README screenshot paths. They are repository-integrity checks, not cryptographic security tests or a formal audit.

## Encryption methods

### Recommended for new data

- **AES-256-GCM** and **ChaCha20-Poly1305** are authenticated-encryption modes. They protect confidentiality and detect tampering when used correctly.
- **AES-256-CTR + HMAC-SHA256** uses encrypt-then-MAC. CipherVault checks the authentication code before decryption.

### Compatibility and educational modes

- **OpenSSL Salted__ AES-256-CBC** exists for compatibility with the legacy OpenSSL passphrase format. Its derivation uses MD5-based EVP_BytesToKey. CBC does not authenticate ciphertext, so a successful decrypt is not proof that the data was untampered.
- **Universal Web AES-256-CBC** is raw AES-CBC ciphertext with a separate parameter recipe. It is not the same container as OpenSSL's `Salted__` format.
- **XOR + Vigenère** is included for learning and experimentation only. It is not modern secure encryption.

## Hash and HMAC lab

- **SHA-256 / SHA-384 / SHA-512:** members of the SHA-2 family.
- **SHA3-256:** SHA-3 family digest.
- **SHA-1:** shown for legacy compatibility and learning only. Do not choose it for new security-sensitive uses.
- **HMAC-SHA256 / HMAC-SHA512:** keyed message authentication. Keep the HMAC key secret.
- **Optional prefix salt:** a simple hashing experiment, not a password-storage scheme.

Do not use a fast general-purpose hash such as SHA-256 or SHA-3 directly as a password-storage function. Password storage needs a dedicated password-hashing scheme with appropriate parameters.

## Compatibility notes

- CipherVault's own payload headers and parameter recipes are application-specific. A different tool must understand the same container layout, KDF, salt, nonce/IV, tag, and iteration settings to decrypt them.
- Keep the exact recipe generated at encryption time. Do not assume the current UI defaults will match an older ciphertext.
- The OpenSSL compatibility option targets the legacy `Salted__` AES-256-CBC format using MD5 EVP_BytesToKey. Other OpenSSL derivation variants are not automatically interchangeable.
- OpenSSL's `enc` command does not provide the same AEAD interface as CipherVault's AES-GCM or ChaCha20-Poly1305 modes.
- Raw AES-CBC has no embedded header. The method and its IV/KDF recipe must be supplied separately.

## Security notes

- Prefer AES-256-GCM or ChaCha20-Poly1305 for new encryption tasks.
- Never reuse or lose the password, RSA private key, or required recipe. Ciphertext cannot compensate for a lost secret.
- Share passwords and private keys separately from ciphertext.
- Do not use XOR/Vigenère or SHA-1 for real-world security.
- CBC and CTR without a verified MAC do not provide integrity. CipherVault's CTR-HMAC option is an authenticated encrypt-then-MAC construction.
- The app performs cryptographic operations in the browser and does not require an application server. Its Tailwind CSS is compiled ahead of time and loaded from `assets/ciphervault.css` on the same origin. The application does not load a third-party styling script at runtime.
- Avoid shared or public computers for sensitive material. Clear the page and close the browser when finished.
- ChaCha20-Poly1305 and SHA3-256 currently use custom JavaScript implementations rather than native Web Crypto primitives; these implementations have not received an independent cryptographic audit. Built-in test success is not a security certification.
- This is a personal software project, not a formally audited cryptographic product. Do not rely on it as the sole protection for high-value or regulated data.

See [SECURITY.md](SECURITY.md) for security reporting guidance.

## Contributing

Bug reports and feature ideas can be submitted through the repository's GitHub issue templates. Please include reproducible steps and use harmless sample data only.

Do not post passwords, private keys, personal information, or sensitive ciphertext in public issues or pull requests. Suspected security vulnerabilities should be reported privately using the process in [SECURITY.md](SECURITY.md).

Pull requests should describe the change, explain how it was tested, and call out any cryptographic or compatibility impact. Cryptographic changes should never be presented as formally audited solely because tests pass.

## Technology

- HTML, CSS, and vanilla JavaScript.
- Web Crypto API for supported cryptographic primitives.
- Tailwind CSS 3.4.17, compiled at build time and served as a local stylesheet. No runtime styling CDN is used.
- No application backend is required. Node.js and the CSS build tooling are only needed when changing the Tailwind theme or utility classes.

## Project structure

```text
CipherVault/
├── assets/
│   ├── ciphervault.css                 # Compiled, self-hosted Tailwind stylesheet
│   ├── encrypt.png                     # Encryption workspace screenshot
│   ├── decrypt.png                     # Decryption workspace screenshot
│   └── hash-lab.png                    # SHA Hash Lab screenshot
├── .github/
│   ├── workflows/
│   │   └── validate.yml                # CSS build and automated repository checks
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml              # Structured bug reports
│   │   └── feature_request.yml         # Feature suggestions
│   └── PULL_REQUEST_TEMPLATE.md        # Contribution checklist
├── scripts/
│   └── validate.mjs                    # Repository integrity checks
├── src/
│   └── input.css                       # Tailwind source directives
├── index.html                          # Browser application
├── package.json                        # CSS build tooling
├── package-lock.json                   # Locked build dependencies
├── tailwind.config.js                  # Tailwind theme and content config
├── README.md                           # Features and usage guide
├── SECURITY.md                         # Security scope and reporting
└── .gitignore
```
---

Made for practical cryptography experiments, interoperability checks, and file/hash workflows.

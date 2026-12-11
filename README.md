# CipherVault

<p align="center">
  <strong>🔐 A browser-based encryption, decryption & hash analysis studio</strong>
  <br />
  Protect files, work with encryption formats, and inspect cryptographic hashes in one clean workspace.
  <br /><br />
  <a href="https://ayoItzzseb.github.io/CipherVault/"><strong>🌐 Launch CipherVault</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/ayoItzzseb/CipherVault/releases"><strong>📦 Releases</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/ayoItzzseb/CipherVault/issues"><strong>🐛 Report an issue</strong></a>
</p>

<p align="center">
  <img alt="Build and validate" src="https://github.com/ayoItzzseb/CipherVault/actions/workflows/validate.yml/badge.svg?branch=main" />
  <img alt="Latest release" src="https://img.shields.io/github/v/release/ayoItzzseb/CipherVault?include_prereleases&label=release" />
  <img alt="License" src="https://img.shields.io/badge/license-not%20specified-lightgrey" />
  <img alt="Platform" src="https://img.shields.io/badge/platform-browser-8b5cf6" />
  <img alt="Runtime" src="https://img.shields.io/badge/runtime-no%20backend-f97316" />
</p>

---

CipherVault brings practical encryption tools, file protection, and a SHA/HMAC workbench together in a browser-based interface. Open the public website and use it without installing a desktop application.

> [!IMPORTANT]
> CipherVault is a personal software project and has **not** received an independent cryptographic security audit. Built-in tests are useful development checks, not a security certification. Read the [Security Notes](#security-notes) and [SECURITY.md](SECURITY.md) before relying on it for sensitive information.

## At a glance

| | |
| --- | --- |
| **Use it** | [Open the live application](https://ayoItzzseb.github.io/CipherVault/) |
| **Source code** | [Browse this repository](https://github.com/ayoItzzseb/CipherVault) |
| **Current release** | [View releases](https://github.com/ayoItzzseb/CipherVault/releases) |
| **Security** | [Read the security policy](SECURITY.md) |
| **Feedback** | [Open an issue](https://github.com/ayoItzzseb/CipherVault/issues) |

## The interface

<p align="center">
  <img src="assets/encrypt.png" alt="CipherVault encryption workspace" width="32%" />
  <img src="assets/decrypt.png" alt="CipherVault decryption workspace" width="32%" />
  <img src="assets/hash-lab.png" alt="CipherVault SHA Hash Lab" width="32%" />
</p>
<p align="center"><sub>ENCRYPT · DECRYPT · HASH LAB</sub></p>

## What you can do

<table>
  <tr>
    <td width="50%">
      <h3>🔒 Encrypt & decrypt</h3>
      Work with password-based encryption, public-key hybrid encryption, and compatibility formats. Generate ciphertext and restore it later with the matching key and parameters.
    </td>
    <td width="50%">
      <h3>📁 Protect files</h3>
      Encrypt files as binary data, restore decrypted files, and preserve the original filename where supported.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🧪 Explore hashes</h3>
      Calculate SHA digests, create HMAC values, compare outputs, and verify a digest against an expected value.
    </td>
    <td width="50%">
      <h3>⚙️ Work with formats</h3>
      Use supported encodings, inspect parameter recipes, and work with selected OpenSSL-compatible and raw AES-CBC formats.
    </td>
  </tr>
</table>

## Supported methods

| Method | Purpose | Guidance |
| --- | --- | --- |
| **AES-256-GCM** | Password-based authenticated encryption | Recommended general-purpose option for new data. |
| **ChaCha20-Poly1305** | Authenticated stream encryption | Uses the RFC 8439 AEAD construction. |
| **RSA-OAEP + AES-256-GCM** | Public-key hybrid encryption | Encrypt to a recipient's RSA public key; the AES key is wrapped with RSA-OAEP/SHA-256. |
| **AES-256-CTR + HMAC-SHA256** | Encrypt-then-MAC | Verifies the HMAC before decrypting. |
| **OpenSSL Salted__ AES-256-CBC** | Legacy OpenSSL-compatible passphrase format | Uses the legacy MD5-based EVP_BytesToKey derivation for this format. |
| **Universal Web AES-256-CBC** | Raw AES-CBC with a separate parameter recipe | Requires the matching IV, salt, and KDF settings. |
| **XOR + Vigenère** | Educational reversible transformation | Learning and experimentation only. Not suitable for protecting real data. |

### Hash & HMAC lab

- SHA-256, SHA3-256, SHA-384, SHA-512, and legacy SHA-1.
- HMAC-SHA256 and HMAC-SHA512.
- Optional prefix salt for digest experiments.
- Hexadecimal and Base64 digest output.
- Expected-digest verification.
- SHA-256 avalanche meter for comparing digest changes.

### Additional tools

- Cipher-format detection for supported payloads.
- Hex, Base64, and Base64URL input/output handling where supported.
- Password/passphrase strength feedback and secure passphrase generation.
- Copyable parameter recipes for compatible decryptors.
- Built-in self-tests and a browser benchmark.
- Responsive dark interface with obsidian, orange, and violet accents.

## Getting started

### Option 1: Use CipherVault online

Visit **[ayoItzzseb.github.io/CipherVault](https://ayoItzzseb.github.io/CipherVault/)**.

The application is published through GitHub Pages from the `main` branch. Use a current browser over HTTPS for reliable Web Crypto API access.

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

Opening `index.html` directly may work, but a localhost server is the more reliable option for browser cryptography APIs.

### Requirements

- A current version of Chrome, Edge, Firefox, or another browser with Web Crypto API support.
- HTTPS or localhost for reliable Web Crypto API access.
- No application server or package installation is required to use the hosted app.

## How to use it

### Encrypt a message or file

1. Open the **Encrypt** workspace.
2. Enter a message or choose a file.
3. Select an encryption method.
4. Enter a strong password/passphrase, or provide the required RSA public key.
5. Run **Encrypt** and save the resulting ciphertext.
6. Keep any generated parameter recipe with the ciphertext. Share the password separately through a trusted channel.

### Decrypt a message or file

1. Open the **Decrypt** workspace.
2. Paste or load the ciphertext.
3. Select the matching method. Raw AES-CBC has no self-identifying header and must be selected manually.
4. Enter the original password or RSA private key.
5. Supply the original recipe/parameters when the format requires them.
6. Run **Decrypt** and save the restored output.

### Generate and verify hashes

1. Open **SHA Lab**.
2. Enter text or select a file.
3. Review the generated digest values.
4. To verify a digest, enter the expected value in **Verify Expected Digest**.
5. To calculate HMAC values, enable HMAC and enter the shared secret key.

A plain SHA digest is not a keyed authenticity check. Use HMAC when you need a keyed message-authentication value and both parties share the secret key.

### Run the built-in checks

Open **Ciphers vs. SHA & Benchmark** and select **Run Self-Test & Benchmark**. This exercises the built-in test cases and reports a browser-side SHA-256 benchmark. A passing self-test is useful evidence that those test vectors and round trips work in your current browser; it is not a formal cryptographic audit.

## Security notes

- Prefer **AES-256-GCM** or **ChaCha20-Poly1305** for new encryption tasks.
- Keep passwords, RSA private keys, and required parameter recipes backed up securely. Ciphertext cannot compensate for a lost secret.
- Share passwords and private keys separately from ciphertext.
- **XOR/Vigenère** is educational only. Do not use it to protect real data.
- **SHA-1** is included for legacy/learning purposes and should not be used for new security-sensitive applications.
- CBC does not authenticate ciphertext. A successful CBC decryption is not proof that the data was untampered.
- Do not use a fast general-purpose hash such as SHA-256 or SHA-3 directly as a password-storage function.
- ChaCha20-Poly1305 and SHA3-256 currently use custom JavaScript implementations rather than native Web Crypto primitives. These implementations have not received an independent cryptographic audit.
- The application performs cryptographic operations in the browser and does not require an application backend. The stylesheet is compiled ahead of time and served locally from this repository; no third-party styling script is loaded at runtime.
- Avoid shared or public computers for sensitive material. Clear the page and close the browser when finished.

**This is a personal software project, not a formally audited cryptographic product.** Do not rely on it as the sole protection for high-value, regulated, or safety-critical information. See [SECURITY.md](SECURITY.md) for reporting guidance.

## Project validation

The repository includes a Node.js validation script and a GitHub Actions workflow. To run the checks locally, install Node.js 22 or later and run:

```bash
node scripts/validate.mjs
```

The workflow also rebuilds the self-hosted stylesheet and verifies that the generated CSS matches the committed file. These checks cover repository integrity and build consistency, not cryptographic security.

## Rebuilding the stylesheet

The generated stylesheet is committed under `assets/`, so using the hosted app or opening a local copy does not require Node.js. To change Tailwind classes or theme settings and regenerate the stylesheet, install Node.js 22 or later and run:

```bash
npm ci
npm run build:css
```

The build scans `index.html` using `tailwind.config.js` and writes the minified result to `assets/ciphervault.css`. Commit the regenerated stylesheet together with any class or theme changes.

## Compatibility notes

- CipherVault's payload headers and parameter recipes are application-specific. Another tool must understand the same container layout, KDF, salt, nonce/IV, tag, and iteration settings to decrypt them.
- Keep the exact recipe generated at encryption time. Do not assume current UI defaults will match an older ciphertext.
- The OpenSSL compatibility option targets the legacy `Salted__` AES-256-CBC format using MD5 EVP_BytesToKey. Other OpenSSL derivation variants are not automatically interchangeable.
- OpenSSL's `enc` command does not provide the same AEAD interface as CipherVault's AES-GCM or ChaCha20-Poly1305 modes.
- Raw AES-CBC has no embedded header. The method and its IV/KDF recipe must be supplied separately.

## Contributing & feedback

CipherVault is feature-complete for its current intended scope. Bug reports and useful suggestions are still welcome through [GitHub Issues](https://github.com/ayoItzzseb/CipherVault/issues).

- Use the issue templates and include clear reproduction steps.
- Use harmless sample data only.
- Never post passwords, private keys, personal information, or sensitive ciphertext in public issues or pull requests.
- Suspected security vulnerabilities should be reported privately using the process in [SECURITY.md](SECURITY.md).
- Pull requests should explain what changed, how it was tested, and any cryptographic or compatibility impact.

## Technology

- HTML, CSS, and vanilla JavaScript.
- Web Crypto API for supported cryptographic primitives.
- Tailwind CSS 3.4.17, compiled at build time and served as a local stylesheet.
- No application backend is required. Node.js and the CSS build tooling are only needed when changing the Tailwind theme or utility classes.

## Repository structure

```text
CipherVault/
├── .github/
│   ├── ISSUE_TEMPLATE/          # Bug reports and feature requests
│   ├── workflows/               # Build and validation workflow
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   ├── ciphervault.css          # Compiled, self-hosted stylesheet
│   ├── encrypt.png              # Encryption workspace screenshot
│   ├── decrypt.png              # Decryption workspace screenshot
│   └── hash-lab.png             # SHA Hash Lab screenshot
├── scripts/
│   └── validate.mjs             # Repository integrity checks
├── src/
│   └── input.css                # Tailwind source directives
├── index.html                   # Browser application
├── package.json                 # CSS build tooling
├── package-lock.json            # Locked build dependencies
├── tailwind.config.js           # Tailwind theme and content config
├── README.md                    # Project overview and documentation
└── SECURITY.md                  # Security policy
```

---

<p align="center">
  <strong>CipherVault</strong><br />
  <sub>Practical cryptography tools. One browser workspace.</sub><br /><br />
  <a href="https://ayoItzzseb.github.io/CipherVault/">Launch the app ↗</a>
</p>

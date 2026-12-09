export const INITIAL_DATA = {
  "exams": [
    {
      "id": "exam-uni-2026",
      "name": "University Exam",
      "subtitle": "Semester 5 — Exam Prep Hub",
      "subjects": [
        {
          "id": "ns",
          "code": "NS",
          "name": "Network Security",
          "description": "Threats, Cryptography, PKI, Kerberos, IPSec, IDS, SET & SSL",
          "imps": [
            {
              "id": "ns-imp-1",
              "num": 1,
              "unit": "Unit 1",
              "question": "Define active attacks. Explain all the active attacks with neat sketch.",
              "quick": [
                "Active attack: Attacker attempts to alter system resources or affect their operation (threatens Integrity & Availability).",
                "4 types: Masquerade (impersonation), Replay (re-sending captured data), Modification of messages, Denial of Service (DoS).",
                "Hard to prevent completely; focus is on detection and recovery."
              ],
              "fullHtml": "\n        <p>An <strong>Active Attack</strong> involves an unauthorized attempt to alter system resources, modify transmitted data, or disrupt normal system operations.</p>\n        <ul>\n          <li><strong>1. Masquerade:</strong> One entity pretends to be a different authorized entity (e.g., capturing authentication sequences to gain extra privileges).</li>\n          <li><strong>2. Replay:</strong> Passive capture of a valid data unit followed by its subsequent retransmission to produce an unauthorized effect.</li>\n          <li><strong>3. Modification of Messages:</strong> Some portion of a legitimate message is altered, delayed, or reordered to produce an unauthorized effect.</li>\n          <li><strong>4. Denial of Service (DoS):</strong> Prevents or inhibits the normal use or management of communication facilities (e.g., flooding a server with traffic).</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u1_p13_x176.jpeg",
                  "caption": "Masquerade Attack"
                },
                {
                  "src": "/assets/ns/u1_p14_x188.jpeg",
                  "caption": "Modification of Messages"
                },
                {
                  "src": "/assets/ns/u1_p16_x196.jpeg",
                  "caption": "Replay Attack"
                },
                {
                  "src": "/assets/ns/u1_p17_x200.jpeg",
                  "caption": "Denial of Service (DoS)"
                }
              ]
            },
            {
              "id": "ns-imp-2",
              "num": 2,
              "unit": "Unit 1",
              "question": "Define passive attacks. Explain all the passive attacks with neat sketch.",
              "quick": [
                "Passive attack: Attacker only monitors/eavesdrops on transmissions without altering data (threatens Confidentiality).",
                "2 types: Release of Message Contents & Traffic Analysis.",
                "Very difficult to detect; prevented using strong Encryption."
              ],
              "fullHtml": "\n        <p>A <strong>Passive Attack</strong> is an attempt to learn or make use of information from the system without affecting system resources or altering the data.</p>\n        <ul>\n          <li><strong>1. Release of Message Contents:</strong> An unauthorized party reads sensitive data from a telephone conversation, email, or transferred file.</li>\n          <li><strong>2. Traffic Analysis:</strong> Even when messages are encrypted, an attacker observes the pattern, frequency, length, and source/destination of packets to infer sensitive information.</li>\n        </ul>\n        <p><strong>Prevention:</strong> Passive attacks are difficult to detect, so emphasis is on <strong>prevention via encryption</strong>.</p>",
              "diagrams": [
                {
                  "src": "/assets/ns/u1_p18_x204.jpeg",
                  "caption": "Release of Message Contents"
                },
                {
                  "src": "/assets/ns/u1_p19_x209.jpeg",
                  "caption": "Traffic Analysis"
                }
              ]
            },
            {
              "id": "ns-imp-3",
              "num": 3,
              "unit": "Unit 1",
              "question": "What are biometrics? Write a short note on fingerprints.",
              "quick": [
                "Biometrics: Automated identification/authentication using unique physiological (fingerprint, iris, face) or behavioral (voice, signature) traits.",
                "Fingerprints: Match unique ridge/valley patterns (loops, whorls, arches) and minutiae points.",
                "Pros: Hard to forge/forget; Cons: Hardware cost, sensor dirt/damage."
              ],
              "fullHtml": "\n        <p><strong>Biometrics</strong> is the measurement and statistical analysis of people's unique physical and behavioral characteristics for identity verification and access control.</p>\n        <ul>\n          <li><strong>Physiological traits:</strong> Fingerprint, Face, Iris, Retina, Hand geometry.</li>\n          <li><strong>Behavioral traits:</strong> Voice, Signature, Keystroke dynamics.</li>\n        </ul>\n        <h3>Short Note on Fingerprints</h3>\n        <ul>\n          <li>Uses optical, capacitive, or ultrasonic scanners to capture the unique pattern of <strong>ridges and valleys</strong> (arches, loops, whorls) and <strong>minutiae points</strong> on a fingertip.</li>\n          <li>Converted into a mathematical template and compared against stored templates during authentication.</li>\n          <li><strong>Advantages:</strong> High accuracy, convenient, cannot be forgotten like passwords.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u1_p28_x243.jpeg",
                  "caption": "Biometric Modalities"
                }
              ]
            },
            {
              "id": "ns-imp-4",
              "num": 4,
              "unit": "Unit 1",
              "question": "Write a short note on phishing.",
              "quick": [
                "Phishing: Social engineering attack using fake emails, SMS, or look-alike websites to steal credentials/financial data.",
                "Types: Email Phishing, Spear Phishing (targeted), Whaling (executives), Smishing/Vishing.",
                "Prevention: Verify sender URLs, enable MFA, anti-phishing filters, user awareness."
              ],
              "fullHtml": "\n        <p><strong>Phishing</strong> is a cyberattack in which attackers masquerade as a trustworthy entity (bank, university, or service) via fraudulent emails, messages, or fake websites to trick victims into revealing sensitive data such as passwords, OTPs, or credit card numbers.</p>\n        <ul>\n          <li><strong>Common Types:</strong> Bulk Email Phishing, <em>Spear Phishing</em> (targeted at specific individuals), <em>Whaling</em> (targeting executives), and <em>Smishing/Vishing</em> (SMS/Voice).</li>\n          <li><strong>Prevention:</strong> Check domain spelling/HTTPS, never click suspicious links, use Multi-Factor Authentication (MFA), and deploy email spam/anti-phishing filters.</li>\n        </ul>",
              "diagrams": []
            },
            {
              "id": "ns-imp-5",
              "num": 5,
              "unit": "Unit 1",
              "question": "Write a short note on SQL Injection.",
              "quick": [
                "SQL Injection (SQLi): Inserting malicious SQL code into web input fields to manipulate backend database queries.",
                "Impact: Bypass login, read/modify/delete sensitive database tables.",
                "Prevention: Parameterized queries (Prepared Statements), input validation, least privilege."
              ],
              "fullHtml": "\n        <p><strong>SQL Injection (SQLi)</strong> is a common web security vulnerability where an attacker injects malicious SQL statements into user input fields (like login forms or search boxes) to trick the application into executing unintended database commands.</p>\n        <ul>\n          <li><strong>Example:</strong> Entering <code>' OR '1'='1</code> in a login field can make the query always evaluate to true, bypassing authentication.</li>\n          <li><strong>Impact:</strong> Unauthorized data exposure, data modification/deletion, or full database compromise.</li>\n          <li><strong>Prevention:</strong> Use <strong>Prepared Statements (Parameterized Queries)</strong>, strict input validation/sanitization, and restrict database user privileges.</li>\n        </ul>",
              "diagrams": []
            },
            {
              "id": "ns-imp-6",
              "num": 6,
              "unit": "Unit 2",
              "question": "Explain Conventional (Symmetric) Encryption model.",
              "quick": [
                "Uses a single shared secret key K for both encryption and decryption.",
                "5 ingredients: Plaintext, Encryption Algorithm, Secret Key, Ciphertext, Decryption Algorithm.",
                "Fast for bulk data, but requires a secure channel to share the secret key."
              ],
              "fullHtml": "\n        <p><strong>Conventional (Symmetric) Encryption</strong> uses the <strong>same secret key</strong> for both encrypting plaintext and decrypting ciphertext.</p>\n        <ul>\n          <li><strong>1. Plaintext (X):</strong> Original readable message.</li>\n          <li><strong>2. Encryption Algorithm (E):</strong> Performs substitutions and transformations on plaintext.</li>\n          <li><strong>3. Secret Key (K):</strong> Shared secret value known only to sender and receiver.</li>\n          <li><strong>4. Ciphertext (Y = E(K, X)):</strong> Scrambled, unreadable output transmitted over the channel.</li>\n          <li><strong>5. Decryption Algorithm (D):</strong> Reverses encryption using the same key: <code>X = D(K, Y)</code>.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p5_x153.jpeg",
                  "caption": "Model of Conventional (Symmetric) Cryptosystem"
                }
              ]
            },
            {
              "id": "ns-imp-7",
              "num": 7,
              "unit": "Unit 2",
              "question": "Explain Public key Cryptography with neat sketch.",
              "quick": [
                "Asymmetric cryptography: Uses a pair of mathematically linked keys — Public Key (shared) and Private Key (secret).",
                "Confidentiality: Encrypt with Receiver's Public Key -> Decrypt with Receiver's Private Key.",
                "Authentication: Sign with Sender's Private Key -> Verify with Sender's Public Key."
              ],
              "fullHtml": "\n        <p><strong>Public-Key (Asymmetric) Cryptography</strong> uses two distinct keys for every user: a <strong>Public Key (PU)</strong> distributed openly and a <strong>Private Key (PR)</strong> kept strictly secret.</p>\n        <ul>\n          <li><strong>For Confidentiality:</strong> Sender encrypts with Receiver's <em>Public Key</em>; only the Receiver can decrypt using their <em>Private Key</em>.</li>\n          <li><strong>For Authentication:</strong> Sender encrypts/signs with their own <em>Private Key</em>; anyone can verify using Sender's <em>Public Key</em>.</li>\n          <li><strong>Examples:</strong> RSA, Diffie-Hellman, ElGamal, ECC.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p7_x187.png",
                  "caption": "Public-Key Cryptosystem (Confidentiality)"
                },
                {
                  "src": "/assets/ns/u2_p9_x235.png",
                  "caption": "Public-Key Authentication & Secrecy"
                }
              ]
            },
            {
              "id": "ns-imp-8",
              "num": 8,
              "unit": "Unit 2",
              "question": "Explain Caesar cipher algorithm with example.",
              "quick": [
                "Monoalphabetic substitution cipher shifting each letter by a fixed key k (typically k = 3).",
                "Encryption: C = (P + k) mod 26 | Decryption: P = (C - k) mod 26.",
                "Example (k=3): HELLO -> KHOOR."
              ],
              "fullHtml": "\n        <p><strong>Caesar Cipher</strong> is one of the earliest substitution ciphers where each letter in the plaintext is shifted by a fixed number of positions <code>k</code> down the alphabet (A=0, B=1, ..., Z=25).</p>\n        <ul>\n          <li><strong>Encryption Formula:</strong> <code>C = (P + k) mod 26</code></li>\n          <li><strong>Decryption Formula:</strong> <code>P = (C - k) mod 26</code></li>\n        </ul>\n        <p><strong>Example (k = 3):</strong> Plaintext = <code>HELLO</code><br>\n        H(7)+3=10(K), E(4)+3=7(H), L(11)+3=14(O), L(11)+3=14(O), O(14)+3=17(R) &rarr; Ciphertext = <strong><code>KHOOR</code></strong>.</p>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p23_x1396.jpeg",
                  "caption": "Caesar / Shift Cipher Wheel"
                }
              ]
            },
            {
              "id": "ns-imp-9",
              "num": 9,
              "unit": "Unit 2",
              "question": "Explain Playfair cipher algorithm with example.",
              "quick": [
                "Digraph substitution cipher encrypting pairs of letters using a 5x5 key matrix (I/J combined).",
                "Rules: Same row -> shift right; Same column -> shift down; Rectangle -> swap columns.",
                "Repeated letters in a pair are separated with filler 'X' (e.g., BALLOON -> BA LX LO ON)."
              ],
              "fullHtml": "\n        <p><strong>Playfair Cipher</strong> is a polygraphic substitution cipher that encrypts <strong>pairs of letters (digraphs)</strong> instead of single letters using a <strong>5×5 key matrix</strong> (combining I and J).</p>\n        <ul>\n          <li><strong>Step 1 (5×5 Matrix):</strong> Fill the keyword without duplicate letters, then fill remaining letters A–Z.</li>\n          <li><strong>Step 2 (Prepare Plaintext):</strong> Split into 2-letter pairs; insert <code>X</code> between identical letters in a pair and pad odd length with <code>X</code>.</li>\n          <li><strong>Step 3 (Encryption Rules):</strong>\n            <ul>\n              <li><em>Same Row:</em> Replace each letter with the one immediately to its right (wrap around).</li>\n              <li><em>Same Column:</em> Replace each letter with the one immediately below it (wrap around).</li>\n              <li><em>Rectangle:</em> Replace each letter with the letter in the same row and the other letter's column.</li>\n            </ul>\n          </li>\n        </ul>",
              "diagrams": []
            },
            {
              "id": "ns-imp-10",
              "num": 10,
              "unit": "Unit 2",
              "question": "Explain Hill cipher algorithm with example.",
              "quick": [
                "Polygraphic substitution cipher using linear algebra (matrix multiplication mod 26).",
                "Encryption: C = (K × P) mod 26 | Decryption: P = (K^-1 × C) mod 26.",
                "Key matrix K must be invertible modulo 26."
              ],
              "fullHtml": "\n        <p><strong>Hill Cipher</strong> is a polygraphic substitution cipher based on linear algebra that encrypts blocks of <code>n</code> letters simultaneously using an <code>n×n</code> key matrix <code>K</code>.</p>\n        <ul>\n          <li><strong>Encryption:</strong> <code>C = (K · P) mod 26</code> (where P is the plaintext column vector, A=0..Z=25).</li>\n          <li><strong>Decryption:</strong> <code>P = (K<sup>-1</sup> · C) mod 26</code> (requires <code>K</code> to be invertible mod 26).</li>\n          <li><strong>Advantage:</strong> Completely hides single-letter frequencies.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p17_x1287.png",
                  "caption": "Hill Cipher Matrix Multiplication Example"
                }
              ]
            },
            {
              "id": "ns-imp-11",
              "num": 11,
              "unit": "Unit 2",
              "question": "Explain SHA-1 algorithm in short with block diagram.",
              "quick": [
                "SHA-1 (Secure Hash Algorithm 1) takes any message (< 2^64 bits) and outputs a fixed 160-bit message digest.",
                "Processes 512-bit blocks using five 32-bit chaining variables (A, B, C, D, E) across 4 rounds of 20 steps (80 steps total).",
                "Steps: Padding -> Append 64-bit length -> Initialize A-E -> Process 512-bit blocks -> Output 160-bit hash."
              ],
              "fullHtml": "\n        <p><strong>SHA-1 (Secure Hash Algorithm)</strong> produces a fixed <strong>160-bit (20-byte) message digest</strong> from an input message of arbitrary length (&lt; 2<sup>64</sup> bits).</p>\n        <ol>\n          <li><strong>Padding:</strong> Append a <code>1</code> bit followed by <code>0</code>s so length &equiv; 448 (mod 512).</li>\n          <li><strong>Append Length:</strong> Append a 64-bit representation of the original message length (total becomes a multiple of 512 bits).</li>\n          <li><strong>Initialize Buffer:</strong> Set five 32-bit registers (A, B, C, D, E) to fixed initial hex constants.</li>\n          <li><strong>Process 512-bit Blocks:</strong> Each block runs through <strong>4 rounds of 20 steps</strong> (80 steps total) using modular addition, bitwise logic, and circular shifts.</li>\n          <li><strong>Output:</strong> Final values of A, B, C, D, E concatenate to form the 160-bit hash.</li>\n        </ol>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p35_x1854.jpeg",
                  "caption": "SHA-1 Compression Function & Rounds"
                }
              ]
            },
            {
              "id": "ns-imp-12",
              "num": 12,
              "unit": "Unit 2",
              "question": "Describe concept of Digital Signature.",
              "quick": [
                "Cryptographic mechanism ensuring Authentication, Integrity, and Non-Repudiation (does NOT provide Confidentiality/Privacy by itself).",
                "Signing: Sender encrypts message hash with Sender's Private Key.",
                "Verification: Receiver decrypts signature with Sender's Public Key and compares hashes."
              ],
              "fullHtml": "\n        <p>A <strong>Digital Signature</strong> is an electronic, cryptographic stamp attached to a digital message that proves the sender's identity and confirms the message was not altered in transit.</p>\n        <ul>\n          <li><strong>Properties Provided:</strong> <strong>Authentication</strong> (verifies sender), <strong>Integrity</strong> (detects tampering), and <strong>Non-Repudiation</strong> (sender cannot deny signing).</li>\n          <li><strong>Note:</strong> Digital signature alone does <em>not</em> provide confidentiality (privacy).</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p40_x2054.jpeg",
                  "caption": "Digital Signature Signing & Verification"
                }
              ]
            },
            {
              "id": "ns-imp-13",
              "num": 13,
              "unit": "Unit 2",
              "question": "Explain Asymmetric Encryption.",
              "quick": [
                "Uses two mathematically related keys: Public Key (encryption/verification) and Private Key (decryption/signing).",
                "Solves the symmetric key-distribution problem.",
                "Slower than symmetric encryption; algorithms include RSA, ECC, Diffie-Hellman."
              ],
              "fullHtml": "\n        <p><strong>Asymmetric Encryption</strong> (Public-Key Encryption) uses a mathematically linked key pair: one key for encryption and a different key for decryption.</p>\n        <ul>\n          <li><strong>Public Key:</strong> Shared openly with everyone; used by senders to encrypt messages for the key owner.</li>\n          <li><strong>Private Key:</strong> Kept secret by the owner; used to decrypt incoming messages.</li>\n          <li><strong>Key Advantage:</strong> Eliminates the need to share a secret key over an insecure channel.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p7_x187.png",
                  "caption": "Asymmetric Encryption Flow"
                }
              ]
            },
            {
              "id": "ns-imp-14",
              "num": 14,
              "unit": "Unit 2",
              "question": "Difference between symmetric encryption and asymmetric encryption.",
              "quick": [
                "Symmetric: 1 shared key, very fast, key distribution is hard (AES, DES).",
                "Asymmetric: 2 keys (Public + Private), slower, easy key distribution (RSA, ECC)."
              ],
              "fullHtml": "\n        <table>\n          <thead><tr><th>Parameter</th><th>Symmetric Encryption</th><th>Asymmetric Encryption</th></tr></thead>\n          <tbody>\n            <tr><td><strong>Keys Used</strong></td><td>Single shared secret key for both encryption &amp; decryption.</td><td>Two keys: Public Key and Private Key.</td></tr>\n            <tr><td><strong>Speed</strong></td><td>Very fast (suitable for large data).</td><td>Slower (heavy mathematical operations).</td></tr>\n            <tr><td><strong>Key Distribution</strong></td><td>Difficult (needs secure channel to share key).</td><td>Easy (Public Key is shared openly).</td></tr>\n            <tr><td><strong>Security Goal</strong></td><td>Provides Confidentiality.</td><td>Provides Confidentiality, Authentication &amp; Non-repudiation.</td></tr>\n            <tr><td><strong>Examples</strong></td><td>DES, 3DES, AES, Blowfish.</td><td>RSA, Diffie-Hellman, ECC, ElGamal.</td></tr>\n          </tbody>\n        </table>",
              "diagrams": []
            },
            {
              "id": "ns-imp-15",
              "num": 15,
              "unit": "Unit 2",
              "question": "Explain vernam cipher (One Time Pad) with example.",
              "quick": [
                "Uses a truly random key at least as long as the plaintext, used only once.",
                "Encryption: C_i = (P_i + K_i) mod 26 (or XOR in binary).",
                "Unbreakable (perfect secrecy) if key is truly random and never reused."
              ],
              "fullHtml": "\n        <p><strong>Vernam Cipher (One-Time Pad)</strong> is an unbreakable cipher that combines each plaintext character/bit with a truly random key of the <strong>exact same length</strong> that is used only once.</p>\n        <ul>\n          <li><strong>Formula:</strong> <code>C<sub>i</sub> = (P<sub>i</sub> + K<sub>i</sub>) mod 26</code> (or <code>P<sub>i</sub> &oplus; K<sub>i</sub></code> in binary).</li>\n          <li><strong>Example:</strong> Plaintext = <code>HOW</code> (7, 14, 22), Key = <code>NCB</code> (13, 2, 1) &rarr; (7+13)%26=20(U), (14+2)%26=16(Q), (22+1)%26=23(X) &rarr; Ciphertext = <strong><code>UQX</code></strong>.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p20_x1314.jpeg",
                  "caption": "Vernam Cipher (One-Time Pad) Example"
                }
              ]
            },
            {
              "id": "ns-imp-16",
              "num": 16,
              "unit": "Unit 2",
              "question": "Explain rail fence technique with example.",
              "quick": [
                "Transposition cipher: Plaintext letters are written diagonally down and up across 'k' rails (rows), then read row-by-row.",
                "Example (depth 2): 'MEET ME' -> Row 1: M E M, Row 2: E T E -> Ciphertext: MEMETE."
              ],
              "fullHtml": "\n        <p><strong>Rail Fence Cipher</strong> is a simple <strong>transposition cipher</strong> that rearranges letter positions without changing the letters themselves.</p>\n        <ul>\n          <li><strong>Steps:</strong> Write plaintext diagonally downward and upward across <code>k</code> rails (rows), then read off each rail row-by-row.</li>\n          <li><strong>Example (Depth = 2, Plaintext = <code>MEETME</code>):</strong>\n            <ul>\n              <li>Rail 1: <code>M . E . M .</code> &rarr; <code>MEM</code></li>\n              <li>Rail 2: <code>. E . T . E</code> &rarr; <code>ETE</code></li>\n              <li><strong>Ciphertext:</strong> <code>MEMETE</code></li>\n            </ul>\n          </li>\n        </ul>",
              "diagrams": []
            },
            {
              "id": "ns-imp-17",
              "num": 17,
              "unit": "Unit 2",
              "question": "Write a short note on steganography.",
              "quick": [
                "Steganography: Hiding the very existence of a secret message inside another harmless cover file (image, audio, video, text).",
                "Common method: LSB (Least Significant Bit) substitution in image pixels.",
                "Difference from Cryptography: Cryptography scrambles content; Steganography hides that a message exists."
              ],
              "fullHtml": "\n        <p><strong>Steganography</strong> is the art and science of concealing a secret message inside an ordinary, non-secret cover medium (such as an image, audio, video, or text file) so that no one suspects hidden communication is occurring.</p>\n        <ul>\n          <li><strong>Technique (LSB):</strong> Replaces the Least Significant Bits of image pixels with bits of the secret message without noticeable visual distortion.</li>\n          <li><strong>vs. Cryptography:</strong> Cryptography makes a message unreadable, whereas steganography hides its existence altogether (often combined for double security).</li>\n        </ul>",
              "diagrams": []
            },
            {
              "id": "ns-imp-18",
              "num": 18,
              "unit": "Unit 2",
              "question": "Define: hash function. Draw block diagram of hash function.",
              "quick": [
                "Hash Function: One-way mathematical function mapping variable-length data M to a fixed-size hash value h = H(M).",
                "Key properties: Pre-image resistant (one-way), Second pre-image resistant, Collision resistant.",
                "Examples: MD5 (128-bit), SHA-1 (160-bit), SHA-256 (256-bit)."
              ],
              "fullHtml": "\n        <p>A <strong>Cryptographic Hash Function</strong> accepts a variable-length input message <code>M</code> and produces a fixed-length output called a <strong>hash value / message digest</strong> <code>h = H(M)</code>.</p>\n        <ul>\n          <li><strong>One-Way (Pre-image Resistance):</strong> Computationally infeasible to reconstruct <code>M</code> from <code>h</code>.</li>\n          <li><strong>Collision Resistance:</strong> Extremely hard to find two different messages with the same hash.</li>\n          <li><strong>Uses:</strong> Password storage, integrity verification, digital signatures.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p39_x2044.png",
                  "caption": "Hash Function in Digital Signature Generation"
                }
              ]
            },
            {
              "id": "ns-imp-19",
              "num": 19,
              "unit": "Unit 2",
              "question": "Explain process for generating digital signature.",
              "quick": [
                "1) Hash the message M using SHA/MD5 to get digest H(M).",
                "2) Encrypt H(M) with Sender's Private Key -> Digital Signature.",
                "3) Receiver hashes received M and decrypts signature with Sender's Public Key; if both hashes match, signature is valid."
              ],
              "fullHtml": "\n        <ol>\n          <li><strong>Signing (Sender Side):</strong>\n            <ul>\n              <li>Compute the message digest <code>h = H(M)</code> using a hash function (e.g., SHA-256).</li>\n              <li>Encrypt <code>h</code> using the <strong>Sender's Private Key (PR<sub>A</sub>)</strong> to create the Digital Signature.</li>\n              <li>Send <code>M + Digital Signature</code> to the receiver.</li>\n            </ul>\n          </li>\n          <li><strong>Verification (Receiver Side):</strong>\n            <ul>\n              <li>Compute a fresh hash <code>h<sub>1</sub> = H(M)</code> of the received message.</li>\n              <li>Decrypt the signature using the <strong>Sender's Public Key (PU<sub>A</sub>)</strong> to recover <code>h<sub>2</sub></code>.</li>\n              <li>If <code>h<sub>1</sub> == h<sub>2</sub></code>, the message is authentic and untampered.</li>\n            </ul>\n          </li>\n        </ol>",
              "diagrams": [
                {
                  "src": "/assets/ns/u2_p39_x2044.png",
                  "caption": "Digital Signature Generation Process"
                }
              ]
            },
            {
              "id": "ns-imp-20",
              "num": 20,
              "unit": "Unit 3",
              "question": "Explain public key infrastructure.",
              "quick": [
                "PKI: Framework of roles, policies, hardware, and software to create, manage, distribute, verify, and revoke digital certificates.",
                "Core components: CA (Certificate Authority), RA (Registration Authority), Certificate Repository, CRL/OCSP.",
                "Binds a user's identity to their Public Key securely."
              ],
              "fullHtml": "\n        <p><strong>Public Key Infrastructure (PKI)</strong> is a complete framework of policies, roles, hardware, and software needed to issue, manage, store, distribute, and revoke digital certificates.</p>\n        <ul>\n          <li><strong>Certificate Authority (CA):</strong> Trusted third party that issues and digitally signs certificates.</li>\n          <li><strong>Registration Authority (RA):</strong> Verifies the applicant's identity before forwarding the request to the CA.</li>\n          <li><strong>Certificate Repository &amp; CRL:</strong> Stores active certificates and lists revoked/compromised certificates.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u3_p3_x112.jpeg",
                  "caption": "PKI Architecture Overview"
                }
              ]
            },
            {
              "id": "ns-imp-21",
              "num": 21,
              "unit": "Unit 3",
              "question": "Explain the role of a RA in creation of digital certificate.",
              "quick": [
                "RA (Registration Authority) acts as the verification gatekeeper between the user and the CA.",
                "Responsibilities: Accept certificate requests, verify applicant identity/documents, validate CSR, forward approved requests to CA.",
                "RA does NOT issue/sign certificates itself."
              ],
              "fullHtml": "\n        <p>The <strong>Registration Authority (RA)</strong> acts as a trusted intermediary between the user and the Certificate Authority (CA).</p>\n        <ul>\n          <li><strong>Identity Verification:</strong> Authenticates the applicant's identity (documents, domain ownership, credentials).</li>\n          <li><strong>Request Validation:</strong> Checks the Certificate Signing Request (CSR) and public key validity.</li>\n          <li><strong>Forwarding:</strong> Approves and forwards verified requests to the CA for signing (the RA itself never signs certificates).</li>\n        </ul>",
              "diagrams": []
            },
            {
              "id": "ns-imp-22",
              "num": 22,
              "unit": "Unit 3",
              "question": "Explain the role of a CA in creation of digital certificate.",
              "quick": [
                "CA (Certificate Authority) is the trusted root entity that issues, signs, and manages digital certificates.",
                "Responsibilities: Sign certificates with CA's Private Key, publish certificates, maintain CRL (Certificate Revocation List), and renew/revoke compromised certs."
              ],
              "fullHtml": "\n        <p>The <strong>Certificate Authority (CA)</strong> is the central trusted authority in PKI responsible for issuing and managing digital certificates.</p>\n        <ul>\n          <li><strong>Issuing &amp; Signing:</strong> Binds the user's identity to their public key and signs the X.509 certificate with the CA's own Private Key.</li>\n          <li><strong>Publishing:</strong> Places issued certificates in a public directory/repository.</li>\n          <li><strong>Revocation &amp; Renewal:</strong> Invalidates compromised certificates by publishing them to the <strong>CRL (Certificate Revocation List)</strong>.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u3_p10_x475.jpeg",
                  "caption": "Hierarchy of Certificate Authorities (CA)"
                }
              ]
            },
            {
              "id": "ns-imp-23",
              "num": 23,
              "unit": "Unit 3",
              "question": "List out different trust models. Explain any one model.",
              "quick": [
                "Trust Models: 1) Direct/Web of Trust, 2) Hierarchical (Tree) Trust Model, 3) Bridge (Peer-to-Peer) Trust Model, 4) Hybrid Trust Model.",
                "Hierarchical Model: Single Root CA at top certifies Intermediate/Subordinate CAs below it in a tree."
              ],
              "fullHtml": "\n        <p>PKI <strong>Trust Models</strong> define how users establish trust in digital certificates:</p>\n        <ul>\n          <li><strong>1. Hierarchical (Tree) Trust Model</strong></li>\n          <li><strong>2. Bridge / Peer-to-Peer (Mesh) Trust Model</strong></li>\n          <li><strong>3. Hybrid Trust Model</strong></li>\n          <li><strong>4. Web of Trust (Third-party / PGP)</strong></li>\n        </ul>\n        <h3>Hierarchical Trust Model</h3>\n        <p>A single <strong>Root CA</strong> sits at the top of an inverted tree and issues certificates to subordinate/intermediate CAs, which in turn certify end users. Every user trusts the Root CA, making trust paths simple and scalable.</p>",
              "diagrams": [
                {
                  "src": "/assets/ns/u3_p21_x1002.jpeg",
                  "caption": "Hierarchical (Tree) Trust Model"
                },
                {
                  "src": "/assets/ns/u3_p24_x1173.jpeg",
                  "caption": "Bridge (Peer-to-Peer) Trust Model"
                }
              ]
            },
            {
              "id": "ns-imp-24",
              "num": 24,
              "unit": "Unit 4",
              "question": "Draw & Explain Kerberos Authentication System.",
              "quick": [
                "Kerberos: Ticket-based network authentication protocol using symmetric encryption and a trusted KDC (Key Distribution Center).",
                "KDC has 2 parts: AS (Authentication Server -> issues TGT) and TGS (Ticket Granting Server -> issues Service Ticket).",
                "Provides mutual authentication & Single Sign-On (SSO); relies on synchronized clocks (NTP)."
              ],
              "fullHtml": "\n        <p><strong>Kerberos</strong> is a centralized, ticket-based authentication protocol for client/server applications over insecure networks.</p>\n        <ul>\n          <li><strong>KDC (Key Distribution Center):</strong> Trusted server consisting of:\n            <ul>\n              <li><strong>AS (Authentication Server):</strong> Verifies user credentials and issues a <em>Ticket-Granting Ticket (TGT)</em>.</li>\n              <li><strong>TGS (Ticket-Granting Server):</strong> Validates the TGT and issues a <em>Service Ticket</em> for the requested server.</li>\n            </ul>\n          </li>\n          <li><strong>Workflow:</strong> Client logs in to AS &rarr; gets TGT &rarr; sends TGT to TGS &rarr; gets Service Ticket &rarr; presents Service Ticket to Application Server for mutual authentication.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u4_p20_x1326.png",
                  "caption": "Kerberos Authentication Flow"
                }
              ]
            },
            {
              "id": "ns-imp-25",
              "num": 25,
              "unit": "Unit 4",
              "question": "Explain IP security architecture.",
              "quick": [
                "IPSec operates at the Network Layer (Layer 3) to secure IP packets.",
                "Two main protocols: AH (Authentication Header -> integrity + auth) and ESP (Encapsulating Security Payload -> confidentiality + integrity + auth).",
                "Two modes: Transport Mode (encrypts payload only) and Tunnel Mode (encrypts entire IP packet for VPNs)."
              ],
              "fullHtml": "\n        <p><strong>IPSec (IP Security)</strong> is a suite of protocols providing security services at the <strong>Network Layer (Layer 3)</strong> for IPv4 and IPv6 traffic.</p>\n        <ul>\n          <li><strong>Protocols:</strong>\n            <ul>\n              <li><strong>AH (Authentication Header):</strong> Provides data integrity, origin authentication, and anti-replay protection (no encryption).</li>\n              <li><strong>ESP (Encapsulating Security Payload):</strong> Provides confidentiality (encryption) plus integrity and authentication.</li>\n            </ul>\n          </li>\n          <li><strong>Modes:</strong> <strong>Transport Mode</strong> (protects upper-layer payload; host-to-host) and <strong>Tunnel Mode</strong> (wraps entire original IP packet inside a new IP packet; gateway-to-gateway VPNs).</li>\n          <li><strong>IKE &amp; SA:</strong> Uses Security Associations (SA) managed via Internet Key Exchange (IKE).</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u4_p36_x2541.jpeg",
                  "caption": "IPSec Architecture"
                },
                {
                  "src": "/assets/ns/u4_p40_x2764.jpeg",
                  "caption": "Transport Mode vs. Tunnel Mode"
                }
              ]
            },
            {
              "id": "ns-imp-26",
              "num": 26,
              "unit": "Unit 4",
              "question": "List and explain security Topology.",
              "quick": [
                "Security Topology: Designing network zones with Firewalls, DMZ (Demilitarized Zone), and VLANs to isolate public and internal assets.",
                "Firewall types: Packet Filter, Application Gateway (Proxy), Circuit-level Gateway, Stateful Inspection.",
                "DMZ hosts public servers (Web/Mail) isolated from the private LAN."
              ],
              "fullHtml": "\n        <p><strong>Security Topology</strong> organizes a network into protected zones using firewalls, segmentation, and perimeter networks to limit attack impact.</p>\n        <ul>\n          <li><strong>1. Firewalls:</strong> Filter incoming/outgoing traffic (Packet Filtering, Stateful Inspection, Application-Level Gateways).</li>\n          <li><strong>2. DMZ (Demilitarized Zone):</strong> A buffer subnetwork between the untrusted Internet and trusted internal LAN that hosts public-facing servers (Web, Email, DNS).</li>\n          <li><strong>3. VLANs (Virtual LANs):</strong> Logically segment a physical network into isolated broadcast domains so breaches cannot spread laterally.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u4_p26_x1714.jpeg",
                  "caption": "DMZ (Demilitarized Zone) Security Topology"
                },
                {
                  "src": "/assets/ns/u4_p33_x2255.jpeg",
                  "caption": "VLAN Segmentation"
                }
              ]
            },
            {
              "id": "ns-imp-27",
              "num": 27,
              "unit": "Unit 5",
              "question": "Define intrusion detection system (IDS). Explain types of IDS with its advantages.",
              "quick": [
                "IDS: Hardware/software system that monitors network or host activity for malicious behavior or policy violations and raises alerts.",
                "By placement: NIDS (Network-based) & HIDS (Host-based).",
                "By detection method: Signature-based (known patterns) & Anomaly-based (unusual behavior/zero-days)."
              ],
              "fullHtml": "\n        <p>An <strong>Intrusion Detection System (IDS)</strong> monitors network traffic or system logs for suspicious activity and alerts administrators when unauthorized access or attacks are detected.</p>\n        <ul>\n          <li><strong>NIDS (Network-based IDS):</strong> Placed at strategic network points to inspect all subnet traffic. <em>Advantage:</em> Monitors entire network without host overhead.</li>\n          <li><strong>HIDS (Host-based IDS):</strong> Installed on individual hosts to monitor OS logs, files, and local traffic. <em>Advantage:</em> Detects local insider misuse and encrypted-payload attacks after decryption.</li>\n          <li><strong>Signature-based vs. Anomaly-based:</strong> Signature-based matches known attack patterns (low false positives); Anomaly-based detects deviations from normal baselines (catches zero-day attacks).</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u5_p4_x311.jpeg",
                  "caption": "Logical Components of IDS"
                },
                {
                  "src": "/assets/ns/u5_p5_x331.jpeg",
                  "caption": "Types of IDS"
                }
              ]
            },
            {
              "id": "ns-imp-28",
              "num": 28,
              "unit": "Unit 5",
              "question": "Explain secure electronic Transaction (SET).",
              "quick": [
                "SET: Application-layer protocol developed by Visa & MasterCard for secure online credit card payments.",
                "Uses Dual Signature: Links Order Info (OI) for Merchant and Payment Info (PI) for Bank without exposing card details to Merchant.",
                "Provides confidentiality, integrity, and mutual authentication via CA certificates."
              ],
              "fullHtml": "\n        <p><strong>SET (Secure Electronic Transaction)</strong> is an application-layer security protocol designed to protect online credit card transactions between Cardholder, Merchant, and Payment Gateway/Bank.</p>\n        <ul>\n          <li><strong>Dual Signature:</strong> Cryptographically links <em>Order Information (OI)</em> and <em>Payment Information (PI)</em> so the Merchant sees only the order and the Bank sees only the payment—protecting customer card privacy.</li>\n          <li><strong>Mutual Authentication:</strong> All parties use digital certificates issued by a Certificate Authority (CA).</li>\n          <li><strong>Encryption:</strong> Traditionally uses DES for confidentiality and RSA for key exchange/signatures.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u5_p17_x691.jpeg",
                  "caption": "SET Architecture & Participants"
                },
                {
                  "src": "/assets/ns/u5_p20_x1073.jpeg",
                  "caption": "Dual Signature in SET"
                }
              ]
            },
            {
              "id": "ns-imp-29",
              "num": 29,
              "unit": "Unit 5",
              "question": "Explain SSL in detail.",
              "quick": [
                "SSL (Secure Sockets Layer): Security protocol between Transport (TCP) and Application Layer (HTTP -> HTTPS).",
                "Handshake Protocol: Negotiates cipher suite, authenticates server/client via certificates, and exchanges session keys.",
                "Record Protocol: Fragments, compresses, MAC-signs, and encrypts application data."
              ],
              "fullHtml": "\n        <p><strong>SSL (Secure Sockets Layer)</strong> (precursor to TLS) provides encrypted, authenticated communication between a web browser and server (HTTPS) sitting between TCP and the Application Layer.</p>\n        <ul>\n          <li><strong>1. SSL Handshake Protocol:</strong> Authenticates the server (and optionally client) using X.509 certificates, negotiates cipher suites, and establishes a shared symmetric session key.</li>\n          <li><strong>2. SSL Record Protocol:</strong> Provides confidentiality and integrity by fragmenting data, optionally compressing, adding a MAC, and encrypting with the session key.</li>\n          <li><strong>3. Change Cipher Spec &amp; Alert Protocols:</strong> Signal encryption activation and report errors/warnings.</li>\n        </ul>",
              "diagrams": [
                {
                  "src": "/assets/ns/u5_p15_x636.jpeg",
                  "caption": "SSL Handshake Protocol"
                },
                {
                  "src": "/assets/ns/u5_p16_x667.jpeg",
                  "caption": "SSL Record Protocol"
                }
              ]
            },
            {
              "id": "ns-imp-30",
              "num": 30,
              "unit": "Unit 3",
              "question": "List out and explain steps to obtain Digital certificate OR steps to verify digital certificate.",
              "quick": [
                "Obtain Cert: 1) Generate key pair, 2) Register & submit CSR to RA, 3) RA verifies identity, 4) CA signs & issues cert, 5) Download & install.",
                "Verify Cert: 1) Check CA signature, 2) Check expiry date, 3) Check CRL/OCSP revocation status, 4) Verify domain/subject identity."
              ],
              "fullHtml": "\n        <h3>Steps to Obtain a Digital Certificate</h3>\n        <ol>\n          <li>Generate a Public/Private key pair and create a Certificate Signing Request (CSR).</li>\n          <li>Register and submit the CSR + identity proof to the Registration Authority (RA).</li>\n          <li>RA verifies identity and forwards the approved request to the CA.</li>\n          <li>CA signs the certificate with its Private Key and issues it to the user.</li>\n        </ol>\n        <h3>Steps to Verify a Digital Certificate</h3>\n        <ol>\n          <li>Verify the CA's digital signature using the trusted CA's Public Key.</li>\n          <li>Check the validity period (not expired or not yet valid).</li>\n          <li>Check revocation status via CRL or OCSP to ensure it wasn't revoked.</li>\n          <li>Confirm the subject/domain name matches the communicating party.</li>\n        </ol>",
              "diagrams": [
                {
                  "src": "/assets/ns/u3_p14_x566.jpeg",
                  "caption": "Steps to Obtain a Digital Certificate"
                },
                {
                  "src": "/assets/ns/u3_p16_x685.png",
                  "caption": "Steps to Verify a Digital Certificate"
                }
              ]
            }
          ],
          "mcqs": [
            {
              "id": "ns-m-1",
              "unit": "Unit 2",
              "q": "An algorithm in encryption is called _____________",
              "opts": [
                "Algorithm",
                "Procedure",
                "Cipher",
                "Module"
              ],
              "ans": 2,
              "exp": "An algorithm used in encryption/decryption is referred to as a cipher."
            },
            {
              "id": "ns-m-2",
              "unit": "Unit 2",
              "q": "The information that gets transformed in encryption is ____________",
              "opts": [
                "Plain text",
                "Parallel text",
                "Encrypted text",
                "Decrypted text"
              ],
              "ans": 0,
              "exp": "The readable text transformed by a cipher is called plain text."
            },
            {
              "id": "ns-m-3",
              "unit": "Unit 1",
              "q": "Which is not an objective of network security?",
              "opts": [
                "Identification",
                "Authentication",
                "Access control",
                "Lock"
              ],
              "ans": 3,
              "exp": "Identification, Authentication, and Access control are objectives of network security; Lock is not."
            },
            {
              "id": "ns-m-4",
              "unit": "Unit 1",
              "q": "MIM stands for _____________________",
              "opts": [
                "Men-in-the-more-attack",
                "Man-in-the-middle attack",
                "Mac-in-the-more attack",
                "Men-in-the-minimum-attack"
              ],
              "ans": 1,
              "exp": "MITM/MIM stands for Man-in-the-Middle attack."
            },
            {
              "id": "ns-m-5",
              "unit": "Unit 1",
              "q": "Network Security provides authentication and access control for resources.",
              "opts": [
                "True",
                "False"
              ],
              "ans": 0,
              "exp": "True. Network security protects vital resources via authentication and access control."
            },
            {
              "id": "ns-m-6",
              "unit": "Unit 1",
              "q": "Three security goals (CIA triad) are:",
              "opts": [
                "Confidentiality, cryptography, and nonrepudiation",
                "Confidentiality, encryption, and decryption",
                "Confidentiality, integrity, and availability",
                "None of the choices are correct"
              ],
              "ans": 2,
              "exp": "The three core security goals are Confidentiality, Integrity, and Availability."
            },
            {
              "id": "ns-m-7",
              "unit": "Unit 2",
              "q": "In __________ cryptography, the same key is used by the sender and the receiver.",
              "opts": [
                "Symmetric-key",
                "Asymmetric-key",
                "Public-key",
                "None of the choices are correct"
              ],
              "ans": 0,
              "exp": "Symmetric-key (conventional) cryptography uses one shared secret key."
            },
            {
              "id": "ns-m-8",
              "unit": "Unit 2",
              "q": "Digital signature does not provide _________.",
              "opts": [
                "Nonrepudiation",
                "Privacy",
                "Authentication",
                "Provides all of the choices"
              ],
              "ans": 1,
              "exp": "Digital signature provides authentication, integrity, and non-repudiation, but not privacy/confidentiality."
            },
            {
              "id": "ns-m-9",
              "unit": "Unit 2",
              "q": "After a message is encrypted, it is called _______.",
              "opts": [
                "Plaintext",
                "Ciphertext",
                "Cryptotext",
                "None of the choices are correct"
              ],
              "ans": 1,
              "exp": "Encrypted plaintext is called ciphertext."
            },
            {
              "id": "ns-m-10",
              "unit": "Unit 1",
              "q": "Which of the following attacks threatens availability?",
              "opts": [
                "Replaying",
                "Modification",
                "Denial of service",
                "None of the choices are correct"
              ],
              "ans": 2,
              "exp": "Denial of Service (DoS) floods or disables resources, threatening availability."
            },
            {
              "id": "ns-m-11",
              "unit": "Unit 2",
              "q": "When a message is signed using an asymmetric key, the sender uses _______ to sign.",
              "opts": [
                "His or her own symmetric key",
                "His or her own private key",
                "His or her own public key",
                "None of the choices are correct"
              ],
              "ans": 1,
              "exp": "The sender signs using their own Private Key so anyone can verify with their Public Key."
            },
            {
              "id": "ns-m-12",
              "unit": "Unit 1",
              "q": "Which type of authentication uses physical characteristics such as fingerprints or facial recognition?",
              "opts": [
                "Password authentication",
                "Two-factor authentication",
                "Biometric authentication",
                "Token authentication"
              ],
              "ans": 2,
              "exp": "Biometric authentication relies on physical/behavioral human traits."
            },
            {
              "id": "ns-m-13",
              "unit": "Unit 2",
              "q": "The ___________ is encrypted text.",
              "opts": [
                "Cipher text",
                "Cipher script",
                "Secret text",
                "Secret script"
              ],
              "ans": 0,
              "exp": "Encrypted text is called Cipher text."
            },
            {
              "id": "ns-m-14",
              "unit": "Unit 1",
              "q": "_____________ is the process of identifying an individual, usually based on username and password.",
              "opts": [
                "Authentication",
                "Authorization",
                "Integrity",
                "Cryptography"
              ],
              "ans": 0,
              "exp": "Authentication verifies who a user is."
            },
            {
              "id": "ns-m-15",
              "unit": "Unit 2",
              "q": "Symmetric encryption is also known as:",
              "opts": [
                "Public-key encryption",
                "Asymmetric encryption",
                "Conventional encryption",
                "Hybrid encryption"
              ],
              "ans": 2,
              "exp": "Symmetric encryption is also called conventional encryption."
            },
            {
              "id": "ns-m-16",
              "unit": "Unit 2",
              "q": "Digital signature cannot provide _________ for the message.",
              "opts": [
                "Authentication",
                "Nonrepudiation",
                "Confidentiality",
                "Integrity"
              ],
              "ans": 2,
              "exp": "A digital signature does not encrypt the message content, so it does not provide confidentiality."
            },
            {
              "id": "ns-m-17",
              "unit": "Unit 3",
              "q": "What does PKI stand for?",
              "opts": [
                "Public Key Infrastructure",
                "Private Key Infrastructure",
                "Public Key Interface",
                "Private Key Interface"
              ],
              "ans": 0,
              "exp": "PKI stands for Public Key Infrastructure."
            },
            {
              "id": "ns-m-18",
              "unit": "Unit 3",
              "q": "What is the role of a Certificate Authority (CA)?",
              "opts": [
                "To generate public keys",
                "To issue digital certificates",
                "To encrypt messages",
                "To create private keys"
              ],
              "ans": 1,
              "exp": "The CA issues and digitally signs digital certificates."
            },
            {
              "id": "ns-m-19",
              "unit": "Unit 3",
              "q": "What is a digital certificate used for?",
              "opts": [
                "To bind an individual's identity to a public key",
                "To encrypt data",
                "To generate private keys",
                "To store passwords"
              ],
              "ans": 0,
              "exp": "A digital certificate binds a subject's identity to their public key."
            },
            {
              "id": "ns-m-20",
              "unit": "Unit 3",
              "q": "What is the purpose of a Registration Authority (RA)?",
              "opts": [
                "To issue certificates",
                "To verify identities",
                "To encrypt data",
                "To manage keys"
              ],
              "ans": 1,
              "exp": "The RA verifies applicant identities before the CA issues a certificate."
            },
            {
              "id": "ns-m-21",
              "unit": "Unit 1",
              "q": "What is a man-in-the-middle attack?",
              "opts": [
                "A type of encryption",
                "A method of key generation",
                "An attack where a third party intercepts communication",
                "A way to verify identities"
              ],
              "ans": 2,
              "exp": "In MITM, an attacker secretly intercepts/relays communication between two parties."
            },
            {
              "id": "ns-m-22",
              "unit": "Unit 3",
              "q": "What does the CA do after validating a certificate request?",
              "opts": [
                "Revokes the certificate",
                "Generates a digital certificate",
                "Deletes the request",
                "Sends a public key"
              ],
              "ans": 1,
              "exp": "After validation, the CA generates and signs a digital certificate."
            },
            {
              "id": "ns-m-23",
              "unit": "Unit 2",
              "q": "What is the main function of public key cryptography?",
              "opts": [
                "To encrypt data using a single key",
                "To bind identities to public keys",
                "To allow secure communication between parties",
                "To generate random keys"
              ],
              "ans": 2,
              "exp": "Public-key cryptography enables secure communication and authentication without a pre-shared secret."
            },
            {
              "id": "ns-m-24",
              "unit": "Unit 3",
              "q": "What is the third-party trust model in PKI?",
              "opts": [
                "Trusting only the sender",
                "Trusting only the receiver",
                "Trusting an external entity to verify identities",
                "Trusting no one"
              ],
              "ans": 2,
              "exp": "Third-party trust relies on an external trusted entity (like a CA) to verify identities."
            },
            {
              "id": "ns-m-25",
              "unit": "Unit 3",
              "q": "What is the first step in obtaining a digital certificate?",
              "opts": [
                "Generating a key pair",
                "Registering for a digital certificate",
                "Verifying the certificate",
                "Issuing the certificate"
              ],
              "ans": 1,
              "exp": "Per the question bank, registering for a digital certificate is the first step."
            },
            {
              "id": "ns-m-26",
              "unit": "Unit 3",
              "q": "What is the purpose of revoking a certificate?",
              "opts": [
                "To issue a new certificate",
                "To invalidate a compromised certificate",
                "To generate a new key pair",
                "To verify identities"
              ],
              "ans": 1,
              "exp": "Revocation invalidates a compromised or no-longer-trusted certificate before expiry."
            },
            {
              "id": "ns-m-27",
              "unit": "Unit 4",
              "q": "What is the primary function of a firewall?",
              "opts": [
                "To control the flow of traffic into and out of a network",
                "To store data securely",
                "To provide internet access",
                "To manage user accounts"
              ],
              "ans": 0,
              "exp": "A firewall controls incoming and outgoing network traffic based on security rules."
            },
            {
              "id": "ns-m-28",
              "unit": "Unit 4",
              "q": "Which type of firewall works at the Application Layer of the OSI model?",
              "opts": [
                "Packet filters",
                "Application-level gateways",
                "Circuit level gateways",
                "Stateful multilayer inspection firewalls"
              ],
              "ans": 1,
              "exp": "Application-level gateways (proxies) inspect traffic at the Application Layer."
            },
            {
              "id": "ns-m-29",
              "unit": "Unit 4",
              "q": "What does DMZ stand for in network security?",
              "opts": [
                "Demilitarized Zone",
                "Data Management Zone",
                "Digital Media Zone",
                "Dynamic Management Zone"
              ],
              "ans": 0,
              "exp": "DMZ stands for Demilitarized Zone."
            },
            {
              "id": "ns-m-30",
              "unit": "Unit 4",
              "q": "What is the main purpose of Kerberos authentication?",
              "opts": [
                "To provide strong authentication for client/server applications",
                "To encrypt data in transit",
                "To manage user permissions",
                "To monitor network traffic"
              ],
              "ans": 0,
              "exp": "Kerberos provides strong ticket-based authentication for client/server apps."
            },
            {
              "id": "ns-m-31",
              "unit": "Unit 4",
              "q": "Which protocol is used for time synchronization in network security?",
              "opts": [
                "SMTP",
                "NTP",
                "DNS",
                "HTTP"
              ],
              "ans": 1,
              "exp": "NTP (Network Time Protocol) synchronizes clocks, critical for Kerberos tickets."
            },
            {
              "id": "ns-m-32",
              "unit": "Unit 4",
              "q": "What is the role of the Key Distribution Center (KDC) in Kerberos?",
              "opts": [
                "To manage user accounts",
                "To perform mutual authentication",
                "To encrypt data",
                "To monitor network traffic"
              ],
              "ans": 1,
              "exp": "The KDC issues tickets to enable mutual authentication."
            },
            {
              "id": "ns-m-33",
              "unit": "Unit 4",
              "q": "What does IPSec primarily provide?",
              "opts": [
                "Network layer security",
                "Application layer security",
                "Physical layer security",
                "Transport layer security"
              ],
              "ans": 0,
              "exp": "IPSec secures IP packets at the Network Layer (Layer 3)."
            },
            {
              "id": "ns-m-34",
              "unit": "Unit 1",
              "q": "Which of the following is a common threat to email security?",
              "opts": [
                "Phishing",
                "Data encryption",
                "Firewall breaches",
                "Network segmentation"
              ],
              "ans": 0,
              "exp": "Phishing is one of the most common email security threats."
            },
            {
              "id": "ns-m-35",
              "unit": "Unit 4",
              "q": "What is the purpose of packet filtering in firewalls?",
              "opts": [
                "To block all incoming traffic",
                "To pass or block packets based on addresses and ports",
                "To encrypt data",
                "To manage user sessions"
              ],
              "ans": 1,
              "exp": "Packet filters inspect IP addresses, ports, and protocol headers to allow or block packets."
            },
            {
              "id": "ns-m-36",
              "unit": "Unit 4",
              "q": "What is a VLAN?",
              "opts": [
                "A type of firewall",
                "A method of dividing a physical network into multiple segments",
                "A protocol for email security",
                "A type of malware"
              ],
              "ans": 1,
              "exp": "VLANs logically divide a physical network into isolated segments."
            },
            {
              "id": "ns-m-37",
              "unit": "Unit 5",
              "q": "What is the primary purpose of an Intrusion Detection System (IDS)?",
              "opts": [
                "To prevent unauthorized access",
                "To detect unauthorized access",
                "To encrypt data",
                "To manage network traffic"
              ],
              "ans": 1,
              "exp": "An IDS detects and alerts on unauthorized access or suspicious activity."
            },
            {
              "id": "ns-m-38",
              "unit": "Unit 5",
              "q": "Which type of IDS is based on predefined signatures of known threats?",
              "opts": [
                "Anomaly-based IDS",
                "Signature-based IDS",
                "Host-based IDS",
                "Network-based IDS"
              ],
              "ans": 1,
              "exp": "Signature-based IDS matches traffic against known attack signatures."
            },
            {
              "id": "ns-m-39",
              "unit": "Unit 5",
              "q": "What does SSL stand for in the context of web security?",
              "opts": [
                "Secure Socket Layer",
                "Secure System Layer",
                "Socket Security Layer",
                "System Security Layer"
              ],
              "ans": 0,
              "exp": "SSL stands for Secure Socket Layer."
            },
            {
              "id": "ns-m-40",
              "unit": "Unit 5",
              "q": "Which layer of the OSI model does Secure Electronic Transaction (SET) operate at?",
              "opts": [
                "Network Layer",
                "Transport Layer",
                "Application Layer",
                "Data Link Layer"
              ],
              "ans": 2,
              "exp": "SET operates at the Application Layer."
            },
            {
              "id": "ns-m-41",
              "unit": "Unit 5",
              "q": "What is a key requirement of the SET protocol?",
              "opts": [
                "Data compression",
                "Mutual authentication",
                "Data redundancy",
                "Network monitoring"
              ],
              "ans": 1,
              "exp": "SET requires mutual authentication via digital certificates."
            },
            {
              "id": "ns-m-42",
              "unit": "Unit 5",
              "q": "What type of user is referred to as a 'Misfeasor'?",
              "opts": [
                "An outsider hacker",
                "An insider who misuses privileges",
                "A legitimate user with no access",
                "A user who bypasses security"
              ],
              "ans": 1,
              "exp": "A misfeasor is a legitimate insider who misuses their authorized privileges."
            },
            {
              "id": "ns-m-43",
              "unit": "Unit 5",
              "q": "Which of the following is a disadvantage of Network-based IDS (NIDS)?",
              "opts": [
                "High cost",
                "Limited visibility",
                "Complex configuration",
                "False positives"
              ],
              "ans": 3,
              "exp": "False positives are a classic disadvantage of NIDS."
            },
            {
              "id": "ns-m-44",
              "unit": "Unit 5",
              "q": "What does the term 'anomaly detection' refer to in IDS?",
              "opts": [
                "Detecting known threats",
                "Identifying unusual patterns",
                "Monitoring network traffic",
                "Preventing unauthorized access"
              ],
              "ans": 1,
              "exp": "Anomaly detection identifies unusual deviations from normal baseline behavior."
            },
            {
              "id": "ns-m-45",
              "unit": "Unit 5",
              "q": "Which encryption technique is traditionally used in SET for confidentiality?",
              "opts": [
                "AES",
                "RSA",
                "DES",
                "3DES"
              ],
              "ans": 2,
              "exp": "SET traditionally uses DES for symmetric message confidentiality."
            },
            {
              "id": "ns-m-46",
              "unit": "Unit 5",
              "q": "What is the role of a Certificate Authority (CA) in the SET protocol?",
              "opts": [
                "To issue digital certificates",
                "To encrypt payment information",
                "To monitor transactions",
                "To manage user accounts"
              ],
              "ans": 0,
              "exp": "The CA issues digital certificates to cardholders, merchants, and payment gateways."
            }
          ]
        }
      ]
    }
  ]
};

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
              "fullHtml": "<p>An <strong>Active Attack</strong> is a network security attack in which an unauthorized party attempts to <strong>alter system resources, modify data in transit, or disrupt normal system operations</strong>. Active attacks directly threaten <strong>Integrity</strong> and <strong>Availability</strong>.</p>\n        <h3>Types of Active Attacks</h3>\n        <ul>\n          <li><strong>1. Masquerade (Impersonation):</strong> One entity pretends to be a different authorized entity. For example, an attacker captures a valid authentication sequence and replays or uses it to gain unauthorized privileges on a system.</li>\n          <li><strong>2. Replay Attack:</strong> Involves the passive capture of a legitimate data unit (such as a login token or payment request) and its subsequent retransmission to produce an unauthorized effect.</li>\n          <li><strong>3. Modification of Messages:</strong> Some portion of a legitimate message is altered, delayed, or reordered while in transit to produce an unauthorized outcome (e.g., changing \"Allow John to read\" to \"Allow Eve to read\").</li>\n          <li><strong>4. Denial of Service (DoS):</strong> Prevents or inhibits the normal use or management of communication facilities. It may target a specific user or overload an entire server/network with massive traffic (DDoS) so legitimate users cannot access it.</li>\n        </ul>\n        <p><strong>Defense Approach:</strong> Unlike passive attacks, active attacks are difficult to prevent completely because of physical/network vulnerabilities. Therefore, the main goal is to <strong>detect them quickly and recover</strong> from any disruption.</p>",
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
              "fullHtml": "<p>A <strong>Passive Attack</strong> is an attack in which an intruder monitors, listens to, or eavesdrops on network transmissions <strong>without altering the data or affecting system resources</strong>. Passive attacks primarily threaten <strong>Confidentiality</strong>.</p>\n        <h3>Types of Passive Attacks</h3>\n        <ul>\n          <li><strong>1. Release of Message Contents:</strong> A telephone conversation, email message, or transferred file may contain sensitive or confidential information. A passive attacker intercepts the transmission and reads the contents without the sender's or receiver's knowledge.</li>\n          <li><strong>2. Traffic Analysis:</strong> Even when messages are encrypted so the attacker cannot read the contents, the attacker can still observe the <strong>pattern, frequency, length, and source/destination</strong> of transmitted packets. From this metadata, they can guess the nature of the communication or identify key decision-makers.</li>\n        </ul>\n        <p><strong>Defense Approach:</strong> Passive attacks are very difficult to detect because they leave no trace on the data. Hence, the primary defense is <strong>prevention using strong encryption</strong> (and traffic padding to defeat traffic analysis).</p>",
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
              "fullHtml": "<p><strong>Biometrics</strong> refers to automated methods of recognizing and authenticating an individual based on unique <strong>physiological</strong> or <strong>behavioral</strong> characteristics. Because biometric traits are tied directly to a person, they cannot be forgotten or easily shared like passwords.</p>\n        <ul>\n          <li><strong>Physiological Biometrics:</strong> Fingerprint, Face recognition, Iris scan, Retina scan, Hand geometry, DNA.</li>\n          <li><strong>Behavioral Biometrics:</strong> Voice recognition, Signature dynamics, Keystroke rhythm, Gait.</li>\n        </ul>\n        <h3>Short Note on Fingerprints</h3>\n        <ul>\n          <li><strong>How It Works:</strong> Every human has a unique, permanent pattern of friction <strong>ridges and valleys</strong> on their fingertips. Fingerprint scanners (optical, capacitive, or ultrasonic) capture an image of the fingertip and extract key features called <strong>minutiae points</strong> (ridge endings and bifurcations) along with overall patterns (loops, whorls, and arches).</li>\n          <li><strong>Matching:</strong> The extracted minutiae are converted into a compact mathematical template and compared against stored templates in a database.</li>\n          <li><strong>Advantages:</strong> High accuracy, fast verification, low cost, and impossible to forget.</li>\n          <li><strong>Limitations:</strong> Can be affected by cuts, dirt, moisture, or worn-out ridges in manual laborers.</li>\n        </ul>",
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
              "fullHtml": "<p><strong>Phishing</strong> is a form of social engineering attack in which attackers send fraudulent communications—such as emails, SMS, or chat messages—that appear to come from a legitimate, trusted source (e.g., a bank, university, or popular website) to steal sensitive information.</p>\n        <ul>\n          <li><strong>How It Works:</strong> The victim receives an urgent message (e.g., \"Your account will be suspended—verify now\") containing a link to a fake look-alike website. When the victim enters their username, password, OTP, or credit card details, the attacker captures them.</li>\n          <li><strong>Common Variants:</strong>\n            <ul>\n              <li><em>Email Phishing:</em> Mass-sent deceptive emails targeting thousands of users.</li>\n              <li><em>Spear Phishing:</em> Customized attacks targeting a specific individual or organization.</li>\n              <li><em>Whaling:</em> High-profile spear phishing aimed at CEOs, executives, or administrators.</li>\n              <li><em>Smishing &amp; Vishing:</em> Phishing conducted over SMS text messages or voice phone calls.</li>\n            </ul>\n          </li>\n          <li><strong>Prevention:</strong> Verify sender email addresses and domain URLs carefully, look for HTTPS, enable Multi-Factor Authentication (MFA), use anti-phishing email filters, and never share OTPs or passwords via links.</li>\n        </ul>",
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
              "fullHtml": "<p><strong>SQL Injection (SQLi)</strong> is a critical web application vulnerability and code-injection technique in which an attacker inserts malicious SQL statements into user-controlled input fields (such as login forms, search bars, or URL parameters) to manipulate the backend database.</p>\n        <ul>\n          <li><strong>How It Works:</strong> If an application builds SQL queries by directly concatenating user input without validation, an attacker can enter SQL syntax like <code>' OR '1'='1</code>. This alters the logic of the query so it always evaluates to true, allowing login bypass or unauthorized data retrieval.</li>\n          <li><strong>Impacts:</strong>\n            <ul>\n              <li>Bypassing authentication without a valid password.</li>\n              <li>Reading, modifying, or deleting entire database tables (e.g., <code>DROP TABLE</code>).</li>\n              <li>Stealing sensitive user records, credentials, and financial data.</li>\n            </ul>\n          </li>\n          <li><strong>Prevention Techniques:</strong>\n            <ul>\n              <li>Use <strong>Parameterized Queries / Prepared Statements</strong> so input is treated strictly as data, never executable SQL.</li>\n              <li>Apply strict server-side input validation and escaping.</li>\n              <li>Follow the <strong>Principle of Least Privilege</strong> for database accounts.</li>\n            </ul>\n          </li>\n        </ul>",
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
              "fullHtml": "<p><strong>Conventional (Symmetric) Encryption</strong>—also called single-key or secret-key encryption—uses the <strong>exact same secret key</strong> for both encrypting plaintext and decrypting ciphertext. It was the only type of encryption prior to public-key cryptography.</p>\n        <h3>Five Ingredients of the Symmetric Cipher Model</h3>\n        <ol>\n          <li><strong>Plaintext (X):</strong> The original readable message or data fed into the algorithm as input.</li>\n          <li><strong>Encryption Algorithm (E):</strong> Performs various substitutions and transformations on the plaintext.</li>\n          <li><strong>Secret Key (K):</strong> A secret value independent of the plaintext and algorithm; the exact transformations depend on this key.</li>\n          <li><strong>Ciphertext (Y):</strong> The scrambled, unreadable message produced as output: <code>Y = E(K, X)</code>.</li>\n          <li><strong>Decryption Algorithm (D):</strong> Runs the encryption algorithm in reverse using the same secret key to recover the original plaintext: <code>X = D(K, Y)</code>.</li>\n        </ol>\n        <p><strong>Requirements for Secure Use:</strong> A strong encryption algorithm (so knowing ciphertext alone cannot break it) and a <strong>secure channel</strong> to distribute the shared secret key between sender and receiver.</p>",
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
              "fullHtml": "<p><strong>Public-Key (Asymmetric) Cryptography</strong> uses a pair of mathematically related keys for each user: a <strong>Public Key (PU)</strong> that is shared openly with everyone, and a <strong>Private Key (PR)</strong> that is kept strictly secret by the owner.</p>\n        <h3>Six Ingredients of Public-Key Cryptosystem</h3>\n        <ul>\n          <li><strong>Plaintext, Encryption Algorithm, Public Key, Private Key, Ciphertext, Decryption Algorithm.</strong></li>\n        </ul>\n        <h3>Two Modes of Operation</h3>\n        <ul>\n          <li><strong>1. Confidentiality (Secrecy):</strong> Sender encrypts the message using the <strong>Receiver's Public Key (PU<sub>B</sub>)</strong>. Only the receiver can decrypt it using their own <strong>Private Key (PR<sub>B</sub>)</strong>.</li>\n          <li><strong>2. Authentication (Digital Signature):</strong> Sender encrypts/signs the message using their own <strong>Private Key (PR<sub>A</sub>)</strong>. Anyone can decrypt/verify it using the <strong>Sender's Public Key (PU<sub>A</sub>)</strong>, proving who sent it.</li>\n        </ul>\n        <p><strong>Common Algorithms:</strong> RSA, Diffie-Hellman Key Exchange, ElGamal, and Elliptic Curve Cryptography (ECC).</p>",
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
              "fullHtml": "<p>The <strong>Caesar Cipher</strong> (proposed by Julius Caesar) is the simplest and earliest known monoalphabetic substitution cipher. Each letter in the plaintext is replaced by a letter shifted a fixed number of positions <code>k</code> (key) down the alphabet.</p>\n        <h3>Algorithm &amp; Formulas</h3>\n        <ul>\n          <li>Assign numerical values to letters: <code>A = 0, B = 1, C = 2, ..., Z = 25</code>.</li>\n          <li><strong>Encryption:</strong> <code>C = E(k, P) = (P + k) mod 26</code></li>\n          <li><strong>Decryption:</strong> <code>P = D(k, C) = (C − k) mod 26</code></li>\n        </ul>\n        <h3>Solved Example (Key k = 3)</h3>\n        <ul>\n          <li><strong>Plaintext:</strong> <code>HELLO</code> &rarr; H(7), E(4), L(11), L(11), O(14)</li>\n          <li>H: (7 + 3) mod 26 = 10 &rarr; <strong>K</strong></li>\n          <li>E: (4 + 3) mod 26 = 7 &rarr; <strong>H</strong></li>\n          <li>L: (11 + 3) mod 26 = 14 &rarr; <strong>O</strong></li>\n          <li>L: (11 + 3) mod 26 = 14 &rarr; <strong>O</strong></li>\n          <li>O: (14 + 3) mod 26 = 17 &rarr; <strong>R</strong></li>\n          <li><strong>Ciphertext:</strong> <code>KHOOR</code></li>\n        </ul>\n        <p><strong>Weakness:</strong> Only 25 possible keys exist, making it trivial to break using a brute-force attack.</p>",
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
              "fullHtml": "<p>The <strong>Playfair Cipher</strong> is a polygraphic substitution cipher that encrypts <strong>pairs of letters (digraphs)</strong> instead of single letters, making frequency analysis much harder than simple substitution ciphers.</p>\n        <h3>Algorithm Steps</h3>\n        <ol>\n          <li><strong>Construct a 5×5 Key Matrix:</strong> Write the keyword letters row-by-row (ignoring duplicates), then fill the remaining cells with unused letters of A–Z (treating <code>I</code> and <code>J</code> as a single cell).</li>\n          <li><strong>Prepare Plaintext:</strong> Group letters into pairs. If a pair has two identical letters (e.g., <code>LL</code>), insert a filler <code>X</code> between them (<code>LX L</code>). If total length is odd, append <code>X</code> at the end.</li>\n          <li><strong>Apply Encryption Rules for Each Pair:</strong>\n            <ul>\n              <li><em>Same Row:</em> Replace each letter with the letter immediately to its <strong>right</strong> (wrapping around to the leftmost column).</li>\n              <li><em>Same Column:</em> Replace each letter with the letter immediately <strong>below</strong> it (wrapping around to the top row).</li>\n              <li><em>Different Row &amp; Column (Rectangle):</em> Replace each letter with the letter in its <strong>own row</strong> and the <strong>other letter's column</strong>.</li>\n            </ul>\n          </li>\n        </ol>\n        <p><strong>Example (Keyword: MONARCHY, Plaintext: INSTRUMENTS):</strong> Pairs become <code>IN ST RU ME NT SX</code> &rarr; Ciphertext: <code>GATLMZCLRQXA</code>.</p>",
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
              "fullHtml": "<p>The <strong>Hill Cipher</strong> (invented by Lester S. Hill in 1929) is a polygraphic substitution cipher based on <strong>linear algebra and matrix multiplication modulo 26</strong>. It encrypts a block of <code>n</code> plaintext letters together using an <code>n×n</code> key matrix <code>K</code>.</p>\n        <h3>Mathematical Formulas</h3>\n        <ul>\n          <li><strong>Encryption:</strong> <code>C = (K · P) mod 26</code>, where <code>P</code> is a column vector of <code>n</code> plaintext letter numbers (A=0..Z=25).</li>\n          <li><strong>Decryption:</strong> <code>P = (K<sup>−1</sup> · C) mod 26</code>, where <code>K<sup>−1</sup></code> is the modular inverse of matrix <code>K</code> modulo 26.</li>\n          <li><strong>Requirement:</strong> The determinant of <code>K</code> must be non-zero and coprime to 26 (<code>gcd(det(K), 26) = 1</code>) so <code>K<sup>−1</sup></code> exists.</li>\n        </ul>\n        <p><strong>Strength &amp; Weakness:</strong> Completely hides single-letter frequency statistics, but is vulnerable to a <strong>known-plaintext attack</strong>.</p>",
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
              "fullHtml": "<p><strong>SHA-1 (Secure Hash Algorithm 1)</strong> is a cryptographic hash function designed by the NSA that takes an input message of any length less than <code>2<sup>64</sup></code> bits and produces a fixed <strong>160-bit (20-byte) message digest</strong>.</p>\n        <h3>Step-by-Step Working</h3>\n        <ol>\n          <li><strong>Step 1 — Padding:</strong> Append a single <code>1</code> bit followed by as many <code>0</code> bits as needed so the message length becomes congruent to <code>448 mod 512</code> (64 bits short of a multiple of 512).</li>\n          <li><strong>Step 2 — Append Length:</strong> Append a 64-bit unsigned integer representing the original message length. Total length is now an exact multiple of 512 bits.</li>\n          <li><strong>Step 3 — Divide into 512-bit Blocks:</strong> Split the padded message into <code>N</code> blocks of 512 bits each (each divided into sixteen 32-bit words).</li>\n          <li><strong>Step 4 — Initialize MD Buffer:</strong> Initialize five 32-bit chaining variables (<code>A, B, C, D, E</code>) with fixed hexadecimal constants.</li>\n          <li><strong>Step 5 — Process Blocks (Compression Function):</strong> Copy <code>A–E</code> into <code>a–e</code>. Each 512-bit block goes through <strong>4 rounds of 20 steps (80 steps total)</strong> using non-linear logical functions, circular left shifts, round constants, and modular addition (mod 2<sup>32</sup>), then adds back to <code>A–E</code>.</li>\n          <li><strong>Output:</strong> After all blocks are processed, <code>A, B, C, D, E</code> are concatenated to form the 160-bit hash.</li>\n        </ol>",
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
              "fullHtml": "<p>A <strong>Digital Signature</strong> is a mathematical, cryptographic mechanism used to validate the authenticity and integrity of a digital message, software, or document—functioning like a tamper-evident electronic seal.</p>\n        <h3>Key Security Properties Provided</h3>\n        <ul>\n          <li><strong>1. Authentication:</strong> Proves the message truly originated from the claimed sender.</li>\n          <li><strong>2. Data Integrity:</strong> Guarantees that the message was not altered or corrupted after signing (even a 1-bit change invalidates the signature).</li>\n          <li><strong>3. Non-Repudiation:</strong> The sender cannot later deny having signed and sent the message, because only they possess their Private Key.</li>\n        </ul>\n        <p><strong>Important Note:</strong> A digital signature by itself does <strong>not</strong> provide <em>confidentiality (privacy)</em>—anyone with the sender's Public Key can verify it. If privacy is needed, the signed message must also be encrypted.</p>",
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
              "fullHtml": "<p><strong>Asymmetric Encryption</strong> (also known as <strong>Public-Key Encryption</strong>) is a cryptographic technique that uses two separate, mathematically linked keys: a <strong>Public Key</strong> and a <strong>Private Key</strong>.</p>\n        <ul>\n          <li><strong>Public Key:</strong> Made openly available to anyone via directories or certificates; used to encrypt messages for the owner or verify the owner's signatures.</li>\n          <li><strong>Private Key:</strong> Kept strictly confidential by the owner; used to decrypt messages encrypted with their Public Key or to create digital signatures.</li>\n          <li><strong>Why It Is Important:</strong> Unlike symmetric encryption, asymmetric encryption solves the <strong>key distribution problem</strong>—two strangers can communicate securely over an insecure network without ever meeting to share a secret key.</li>\n          <li><strong>Key Algorithms:</strong> RSA, Diffie-Hellman, ElGamal, and Elliptic Curve Cryptography (ECC).</li>\n          <li><strong>Limitation:</strong> Computationally slower than symmetric encryption, so in practice (like SSL/TLS), it is often used to exchange a symmetric session key.</li>\n        </ul>",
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
              "fullHtml": "<p><strong>Symmetric</strong> and <strong>Asymmetric</strong> encryption are the two main branches of cryptography, differing in keys used, speed, and key management:</p>\n        <table>\n          <thead><tr><th>Parameter</th><th>Symmetric Encryption</th><th>Asymmetric Encryption</th></tr></thead>\n          <tbody>\n            <tr><td><strong>Keys Used</strong></td><td>Single shared secret key for both encryption and decryption.</td><td>Two mathematically linked keys: Public Key and Private Key.</td></tr>\n            <tr><td><strong>Speed &amp; Performance</strong></td><td>Very fast; ideal for encrypting large files and bulk data.</td><td>Much slower due to complex modular arithmetic.</td></tr>\n            <tr><td><strong>Key Distribution</strong></td><td>Difficult; requires a secure channel to share the secret key.</td><td>Easy; Public Key can be shared openly over any network.</td></tr>\n            <tr><td><strong>Key Length</strong></td><td>Shorter keys (e.g., 128-bit or 256-bit AES).</td><td>Longer keys (e.g., 2048-bit or 4096-bit RSA).</td></tr>\n            <tr><td><strong>Security Services</strong></td><td>Provides Confidentiality only.</td><td>Provides Confidentiality, Authentication, and Non-repudiation.</td></tr>\n            <tr><td><strong>Examples</strong></td><td>DES, 3DES, AES, Blowfish, RC4.</td><td>RSA, Diffie-Hellman, ECC, ElGamal.</td></tr>\n          </tbody>\n        </table>",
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
              "fullHtml": "<p>The <strong>Vernam Cipher</strong>—commonly known as the <strong>One-Time Pad (OTP)</strong>—is a symmetric cipher invented by Gilbert Vernam in 1917. It is the only known cipher mathematically proven to provide <strong>perfect secrecy</strong> (unbreakable) when used properly.</p>\n        <h3>Rules for Perfect Secrecy</h3>\n        <ul>\n          <li>The key must be <strong>truly random</strong>.</li>\n          <li>The key length must be <strong>at least as long as the plaintext</strong>.</li>\n          <li>The key must <strong>never be reused</strong> (used only once and then destroyed).</li>\n        </ul>\n        <h3>Formula &amp; Example</h3>\n        <ul>\n          <li><strong>Alphabetic Formula:</strong> <code>C<sub>i</sub> = (P<sub>i</sub> + K<sub>i</sub>) mod 26</code> (Binary: <code>C<sub>i</sub> = P<sub>i</sub> &oplus; K<sub>i</sub></code>).</li>\n          <li><strong>Example:</strong> Plaintext = <code>HOW ARE YOU</code>, Random Key = <code>NCB TZQ RDX</code>.<br>\n          Taking the first word <code>HOW</code> (H=7, O=14, W=22) + Key <code>NCB</code> (N=13, C=2, B=1):<br>\n          (7+13) mod 26 = 20 (<strong>U</strong>), (14+2) mod 26 = 16 (<strong>Q</strong>), (22+1) mod 26 = 23 (<strong>X</strong>) &rarr; <strong><code>UQX</code></strong>.</li>\n        </ul>",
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
              "fullHtml": "<p>The <strong>Rail Fence Technique</strong> is a simple <strong>transposition cipher</strong> that encrypts a message by rearranging the order of plaintext characters without substituting them.</p>\n        <h3>Algorithm Steps</h3>\n        <ol>\n          <li>Choose a key <code>k</code> (the number of rails/rows).</li>\n          <li>Write the plaintext characters diagonally downward and upward in a zig-zag pattern across <code>k</code> rows.</li>\n          <li>Read off the characters row-by-row from top to bottom to form the ciphertext.</li>\n        </ol>\n        <h3>Solved Example</h3>\n        <ul>\n          <li><strong>Plaintext:</strong> <code>MEET ME AFTER THE PARTY</code> (or <code>MEETME</code>), <strong>Depth (Rails) = 2</strong></li>\n          <li><strong>Rail 1 (Row 1):</strong> <code>M . E . M .</code> &rarr; <code>MEM</code></li>\n          <li><strong>Rail 2 (Row 2):</strong> <code>. E . T . E</code> &rarr; <code>ETE</code></li>\n          <li><strong>Ciphertext:</strong> Combine Row 1 + Row 2 &rarr; <strong><code>MEMETE</code></strong>.</li>\n        </ul>\n        <p><strong>Decryption:</strong> Divide the ciphertext across the same <code>k</code> rails and read diagonally in zig-zag order.</p>",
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
              "fullHtml": "<p><strong>Steganography</strong> (from Greek words meaning <em>\"covered writing\"</em>) is the practice of hiding a secret message, file, or image inside another ordinary, non-secret cover medium so that third parties do not even realize secret communication is taking place.</p>\n        <ul>\n          <li><strong>Cover Media:</strong> Images (JPEG/PNG/BMP), Audio files (WAV/MP3), Video files, or plain Text.</li>\n          <li><strong>Common Technique — LSB (Least Significant Bit) Substitution:</strong> In a 24-bit image, each pixel has Red, Green, and Blue bytes. Changing the last (least significant) bit of each byte hides secret message bits while causing a color shift too tiny for the human eye to detect.</li>\n          <li><strong>Steganography vs. Cryptography:</strong>\n            <ul>\n              <li><em>Cryptography</em> scrambles the content of a message so it cannot be read, but everyone can see an encrypted message is being sent.</li>\n              <li><em>Steganography</em> hides the very existence of the message. Combining both (encrypting first, then hiding) provides layered security.</li>\n            </ul>\n          </li>\n        </ul>",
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
              "fullHtml": "<p>A <strong>Cryptographic Hash Function</strong> <code>H</code> is a mathematical algorithm that takes an input message <code>M</code> of arbitrary (variable) length and compresses it into a fixed-size output string <code>h = H(M)</code> known as a <strong>hash value</strong> or <strong>message digest</strong>.</p>\n        <h3>Essential Security Properties</h3>\n        <ul>\n          <li><strong>1. Pre-image Resistance (One-Way Property):</strong> Given a hash value <code>h</code>, it is computationally infeasible to find the original message <code>M</code>.</li>\n          <li><strong>2. Second Pre-image Resistance (Weak Collision Resistance):</strong> Given a message <code>M<sub>1</sub></code>, it is infeasible to find a different message <code>M<sub>2</sub></code> such that <code>H(M<sub>1</sub>) = H(M<sub>2</sub>)</code>.</li>\n          <li><strong>3. Collision Resistance (Strong Collision Resistance):</strong> It is infeasible to find any two distinct messages <code>M<sub>1</sub></code> and <code>M<sub>2</sub></code> that produce the same hash.</li>\n          <li><strong>4. Avalanche Effect:</strong> Changing even a single bit in the input completely changes ~50% of the output hash bits.</li>\n        </ul>\n        <p><strong>Common Hash Algorithms:</strong> MD5 (128-bit), SHA-1 (160-bit), SHA-256 (256-bit).</p>",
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
              "fullHtml": "<p>Generating and verifying a <strong>Digital Signature</strong> combines a <strong>Cryptographic Hash Function</strong> with <strong>Asymmetric (Public-Key) Encryption</strong>:</p>\n        <h3>1. Signing Process (Sender Side)</h3>\n        <ol>\n          <li>Take the original message <code>M</code> and pass it through a hash function (e.g., SHA-256) to generate a fixed-size message digest <code>h = H(M)</code>.</li>\n          <li>Encrypt the message digest <code>h</code> using the <strong>Sender's Private Key (PR<sub>A</sub>)</strong>. This encrypted digest is the <strong>Digital Signature</strong>.</li>\n          <li>Transmit both the original message <code>M</code> and the Digital Signature to the receiver.</li>\n        </ol>\n        <h3>2. Verification Process (Receiver Side)</h3>\n        <ol>\n          <li>Compute a fresh hash <code>h<sub>1</sub> = H(M)</code> from the received message using the same hash algorithm.</li>\n          <li>Decrypt the received Digital Signature using the <strong>Sender's Public Key (PU<sub>A</sub>)</strong> to obtain the original hash <code>h<sub>2</sub></code>.</li>\n          <li>Compare <code>h<sub>1</sub></code> and <code>h<sub>2</sub></code>: if <code>h<sub>1</sub> == h<sub>2</sub></code>, the message is verified as authentic and unaltered; otherwise, it was tampered with or forged.</li>\n        </ol>",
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
              "fullHtml": "<p><strong>Public Key Infrastructure (PKI)</strong> is a comprehensive framework of hardware, software, policies, roles, and procedures required to <strong>create, manage, distribute, use, store, and revoke digital certificates</strong> and manage public-key encryption.</p>\n        <h3>Core Components of PKI</h3>\n        <ul>\n          <li><strong>1. Certificate Authority (CA):</strong> The trusted third party that issues, digitally signs, and manages X.509 digital certificates, binding a user's identity to their public key.</li>\n          <li><strong>2. Registration Authority (RA):</strong> Verifies the identity of users requesting a certificate before forwarding the approved request to the CA.</li>\n          <li><strong>3. Certificate Repository (Database):</strong> Public directory that stores issued certificates for easy lookup.</li>\n          <li><strong>4. Certificate Revocation List (CRL) / OCSP:</strong> Lists certificates that have been revoked before expiration due to key compromise or role changes.</li>\n          <li><strong>5. End Entities (Subscribers &amp; Relying Parties):</strong> Users/servers who hold certificates and clients who verify them.</li>\n        </ul>",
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
              "fullHtml": "<p>The <strong>Registration Authority (RA)</strong> serves as the verification and administrative front-end between certificate applicants and the Certificate Authority (CA) in a PKI system.</p>\n        <h3>Key Roles &amp; Responsibilities of RA</h3>\n        <ul>\n          <li><strong>1. Receiving Requests:</strong> Accepts Certificate Signing Requests (CSRs) from users, websites, or organizations.</li>\n          <li><strong>2. Identity Verification (Authentication):</strong> Thoroughly verifies the applicant's identity (e.g., government ID, business registration, email/domain ownership) according to the CA's Certification Practice Statement.</li>\n          <li><strong>3. Validating Public Key &amp; CSR:</strong> Checks that the submitted public key and applicant details are valid and formatted properly.</li>\n          <li><strong>4. Forwarding to CA:</strong> Once verified, the RA approves and forwards the request to the CA for actual certificate generation and signing.</li>\n          <li><strong>5. Revocation Requests:</strong> Accepts and verifies requests to revoke compromised certificates.</li>\n        </ul>\n        <p><strong>Important Distinction:</strong> An RA <strong>never signs or issues</strong> digital certificates itself—that authority belongs solely to the CA.</p>",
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
              "fullHtml": "<p>The <strong>Certificate Authority (CA)</strong> is the most trusted root entity in a Public Key Infrastructure (PKI), responsible for issuing, signing, maintaining, and revoking digital certificates.</p>\n        <h3>Key Roles &amp; Responsibilities of CA</h3>\n        <ul>\n          <li><strong>1. Issuing &amp; Signing Certificates:</strong> After the RA verifies an applicant's identity, the CA binds the applicant's identity to their Public Key inside an <strong>X.509 Digital Certificate</strong> and digitally signs it using the <strong>CA's own Private Key</strong>.</li>\n          <li><strong>2. Publishing Certificates:</strong> Stores and distributes issued certificates in a public repository so anyone can verify them.</li>\n          <li><strong>3. Managing Certificate Lifecycle:</strong> Tracks expiration dates and handles certificate renewal.</li>\n          <li><strong>4. Certificate Revocation (CRL / OCSP):</strong> If a user's private key is stolen or compromised, the CA invalidates the certificate and publishes its serial number in the <strong>Certificate Revocation List (CRL)</strong>.</li>\n        </ul>",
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
              "fullHtml": "<p>In PKI, <strong>Trust Models</strong> define the architecture used to establish trust between users and Certificate Authorities (CAs) when verifying digital certificates.</p>\n        <h3>Different PKI Trust Models</h3>\n        <ul>\n          <li><strong>1. Hierarchical (Tree) Trust Model</strong></li>\n          <li><strong>2. Bridge / Peer-to-Peer (Mesh) Trust Model</strong></li>\n          <li><strong>3. Hybrid Trust Model</strong></li>\n          <li><strong>4. Web of Trust (Third-party / PGP Model)</strong></li>\n        </ul>\n        <h3>Hierarchical (Tree) Trust Model Explained</h3>\n        <ul>\n          <li>Structured as an inverted tree with a single <strong>Root CA</strong> at the top.</li>\n          <li>The Root CA issues certificates to <strong>Intermediate / Subordinate CAs</strong> below it, which in turn issue certificates to end users or lower-level CAs.</li>\n          <li>All users implicitly trust the Root CA, creating a clear, unambiguous certification path from any end-user certificate back up to the Root CA.</li>\n          <li><strong>Advantage:</strong> Easy to manage and scale for large enterprises and public internet browsers.</li>\n        </ul>",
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
              "fullHtml": "<p><strong>Kerberos</strong> is a centralized, ticket-based network authentication protocol designed to provide strong <strong>mutual authentication</strong> for client/server applications over insecure networks using symmetric-key cryptography.</p>\n        <h3>Main Components</h3>\n        <ul>\n          <li><strong>KDC (Key Distribution Center):</strong> Trusted central server consisting of two logical parts:\n            <ul>\n              <li><strong>Authentication Server (AS):</strong> Verifies the user's identity at login and issues a <strong>Ticket-Granting Ticket (TGT)</strong>.</li>\n              <li><strong>Ticket-Granting Server (TGS):</strong> Validates the TGT and issues a <strong>Service Ticket</strong> for a specific application server.</li>\n            </ul>\n          </li>\n        </ul>\n        <h3>Step-by-Step Working</h3>\n        <ol>\n          <li><strong>Client &rarr; AS:</strong> User logs in and requests a TGT. AS verifies credentials and sends back a TGT encrypted with TGS's key + a session key.</li>\n          <li><strong>Client &rarr; TGS:</strong> Client sends the TGT and an authenticator (timestamp) to TGS requesting access to a Service Server.</li>\n          <li><strong>TGS &rarr; Client:</strong> TGS verifies the TGT and returns a <strong>Service Ticket</strong>.</li>\n          <li><strong>Client &rarr; Application Server:</strong> Client presents the Service Ticket to the server, achieving mutual authentication and Single Sign-On (SSO).</li>\n        </ol>\n        <p><strong>Note:</strong> Kerberos relies on synchronized clocks across all machines using <strong>NTP (Network Time Protocol)</strong> to prevent replay attacks.</p>",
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
              "fullHtml": "<p><strong>IPSec (Internet Protocol Security)</strong> is a suite of protocols developed by the IETF to secure IP communications at the <strong>Network Layer (Layer 3)</strong> of the OSI model, widely used to build Virtual Private Networks (VPNs).</p>\n        <h3>IPSec Protocols</h3>\n        <ul>\n          <li><strong>1. AH (Authentication Header):</strong> Provides connectionless data integrity, data origin authentication, and anti-replay protection, but does <strong>not</strong> provide encryption (confidentiality).</li>\n          <li><strong>2. ESP (Encapsulating Security Payload):</strong> Provides <strong>Confidentiality (encryption)</strong>, data integrity, origin authentication, and anti-replay protection.</li>\n        </ul>\n        <h3>IPSec Modes of Operation</h3>\n        <ul>\n          <li><strong>Transport Mode:</strong> Encrypts/authenticates only the upper-layer payload (TCP/UDP), leaving the original IP header intact. Used for end-to-end host-to-host communication.</li>\n          <li><strong>Tunnel Mode:</strong> Encrypts and encapsulates the <strong>entire original IP packet</strong> inside a new IP packet with a new outer IP header. Used for gateway-to-gateway VPNs.</li>\n        </ul>\n        <p><strong>Key Management:</strong> Uses <strong>Security Associations (SA)</strong> stored in the SAD/SPD databases and negotiated dynamically via <strong>IKE (Internet Key Exchange)</strong>.</p>",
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
              "fullHtml": "<p><strong>Security Topology</strong> refers to how a network is physically and logically structured into protected zones using firewalls, perimeter networks, and segmentation to isolate sensitive internal resources from untrusted external networks.</p>\n        <h3>Key Security Topology Elements</h3>\n        <ul>\n          <li><strong>1. Firewalls:</strong> Hardware or software barriers placed between networks to control incoming and outgoing traffic based on security rules.\n            <ul>\n              <li><em>Types:</em> Packet Filtering Firewall, Stateful Multilayer Inspection Firewall, Application-Level Gateway (Proxy), and Circuit-Level Gateway.</li>\n            </ul>\n          </li>\n          <li><strong>2. DMZ (Demilitarized Zone):</strong> A semi-trusted perimeter subnetwork positioned between the public Internet and the private internal LAN. Public-facing servers (Web, Mail, DNS) are placed in the DMZ so that even if a public server is compromised, attackers cannot directly reach the internal corporate LAN.</li>\n          <li><strong>3. VLAN (Virtual LAN):</strong> Logically segments a single physical network into multiple isolated broadcast domains, containing breaches and restricting unauthorized lateral movement.</li>\n        </ul>",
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
              "fullHtml": "<p>An <strong>Intrusion Detection System (IDS)</strong> is a hardware or software security system that continuously monitors network traffic or host system activity for malicious behavior, unauthorized access, or policy violations and generates alerts.</p>\n        <h3>Types of IDS</h3>\n        <ul>\n          <li><strong>1. By Placement:</strong>\n            <ul>\n              <li><strong>NIDS (Network-Based IDS):</strong> Placed at strategic points on the network to inspect all subnet traffic. <em>Advantage:</em> Protects an entire network segment with minimal host overhead.</li>\n              <li><strong>HIDS (Host-Based IDS):</strong> Installed directly on individual hosts to monitor OS logs, file integrity, and local processes. <em>Advantage:</em> Detects insider misuse and inspects traffic after decryption.</li>\n            </ul>\n          </li>\n          <li><strong>2. By Detection Method:</strong>\n            <ul>\n              <li><strong>Signature-Based IDS:</strong> Compares activity against a database of predefined signatures of known attacks. <em>Advantage:</em> Very accurate with low false positives for known threats.</li>\n              <li><strong>Anomaly-Based IDS:</strong> Establishes a baseline of normal behavior and flags unusual deviations. <em>Advantage:</em> Can detect previously unknown (zero-day) attacks.</li>\n            </ul>\n          </li>\n        </ul>",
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
              "fullHtml": "<p><strong>SET (Secure Electronic Transaction)</strong> is an open, application-layer security protocol developed by Visa and MasterCard to ensure safe, authenticated credit card transactions over the Internet.</p>\n        <h3>Key Participants</h3>\n        <ul>\n          <li>Cardholder (Customer), Merchant, Issuer Bank, Acquirer Bank, Payment Gateway, and Certificate Authority (CA).</li>\n        </ul>\n        <h3>Core Features &amp; Working</h3>\n        <ul>\n          <li><strong>1. Dual Signature:</strong> The most important feature of SET. The customer creates two parts—<strong>Order Information (OI)</strong> and <strong>Payment Information (PI)</strong>—hashes both, and signs their combined hash. This guarantees the Merchant sees only the order (not card details) and the Bank sees only the payment (not what was bought).</li>\n          <li><strong>2. Mutual Authentication:</strong> All parties authenticate each other using X.509 digital certificates issued by a CA.</li>\n          <li><strong>3. Confidentiality &amp; Integrity:</strong> Uses symmetric encryption (traditionally DES) for message confidentiality and asymmetric RSA for digital signatures and key exchange.</li>\n        </ul>",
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
              "fullHtml": "<p><strong>SSL (Secure Sockets Layer)</strong> (precursor to modern TLS) is a security protocol that sits between the <strong>Transport Layer (TCP)</strong> and the <strong>Application Layer (HTTP, FTP, SMTP)</strong> to provide encrypted, authenticated web communication (HTTPS).</p>\n        <h3>SSL Protocol Architecture</h3>\n        <ul>\n          <li><strong>1. SSL Handshake Protocol:</strong> Runs at the start of a connection to:\n            <ul>\n              <li>Negotiate SSL version and cipher suite.</li>\n              <li>Authenticate the server (and optionally client) using X.509 digital certificates.</li>\n              <li>Securely exchange or derive a shared symmetric <strong>session key</strong>.</li>\n            </ul>\n          </li>\n          <li><strong>2. SSL Record Protocol:</strong> Handles actual data transfer by taking application messages, fragmenting them into blocks, optionally compressing them, appending a <strong>MAC (Message Authentication Code)</strong> for integrity, and encrypting them with the session key.</li>\n          <li><strong>3. Change Cipher Spec &amp; Alert Protocols:</strong> Signal when newly negotiated encryption keys become active and report connection errors or closure warnings.</li>\n        </ul>",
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
              "fullHtml": "<h3>A. Steps to Obtain a Digital Certificate</h3>\n        <ol>\n          <li><strong>Generate Key Pair:</strong> The user generates a Public Key and Private Key pair locally on their device.</li>\n          <li><strong>Register &amp; Submit CSR:</strong> The user creates a Certificate Signing Request (CSR) containing their identity and Public Key and submits it to the Registration Authority (RA).</li>\n          <li><strong>Identity Verification:</strong> The RA verifies the applicant's identity documents/domain ownership and forwards the approved request to the CA.</li>\n          <li><strong>Certificate Issuance:</strong> The CA creates the X.509 certificate, signs it with the CA's Private Key, and delivers it to the user.</li>\n        </ol>\n        <h3>B. Steps to Verify a Digital Certificate</h3>\n        <ol>\n          <li><strong>Verify CA Signature:</strong> Decrypt the certificate's digital signature using the trusted CA's Public Key and confirm it matches the certificate's hash.</li>\n          <li><strong>Check Validity Period:</strong> Confirm the current date falls between the certificate's <code>Valid From</code> and <code>Valid To</code> dates.</li>\n          <li><strong>Check Revocation Status:</strong> Verify via <strong>CRL</strong> or <strong>OCSP</strong> that the certificate has not been revoked.</li>\n          <li><strong>Verify Subject Identity:</strong> Confirm the domain/subject name matches the server or person you are communicating with.</li>\n        </ol>",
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

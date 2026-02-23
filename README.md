🔐 CryptoHash Lab

CryptoHash Lab is a simple, interactive cybersecurity learning tool built to explore how cryptographic hash functions actually work.

Instead of just reading theory about hashing, this project lets you experiment with it directly in your browser. You can enter any text, generate a hash using different algorithms, and observe how the output behaves — all in real time.

The tool currently supports MD5, SHA-1, and SHA-256, while also helping you understand concepts like fixed-length output, binary conversion, and algorithm security differences.

🌍 Live Demo

🔗 https://cryptohashlab.netlify.app

🚀 What You Can Do
🔐 Generate Hashes

Create hash values using:

MD5 (128-bit)

SHA-1 (160-bit)

SHA-256 (256-bit)

The hashing process runs directly in the browser using the Web Crypto API.

📊 View Hash Statistics

After generating a hash, the tool automatically shows:

Bit length

Hexadecimal length

Byte size

Input character count

This helps you understand how different algorithms produce different output sizes.

💻 See Binary Representation

The tool converts each character of your input:

Into its ASCII value

Then into 8-bit binary

This makes it easier to understand how text is processed before hashing.

📘 Learn About the Algorithm

Once a hash is generated, you can expand the explanation section to see:

Basic details about the selected algorithm

Whether it is secure or deprecated

Where it is commonly used

This keeps the interface clean while still providing educational value.

📋 Copy the Hash

A copy button appears after the hash is generated so you can easily reuse the result.

🌙 Light / Dark Mode

You can switch between light and dark themes using the lamp toggle in the top-right corner.
The transition is smooth and the layout is fully responsive.

🎯 Why I Built This

Hashing is a fundamental concept in cybersecurity, but it’s often explained only in theory.

CryptoHash Lab was built to make those concepts practical and visual. It helps demonstrate:

How variable-length input becomes fixed-length output

Why hash functions are one-way

The difference between older and modern algorithms

How binary data plays a role in cryptographic processing

It bridges the gap between learning cryptography and actually interacting with it.

🛠 Tech Stack

HTML5

CSS3

JavaScript (Web Crypto API)

Netlify (Deployment)

Git & GitHub

📂 Project Structure
CryptoHashLab/
│
├── index.html
├── style.css
└── script.js
🔮 Possible Future Improvements

Add SHA-512 support

Add file hashing

Add hash comparison mode

Add password strength analysis

Add downloadable hash reports

📜 License

This project was created for educational and learning purposes.

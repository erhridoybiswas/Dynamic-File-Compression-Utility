# 📦 Dynamic File Compression Utility

A **lossless file compression tool** based on **Huffman Coding**, built to demonstrate core Data Structures & Algorithms concepts.  
Includes both a **Python command‑line interface** and an **interactive browser‑based front‑end** (pure HTML/CSS/JS).

## 🎯 Problem Statement
Large text files consume unnecessary storage and bandwidth. This project compresses any text file into a smaller binary format without losing any data, and recovers the original perfectly.

## 🧠 DSA Concepts Used
- **Min‑Heap / Priority Queue** – for efficient Huffman Tree construction.
- **Binary Tree** – the core data structure for encoding/decoding.
- **HashMap / Dictionary** – frequency counting and code mapping.
- **Recursion & Tree Traversal** – code generation and decoding.
- **Bit Manipulation** – packing binary codes into bytes.

## ✨ Features
- Compress any `.txt` file to a custom `.huff` format.
- Decompress `.huff` back to the original text.
- Command‑line tool written in Python.
- Browser‑based demo (no server required) – upload file or type text, see codes, stats, download compressed file.
- Compression ratio reporting.
- Extremely readable, well‑commented code – great for learning.

## 📁 Folder Structure
Dynamic-File-Compression-Utility/
├── input_files/ # Sample text files
├── compressed_files/ # Generated .huff files
├── decompressed_files/ # Recovered text files
├── src/ # Python modules
│ ├── huffman.py
│ ├── compressor.py
│ └── cli.py
├── web/ # Front‑end web application
│ ├── index.html
│ ├── style.css
│ └── app.js
├── outputs/ # Screenshots & reports
├── images/ # Diagrams
├── main.py # CLI entry point
├── requirements.txt
├── .gitignore
└── README.md


## 🚀 How to Run

### Python CLI
```bash
python main.py compress input_files/sample.txt
python main.py decompress compressed_files/sample.huff

Web App
Open web/index.html in your browser, or run a local server:


cd web && python -m http.server 8000

Sample Output
Compressed: input_files/sample.txt -> compressed_files/sample.huff
Original size: 44 bytes
Compressed size: 29 bytes
Compression ratio: 34.09%
Huffman codes:
  ' ': 00
  'e': 010
  'o': 0110
  ...
📸 Screenshots
(IMAGE FOLDER.)

🎓 Learning Outcomes
Implementing a classic greedy algorithm from scratch.

Understanding prefix codes and lossless compression.

Practical experience with priority queues and binary trees.

Building a full‑stack (Python + JS) project.

Writing clean, production‑ready documentation.
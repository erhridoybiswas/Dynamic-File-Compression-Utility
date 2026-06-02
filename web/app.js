// ---------- Huffman Engine (same logic as Python) ----------
class HuffmanNode {
    constructor(char, freq) {
        this.char = char;
        this.freq = freq;
        this.left = null;
        this.right = null;
    }
}

function buildFrequencyTable(text) {
    const freq = {};
    for (let ch of text) {
        freq[ch] = (freq[ch] || 0) + 1;
    }
    return freq;
}

function buildHuffmanTree(freqTable) {
    const heap = [];
    for (let [char, freq] of Object.entries(freqTable)) {
        heap.push(new HuffmanNode(char, freq));
    }
    heap.sort((a, b) => a.freq - b.freq); // simple min-heap simulation

    while (heap.length > 1) {
        const left = heap.shift();
        const right = heap.shift();
        const parent = new HuffmanNode(null, left.freq + right.freq);
        parent.left = left;
        parent.right = right;
        heap.push(parent);
        heap.sort((a, b) => a.freq - b.freq);
    }
    return heap[0] || null;
}

function generateCodes(node, prefix = '', codes = {}) {
    if (!node) return codes;
    if (node.char !== null) {
        codes[node.char] = prefix;
    } else {
        generateCodes(node.left, prefix + '0', codes);
        generateCodes(node.right, prefix + '1', codes);
    }
    return codes;
}

function encode(text, codes) {
    return text.split('').map(ch => codes[ch]).join('');
}

function decode(bitString, root) {
    let result = '';
    let node = root;
    for (let bit of bitString) {
        node = bit === '0' ? node.left : node.right;
        if (node.char !== null) {
            result += node.char;
            node = root;
        }
    }
    return result;
}

// ---------- UI Logic ----------
let currentCodes = null;
let currentRoot = null;
let currentFreq = null;
let compressedBits = null;

document.getElementById('compressBtn').addEventListener('click', () => {
    const text = document.getElementById('inputText').value;
    if (!text) {
        alert('Please enter some text.');
        return;
    }
    currentFreq = buildFrequencyTable(text);
    currentRoot = buildHuffmanTree(currentFreq);
    currentCodes = generateCodes(currentRoot);
    compressedBits = encode(text, currentCodes);

    // Stats
    const originalSize = new Blob([text]).size;
    const compressedBytes = Math.ceil(compressedBits.length / 8);
    const ratio = ((1 - compressedBytes / originalSize) * 100).toFixed(2);
    document.getElementById('stats').innerHTML = `
        <strong>Original:</strong> ${originalSize} bytes<br>
        <strong>Compressed:</strong> ${compressedBytes} bytes<br>
        <strong>Compression Ratio:</strong> ${ratio}%
    `;

    // Codes
    let codesHtml = '<strong>Huffman Codes:</strong><br>';
    for (let [ch, code] of Object.entries(currentCodes)) {
        codesHtml += `'${ch}': ${code}<br>`;
    }
    document.getElementById('codes').innerHTML = codesHtml;

    document.getElementById('decompressBtn').disabled = false;
});

document.getElementById('decompressBtn').addEventListener('click', () => {
    if (!compressedBits || !currentRoot) return;
    const decoded = decode(compressedBits, currentRoot);
    document.getElementById('outputText').value = decoded;
});

// File upload
document.getElementById('fileInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        document.getElementById('inputText').value = ev.target.result;
    };
    reader.readAsText(file);
});

// Download compressed file
document.getElementById('compressBtn').addEventListener('click', () => {
    // After encoding, create downloadable .huff file
    if (!compressedBits) return;
    const padding = 8 - (compressedBits.length % 8);
    const padded = compressedBits + '0'.repeat(padding === 8 ? 0 : padding);
    const byteArray = [];
    for (let i = 0; i < padded.length; i += 8) {
        byteArray.push(parseInt(padded.substr(i, 8), 2));
    }
    // Create header with frequencies
    const freqEntries = Object.entries(currentFreq);
    const header = new ArrayBuffer(4 + freqEntries.length * 5); // 1 char + 4 freq
    const headerView = new DataView(header);
    headerView.setUint32(0, freqEntries.length, false);
    let offset = 4;
    for (let [ch, freq] of freqEntries) {
        headerView.setUint8(offset, ch.charCodeAt(0));
        headerView.setUint32(offset+1, freq, false);
        offset += 5;
    }
    const fullBuffer = new Uint8Array(header.byteLength + 1 + byteArray.length);
    fullBuffer.set(new Uint8Array(header), 0);
    fullBuffer[header.byteLength] = padding;
    fullBuffer.set(byteArray, header.byteLength + 1);

    const blob = new Blob([fullBuffer], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.getElementById('downloadLink');
    a.href = url;
    a.download = 'compressed.huff';
    a.style.display = 'inline-block';
    a.textContent = '⬇ Download Compressed File (.huff)';
});
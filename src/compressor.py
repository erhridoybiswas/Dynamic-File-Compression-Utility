import struct
from collections import Counter
from src.huffman import build_frequency_table, build_huffman_tree, generate_codes

def compress(input_path, output_path):
    # Read text
    with open(input_path, 'r', encoding='utf-8') as f:
        text = f.read()
    if not text:
        print("Empty file, nothing to compress.")
        return

    freq_table = build_frequency_table(text)
    root = build_huffman_tree(freq_table)
    codes = generate_codes(root)

    # Header: number of unique chars, then each (char, freq) as 4-byte ints
    header = struct.pack('>I', len(freq_table))
    for char, freq in freq_table.items():
        # char as 1 byte (ASCII), freq as 4-byte unsigned int
        header += struct.pack('>cI', char.encode('ascii'), freq)

    # Encode text
    encoded_bits = ''.join(codes[ch] for ch in text)
    # Padding: fill last byte with zeros
    padding = 8 - len(encoded_bits) % 8
    if padding == 8:
        padding = 0
    encoded_bits += '0' * padding

    # Convert to bytes
    b = bytearray()
    for i in range(0, len(encoded_bits), 8):
        byte = encoded_bits[i:i+8]
        b.append(int(byte, 2))

    with open(output_path, 'wb') as out:
        out.write(header)
        out.write(struct.pack('>B', padding))  # store padding length
        out.write(b)

    original_size = len(text.encode('utf-8'))
    compressed_size = len(header) + 1 + len(b)
    return original_size, compressed_size, codes

def decompress(input_path, output_path):
    with open(input_path, 'rb') as f:
        # Read number of unique chars
        num_chars = struct.unpack('>I', f.read(4))[0]
        freq_table = {}
        for _ in range(num_chars):
            char_byte = f.read(1)
            char = char_byte.decode('ascii')
            freq = struct.unpack('>I', f.read(4))[0]
            freq_table[char] = freq

        padding = struct.unpack('>B', f.read(1))[0]
        byte_data = f.read()

    # Rebuild Huffman tree
    root = build_huffman_tree(freq_table)
    # Convert bytes to bit string
    bit_string = ''.join(f'{byte:08b}' for byte in byte_data)
    # Remove padding
    if padding > 0:
        bit_string = bit_string[:-padding]

    # Decode
    decoded_chars = []
    current = root
    for bit in bit_string:
        if bit == '0':
            current = current.left
        else:
            current = current.right
        if current.char is not None:
            decoded_chars.append(current.char)
            current = root  # reset

    original_text = ''.join(decoded_chars)
    with open(output_path, 'w', encoding='utf-8') as out:
        out.write(original_text)

    return original_text
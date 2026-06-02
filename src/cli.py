import sys
import os
from src.compressor import compress, decompress

def main():
    if len(sys.argv) < 3:
        print("Usage:")
        print("  python main.py compress <input_file>")
        print("  python main.py decompress <input_huff_file>")
        return

    command = sys.argv[1]
    input_file = sys.argv[2]

    if command == "compress":
        base = os.path.splitext(os.path.basename(input_file))[0]
        output_file = f"compressed_files/{base}.huff"
        os.makedirs("compressed_files", exist_ok=True)
        orig, comp, codes = compress(input_file, output_file)
        ratio = (1 - comp / orig) * 100 if orig > 0 else 0
        print(f"Compressed: {input_file} -> {output_file}")
        print(f"Original size: {orig} bytes")
        print(f"Compressed size: {comp} bytes")
        print(f"Compression ratio: {ratio:.2f}%")
        print("Huffman codes:")
        for ch, code in sorted(codes.items()):
            print(f"  '{ch}': {code}")

    elif command == "decompress":
        base = os.path.splitext(os.path.basename(input_file))[0]
        output_file = f"decompressed_files/{base}.txt"
        os.makedirs("decompressed_files", exist_ok=True)
        decompress(input_file, output_file)
        print(f"Decompressed: {input_file} -> {output_file}")

    else:
        print("Unknown command. Use 'compress' or 'decompress'.")

if __name__ == "__main__":
    main()
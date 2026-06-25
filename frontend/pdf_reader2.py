import sys
import os
try:
    import PyPDF2
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "PyPDF2"])
    import PyPDF2

try:
    with open('resume.pdf', 'rb') as f:
        reader = PyPDF2.PdfReader(f)
        text = ''.join(page.extract_text() for page in reader.pages)
        with open('pdf_output.txt', 'w', encoding='utf-8') as out_f:
            out_f.write(text)
        print("Success")
except Exception as e:
    print("Error:", e)

import sys
try:
    import PyPDF2
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "PyPDF2"])
    import PyPDF2

try:
    with open('prakash resume.pdf', 'rb') as f:
        reader = PyPDF2.PdfReader(f)
        text = ''.join(page.extract_text() for page in reader.pages)
        print("--- EXTRACTED RESUME TEXT ---")
        print(text)
        print("-----------------------------")
except Exception as e:
    print("Error:", e)

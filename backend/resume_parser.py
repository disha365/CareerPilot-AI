import fitz
import re

SKILL_ALIASES = {
    "Python": ["python"],
    "Java": ["java"],
    "C": ["c"],
    "C++": ["c++", "cpp"],
    "JavaScript": ["javascript", "js"],
    "React": ["react", "reactjs", "react.js", "react js"],
    "HTML": ["html"],
    "CSS": ["css"],
    "Tailwind": ["tailwind", "tailwindcss"],
    "FastAPI": ["fastapi"],
    "Flask": ["flask"],
    "Django": ["django"],
    "SQL": ["sql"],
    "SQLite": ["sqlite"],
    "MySQL": ["mysql"],
    "PostgreSQL": ["postgresql", "postgres", "postgre"],
    "MongoDB": ["mongodb", "mongo"],
    "Git": ["git"],
    "GitHub": ["github"],
    "Linux": ["linux"],
    "MATLAB": ["matlab"],
    "Arduino": ["arduino"],
    "STM32": ["stm32"],
    "UART": ["uart"],
    "SPI": ["spi"],
    "I2C": ["i2c"],
    "CAN": ["can"],
    "MQTT": ["mqtt"],
    "REST API": ["rest api", "restful api", "rest"],
    "Firebase": ["firebase"],
    "NumPy": ["numpy"],
    "Pandas": ["pandas"],
    "OpenCV": ["opencv"],
    "TensorFlow": ["tensorflow"],
    "PyTorch": ["pytorch"]
}


def extract_text_from_pdf(pdf_path):
    doc = fitz.open(pdf_path)

    text = ""

    for page in doc:
        text += page.get_text()

    doc.close()

    return text


def clean_text(text):
    text = text.lower()

    text = re.sub(r"[^a-z0-9+# ]", " ", text)

    text = re.sub(r"\s+", " ", text)

    return text.strip()


def extract_skills(text):

    cleaned_text = clean_text(text)

    found_skills = []

    for standard_skill, aliases in SKILL_ALIASES.items():

        for alias in aliases:

            pattern = r"\b" + re.escape(alias.lower()) + r"\b"

            if re.search(pattern, cleaned_text):
                found_skills.append(standard_skill)
                break

    return sorted(found_skills)
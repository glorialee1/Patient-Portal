# -*- coding: utf-8 -*-
import os
from weasyprint import HTML
from content import TC, EN, SC

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEMPLATE_PATH = os.path.join(BASE_DIR, "manual_template.html")
LOGO_PATH = "file://" + os.path.join(BASE_DIR, "..", "public", "static", "images", "union_logo.png")

OUTPUT_DIR = os.path.join(BASE_DIR, "..", "public", "files")
os.makedirs(OUTPUT_DIR, exist_ok=True)

with open(TEMPLATE_PATH, "r", encoding="utf-8") as f:
    template = f.read()


def render(data, out_filename):
    html = template
    data = dict(data)
    data["LOGO_PATH"] = LOGO_PATH
    for key, value in data.items():
        value = value.replace("\n", "<br/>")
        html = html.replace("{{" + key + "}}", value)
    out_path = os.path.join(OUTPUT_DIR, out_filename)
    HTML(string=html, base_url=BASE_DIR).write_pdf(out_path)
    print("Generated:", out_path)


render(TC, "patient-portal-iam-smart-user-manual-tc.pdf")
render(EN, "patient-portal-iam-smart-user-manual-en.pdf")
render(SC, "patient-portal-iam-smart-user-manual-sc.pdf")

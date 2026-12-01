import os

# Las pruebas comprueban los textos en español sea cual sea el idioma de Windows
# (los runners de GitHub están en inglés). Las de inglés cambian el idioma con mock.
os.environ["PHOTOBRIDGE_LANG"] = "es"

# 🌳 MathTree OCR

MathTree OCR es una aplicación móvil nativa para Android que combina Visión por Computadora (OCR) y análisis de estructuras de datos para escanear, parsear y resolver operaciones matemáticas al instante, visualizando su jerarquía en un Árbol Binario de Expresión interactivo.

Desarrollado como proyecto aplicativo para el quinto ciclo de Ingeniería de Software en SENATI.

## 🚀 Características Principales

* **Escáner Inteligente:** Utiliza Google ML Kit y CameraX para extraer texto matemático de la cámara en vivo o desde la galería del dispositivo (100% offline).
* **Parser Matemático:** Motor léxico/sintáctico construido en Kotlin puro que respeta la jerarquía de operaciones (PEMDAS) y el uso de paréntesis.
* **Lienzo Interactivo:** Dibuja el Árbol Binario dinámicamente en un Canvas de Android, permitiendo explorar los nodos.
* **Historial Local:** Almacenamiento persistente nativo (SharedPreferences + JSON) para guardar los cálculos realizados.

## ⚠️ Guía de Uso (Importante)

El analizador sintáctico (Parser) de esta aplicación está diseñado para la resolución algorítmica de **operaciones matemáticas singulares y directas**. 

Para un funcionamiento óptimo, siga estas reglas al escanear:
1.  **Una operación a la vez:** Escanee operaciones individuales como `2 * 2`, `4 + 6`, o `(10 / 2) + 5`.
2.  **No escanee páginas completas:** Si escanea una ficha con múltiples ejercicios o bloques de texto (ej. `6+4= \n 2+8= \n sitio_web.com`), la Inteligencia Artificial capturará todo el bloque. 
3.  **Limpieza manual:** Si el escáner detecta ruido visual o varias líneas, la aplicación abrirá un cuadro de diálogo previo. **Asegúrese de borrar las líneas sobrantes y el signo `=`** dejando únicamente la operación base antes de presionar "Resolver".

## 🛠️ Tecnologías Utilizadas

**Aplicación Móvil (Android):**
* Kotlin, Android SDK (API 36)
* CameraX (Jetpack)
* Google ML Kit (Text Recognition v2)
* Canvas UI & Corrutinas

**Landing Page:**
* React 19 & Vite
* Tailwind CSS v3
* Despliegue en GitHub Pages

## 📥 Instalación

Puedes descargar el archivo `.apk` directamente desde nuestra página de presentación oficial e instalarlo en cualquier dispositivo Android (Min SDK 24).

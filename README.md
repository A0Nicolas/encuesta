# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta con tres pantallas (registro, preguntas y administración) hecha con React y Vite, usando componentes, props y `children`. Todavía no tiene estado: los formularios se ven pero no guardan nada.

## Cómo ejecutarlo

Requisitos: Node 22 LTS.

```bash
npm install
npm run dev
```

Abre la dirección que muestra Vite (normalmente http://localhost:5173).

## Estructura

```
src/
├── App.jsx                     # compone las tres pantallas, cada una en un Panel
├── main.jsx
├── index.css
├── data/
│   └── questions.js            # las 3 preguntas de prueba
└── components/
    ├── Header.jsx
    ├── Footer.jsx
    ├── Panel.jsx               # <section> con su <h2> y children
    ├── RegisterForm.jsx        # nombre, correo y carrera
    ├── QuestionCard.jsx        # <fieldset> + <legend> + «Pregunta N de M»
    ├── ChoiceOption.jsx        # un radio con su texto
    ├── TextAnswer.jsx          # un <textarea> con nombre accesible
    └── AdminQuestionForm.jsx   # formulario para agregar preguntas
```

## Declaración de uso de IA

Usé Claude (Anthropic) como apoyo. Le pedí que revisara el código, lo ejecuté y comprobé en DevTools → Accessibility que cada campo y cada pregunta tienen su nombre accesible.

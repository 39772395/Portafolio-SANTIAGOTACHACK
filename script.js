// === script.js ===

// Inicializar animaciones de scroll
AOS.init({
    duration: 1000,
    once: true,
  });
  
  // Tema claro/oscuro
  const themeBtn = document.getElementById('themeBtn');
  themeBtn?.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeBtn.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
  });

  
  // Partículas de fondo
  particlesJS("particles-js", {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 800 } },
      color: { value: "#38bdf8" },
      shape: { type: "circle" },
      opacity: { value: 0.5 },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#38bdf8",
        opacity: 0.4,
        width: 1,
      },
      move: { enable: true, speed: 3 },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "repulse" },
      },
    },
    retina_detect: true,
  });



  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.toggle-proyectos').forEach(button => {
      button.addEventListener('click', () => {
        const empresaCard = button.closest('.empresa-card');
        const gallery = empresaCard.querySelector('.project-gallery');
        gallery.classList.toggle('hidden');
        button.textContent = gallery.classList.contains('hidden') ? 'Ver Proyectos' : 'Ocultar Proyectos';
      });
    });
  });



  
  const bancoPreguntas = [
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (1)",
      "respuestas": [
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (2)",
      "respuestas": [
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1958",
          "correcta": false
        },
        {
          "texto": "1981",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (3)",
      "respuestas": [
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el planeta más grande del sistema solar? (4)",
      "respuestas": [
        {
          "texto": "Júpiter",
          "correcta": true
        },
        {
          "texto": "Saturno",
          "correcta": false
        },
        {
          "texto": "Tierra",
          "correcta": false
        },
        {
          "texto": "Neptuno",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (5)",
      "respuestas": [
        {
          "texto": "París",
          "correcta": true
        },
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "Roma",
          "correcta": false
        },
        {
          "texto": "Madrid",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (6)",
      "respuestas": [
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Amazonas",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (7)",
      "respuestas": [
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1981",
          "correcta": false
        },
        {
          "texto": "1958",
          "correcta": false
        },
        {
          "texto": "1975",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (8)",
      "respuestas": [
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (9)",
      "respuestas": [
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (10)",
      "respuestas": [
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        },
        {
          "texto": "Riñón",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (11)",
      "respuestas": [
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (12)",
      "respuestas": [
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Atlántico",
          "correcta": false
        },
        {
          "texto": "Índico",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (13)",
      "respuestas": [
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Ozono",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (14)",
      "respuestas": [
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1981",
          "correcta": false
        },
        {
          "texto": "1958",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (15)",
      "respuestas": [
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (16)",
      "respuestas": [
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Hígado",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (17)",
      "respuestas": [
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (18)",
      "respuestas": [
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (19)",
      "respuestas": [
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el planeta más grande del sistema solar? (20)",
      "respuestas": [
        {
          "texto": "Neptuno",
          "correcta": false
        },
        {
          "texto": "Saturno",
          "correcta": false
        },
        {
          "texto": "Tierra",
          "correcta": false
        },
        {
          "texto": "Júpiter",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (21)",
      "respuestas": [
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Argentina",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (22)",
      "respuestas": [
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (23)",
      "respuestas": [
        {
          "texto": "París",
          "correcta": true
        },
        {
          "texto": "Roma",
          "correcta": false
        },
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "Madrid",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (24)",
      "respuestas": [
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "París",
          "correcta": true
        },
        {
          "texto": "Madrid",
          "correcta": false
        },
        {
          "texto": "Roma",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (25)",
      "respuestas": [
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (26)",
      "respuestas": [
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Dalí",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (27)",
      "respuestas": [
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (28)",
      "respuestas": [
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (29)",
      "respuestas": [
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (30)",
      "respuestas": [
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (31)",
      "respuestas": [
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (32)",
      "respuestas": [
        {
          "texto": "Atlántico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Índico",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (33)",
      "respuestas": [
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Oro",
          "correcta": false
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Ozono",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (34)",
      "respuestas": [
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        },
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (35)",
      "respuestas": [
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (36)",
      "respuestas": [
        {
          "texto": "Madrid",
          "correcta": false
        },
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "París",
          "correcta": true
        },
        {
          "texto": "Roma",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (37)",
      "respuestas": [
        {
          "texto": "Roma",
          "correcta": false
        },
        {
          "texto": "Madrid",
          "correcta": false
        },
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "París",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (38)",
      "respuestas": [
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el planeta más grande del sistema solar? (39)",
      "respuestas": [
        {
          "texto": "Saturno",
          "correcta": false
        },
        {
          "texto": "Júpiter",
          "correcta": true
        },
        {
          "texto": "Tierra",
          "correcta": false
        },
        {
          "texto": "Neptuno",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (40)",
      "respuestas": [
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (41)",
      "respuestas": [
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (42)",
      "respuestas": [
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "Argentina",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (43)",
      "respuestas": [
        {
          "texto": "Roma",
          "correcta": false
        },
        {
          "texto": "Madrid",
          "correcta": false
        },
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "París",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (44)",
      "respuestas": [
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (45)",
      "respuestas": [
        {
          "texto": "Nilo",
          "correcta": true
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el planeta más grande del sistema solar? (46)",
      "respuestas": [
        {
          "texto": "Saturno",
          "correcta": false
        },
        {
          "texto": "Júpiter",
          "correcta": true
        },
        {
          "texto": "Tierra",
          "correcta": false
        },
        {
          "texto": "Neptuno",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (47)",
      "respuestas": [
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (48)",
      "respuestas": [
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Riñón",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (49)",
      "respuestas": [
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Índico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Atlántico",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (50)",
      "respuestas": [
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (51)",
      "respuestas": [
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Atlántico",
          "correcta": false
        },
        {
          "texto": "Índico",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (52)",
      "respuestas": [
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (53)",
      "respuestas": [
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (54)",
      "respuestas": [
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (55)",
      "respuestas": [
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (56)",
      "respuestas": [
        {
          "texto": "Hígado",
          "correcta": false
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Riñón",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (57)",
      "respuestas": [
        {
          "texto": "1958",
          "correcta": false
        },
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1981",
          "correcta": false
        },
        {
          "texto": "1969",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (58)",
      "respuestas": [
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (59)",
      "respuestas": [
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (60)",
      "respuestas": [
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (61)",
      "respuestas": [
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "Argentina",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (62)",
      "respuestas": [
        {
          "texto": "París",
          "correcta": true
        },
        {
          "texto": "Madrid",
          "correcta": false
        },
        {
          "texto": "Roma",
          "correcta": false
        },
        {
          "texto": "Londres",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (63)",
      "respuestas": [
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (64)",
      "respuestas": [
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (65)",
      "respuestas": [
        {
          "texto": "Oro",
          "correcta": false
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el planeta más grande del sistema solar? (66)",
      "respuestas": [
        {
          "texto": "Tierra",
          "correcta": false
        },
        {
          "texto": "Neptuno",
          "correcta": false
        },
        {
          "texto": "Júpiter",
          "correcta": true
        },
        {
          "texto": "Saturno",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (67)",
      "respuestas": [
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Van Gogh",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (68)",
      "respuestas": [
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1958",
          "correcta": false
        },
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1981",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (69)",
      "respuestas": [
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (70)",
      "respuestas": [
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Amazonas",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (71)",
      "respuestas": [
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        },
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (72)",
      "respuestas": [
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (73)",
      "respuestas": [
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (74)",
      "respuestas": [
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (75)",
      "respuestas": [
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (76)",
      "respuestas": [
        {
          "texto": "Atlántico",
          "correcta": false
        },
        {
          "texto": "Índico",
          "correcta": false
        },
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es la capital de Francia? (77)",
      "respuestas": [
        {
          "texto": "Londres",
          "correcta": false
        },
        {
          "texto": "París",
          "correcta": true
        },
        {
          "texto": "Roma",
          "correcta": false
        },
        {
          "texto": "Madrid",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (78)",
      "respuestas": [
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (79)",
      "respuestas": [
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (80)",
      "respuestas": [
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        },
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (81)",
      "respuestas": [
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1958",
          "correcta": false
        },
        {
          "texto": "1981",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién escribió 'Cien años de soledad'? (82)",
      "respuestas": [
        {
          "texto": "Jorge Luis Borges",
          "correcta": false
        },
        {
          "texto": "Mario Vargas Llosa",
          "correcta": false
        },
        {
          "texto": "Isabel Allende",
          "correcta": false
        },
        {
          "texto": "Gabriel García Márquez",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (83)",
      "respuestas": [
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Pulmones",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (84)",
      "respuestas": [
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (85)",
      "respuestas": [
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Nilo",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (86)",
      "respuestas": [
        {
          "texto": "Índico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Atlántico",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (87)",
      "respuestas": [
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1981",
          "correcta": false
        },
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1958",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (88)",
      "respuestas": [
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Dalí",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (89)",
      "respuestas": [
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (90)",
      "respuestas": [
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        },
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Italia",
          "correcta": true
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo? (91)",
      "respuestas": [
        {
          "texto": "Nilo",
          "correcta": true
        },
        {
          "texto": "Yangtsé",
          "correcta": false
        },
        {
          "texto": "Amazonas",
          "correcta": false
        },
        {
          "texto": "Misisipi",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (92)",
      "respuestas": [
        {
          "texto": "1981",
          "correcta": false
        },
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1958",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Quién pintó la Mona Lisa? (93)",
      "respuestas": [
        {
          "texto": "Van Gogh",
          "correcta": false
        },
        {
          "texto": "Picasso",
          "correcta": false
        },
        {
          "texto": "Leonardo da Vinci",
          "correcta": true
        },
        {
          "texto": "Dalí",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (94)",
      "respuestas": [
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Osmio",
          "correcta": false
        },
        {
          "texto": "Oro",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué órgano bombea la sangre? (95)",
      "respuestas": [
        {
          "texto": "Riñón",
          "correcta": false
        },
        {
          "texto": "Hígado",
          "correcta": false
        },
        {
          "texto": "Corazón",
          "correcta": true
        },
        {
          "texto": "Pulmones",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el elemento químico con símbolo 'O'? (96)",
      "respuestas": [
        {
          "texto": "Oro",
          "correcta": false
        },
        {
          "texto": "Oxígeno",
          "correcta": true
        },
        {
          "texto": "Ozono",
          "correcta": false
        },
        {
          "texto": "Osmio",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (97)",
      "respuestas": [
        {
          "texto": "Atlántico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Índico",
          "correcta": false
        },
        {
          "texto": "Ártico",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Qué país tiene forma de bota? (98)",
      "respuestas": [
        {
          "texto": "Italia",
          "correcta": true
        },
        {
          "texto": "México",
          "correcta": false
        },
        {
          "texto": "Argentina",
          "correcta": false
        },
        {
          "texto": "Grecia",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿En qué año llegó el hombre a la Luna? (99)",
      "respuestas": [
        {
          "texto": "1969",
          "correcta": true
        },
        {
          "texto": "1958",
          "correcta": false
        },
        {
          "texto": "1975",
          "correcta": false
        },
        {
          "texto": "1981",
          "correcta": false
        }
      ]
    },
    {
      "pregunta": "¿Cuál es el océano más grande? (100)",
      "respuestas": [
        {
          "texto": "Índico",
          "correcta": false
        },
        {
          "texto": "Pacífico",
          "correcta": true
        },
        {
          "texto": "Ártico",
          "correcta": false
        },
        {
          "texto": "Atlántico",
          "correcta": false
        }
      ]
    }
  ];
  
  // Elementos HTML
  const questionElement = document.getElementById("question");
  const answersContainer = document.getElementById("answers");
  const nextButton = document.getElementById("next-btn");
  
  function mostrarPreguntaAleatoria() {
    const indice = Math.floor(Math.random() * bancoPreguntas.length);
    const pregunta = bancoPreguntas[indice];
    questionElement.innerText = pregunta.pregunta;
  
    answersContainer.innerHTML = "";
    nextButton.style.display = "none";
  
    pregunta.respuestas.forEach(respuesta => {
      const button = document.createElement("button");
      button.innerText = respuesta.texto;
      button.classList.add("btn");
      if (respuesta.correcta) button.dataset.correct = "true";
      button.addEventListener("click", seleccionarRespuesta);
      answersContainer.appendChild(button);
    });
  }
  
  function seleccionarRespuesta(e) {
    const correcta = e.target.dataset.correct === "true";
  
    Array.from(answersContainer.children).forEach(button => {
      button.disabled = true;
      button.style.backgroundColor = button.dataset.correct === "true" ? "#28a745" : "#dc3545";
    });
  
    nextButton.style.display = "inline-block";
  }
  
  nextButton?.addEventListener("click", () => {
    mostrarPreguntaAleatoria();
  });
  
  mostrarPreguntaAleatoria();

  


  document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const prevButton = document.querySelector(".carousel-btn.prev");
  const nextButton = document.querySelector(".carousel-btn.next");

  let currentIndex = 0;

  function updateCarousel() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

    // Quitar y poner clase "active"
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentIndex);
    });
  }

  nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  prevButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  // Ajuste responsivo (si cambia el tamaño de la ventana)
  window.addEventListener("resize", updateCarousel);

  // Inicializar
  updateCarousel();
});

  
  
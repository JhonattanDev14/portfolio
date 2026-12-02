# Continuidad — Portfolio 3D — 2026-12-01

## Estado actual

- La rama de trabajo es `main`. Se añadieron las animaciones de interacción de Skills y la ficha informativa de cada objeto.
- `Model3D` reproduce el clip `presentation` cuando existe; si no existe, conserva el comportamiento de reproducir los clips disponibles. En `skills`, `Colectibles.glb` usa `animationSpeed: 2.5`.
- `AnimatedModel` registra las acciones, el mixer y la escena para que el gestor de selección pueda usar las animaciones sin cargar esa responsabilidad en `Model3D`.
- `SectionContentManager` reconoce objetos como `vsEmp`, busca el clip correspondiente (`vs_select`) y muestra una alerta si falta la información o el clip.
- `SelectAnimationController` reproduce el clip de selección a velocidad `1.5`, lo deja en su último frame y conserva la pose del resto de objetos. Al cerrar la ficha, reproduce el clip al revés y después habilita otra vez los clics.
- La ficha y sus datos están en `SkillInfoPanel` y `SkillInfo`. El panel vive fuera del `Canvas`, junto al menú de navegación, para que la cámara no lo tape. Al cerrarlo también se ejecuta la reversa del clip.
- El usuario corrigió en Blender el problema que dejaba el clip de selección detenido en el frame 60. Mañana quiere entender con claridad cómo quedó conectado el sistema.

## Para mañana

1. Explicar paso a paso el flujo completo: click en el objeto → búsqueda del clip → reproducción → ficha → reversa al cerrar. Aclarar qué responsabilidad tiene cada archivo y cómo se conectan Blender, los nombres de clips y el código.
2. Guiar la creación de las animaciones `*_select` para los demás objetos y revisar cada clip al exportar el GLB.
3. Organizar mejor el contenido de presentación que verá cada objeto.

Empezar por la explicación antes de continuar cambiando código. Mantenerla práctica, clara y modular.

## Verificación y archivos

- `git diff --check` terminó sin errores de formato. No se ejecutaron pruebas.
- `public/models/Colectibles-presentation-test.glb` queda local y fuera del commit: la aplicación volvió a cargar `Colectibles.glb` y el GLB de prueba no está conectado al flujo actual.

# DeepInfra

Use los modelos abiertos de bajo coste de DeepInfra (Llama, Qwen, DeepSeek...) como proveedor de IA de Gladys Assistant.

## Instalación

1. En Gladys, abra **Integraciones** y luego la tienda de integraciones externas.
2. Busque **DeepInfra** y haga clic en **Instalar**.
3. Espere a que arranque el contenedor: la integración aparece en la lista.

## Configuración

1. Cree una clave de API en [deepinfra.com](https://deepinfra.com) (panel, **API keys**).
2. Abra la pestaña **Configuración** de la integración y péguela en **Clave de API**.
3. Si lo desea, cambie el **modelo de chat** (debe admitir herramientas), el **modelo rápido** que detecta la intención y la **temperatura**.
4. Guarde y seleccione DeepInfra como proveedor de IA en los ajustes de IA de Gladys.

## Uso

Una vez seleccionado, todas las solicitudes de IA de Gladys (chat, enrutador de intenciones, creación de escenas, resumen semanal) van a DeepInfra. DeepInfra factura las llamadas. El proveedor ve sus mensajes y los estados de dispositivos necesarios para responder.

Esta integración no tiene dispositivos, disparadores, acciones de escena ni widgets: es solo un proveedor de IA.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra una incidencia en el [repositorio de GitHub](https://github.com/gboulvin/gladys-deepinfra/issues).

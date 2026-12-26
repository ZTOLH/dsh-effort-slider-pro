[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — deslizador, 5 velocidades y debate Ultra

Compilación mejorada fusionada (3.0.0) del deslizador de esfuerzo estilo Codex y cinco niveles de velocidad que sí afectan a la petición: Estándar / Fast Mode (tier rápido nativo) / Menos razonamiento / Sin razonamiento / Ultra. Ultra hace que el host orqueste varios modelos con reparto de roles → respuestas en paralelo → síntesis. Todo vive en el menú de modelos de DSH con ajustes por clic derecho.

## Funciones principales

- Deslizador de razonamiento adaptado a reasoning.efforts, vista previa al arrastrar y commit al soltar, 4 tactos, degradados de 3 colores, estrellas y 4 efectos, modo Auto decorativo
- Cinco velocidades: Fast Mode inyecta service_tier="fast" para GPT de TeamoRouter en lista blanca vía proxy loopback; Menos/Sin razonamiento bajan el nivel e inyectan prompts/presupuestos
- Sin razonamiento: tools.restrict por agente limita las herramientas a write / web_search / web_fetch y las restaura al salir
- Ultra: Lead reparte tareas → miembros en paralelo → moderador sintetiza, con sustitución ante fallos, enfriamiento de 10 min, paso de llamadas a herramientas e integración con Agent Teams
- Menú autoajustable (240 px a min(440 px, 92vw)); seis canales de host independientes, un fallo nunca oculta los controles

## Inicio rápido

Instala `dsh-effort-slider-pro` desde el panel de plugins de DSH o usa `install.cmd` / `install-profile.ps1`.
Arrastra los deslizadores en el menú de modelos del compositor; clic derecho sobre el de razonamiento (pulsación larga 600 ms / Shift+F10) para apariencia.
Barra lateral Más → Debate grupal configura activación, debate forzado, tamaño (normal 2–20 / alta precisión 2–6) y precisión; sin reiniciar.

## Requisitos

DeepSeek Harness escritorio con modelo que admita niveles de razonamiento; Fast Mode requiere GPT de TeamoRouter en lista blanca y el proxy loopback local.

## Notas

- Fusiona dos proyectos MIT: dsh-codex-effort-slider 2.0.4 y dsh-think-speed 1.11.0, ver NOTICE y CONTRIBUTORS.md.
- Cualquier fallo del debate vuelve al flujo oficial, por lo que siempre se obtiene respuesta.

## Licencia y créditos

[MIT](LICENSE); fusión de dos proyectos MIT, ver NOTICE y CONTRIBUTORS.md.

---

Para detalles completos, capturas y notas técnicas, consulte [Documentación completa en chino](README.md)

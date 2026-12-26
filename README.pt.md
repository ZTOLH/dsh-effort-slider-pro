[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# dsh-effort-slider-pro — controle, 5 velocidades e debate Ultra

Build aprimorada e unificada (3.0.0) do controle de esforço estilo Codex com cinco níveis de velocidade que realmente agem: Padrão / Fast Mode (camada rápida nativa) / Menos raciocínio / Sem raciocínio / Ultra. O Ultra faz o host orquestrar vários modelos com divisão de papéis → respostas paralelas → síntese. Tudo no menu de modelos do DSH, com ajustes ao botão direito.

## Recursos principais

- Controle adaptado a reasoning.efforts, prévia ao arrastar e confirmação ao soltar, 4 sensações, gradientes de 3 cores, poeira estelar e 4 efeitos, modo Auto decorativo
- Cinco velocidades: Fast Mode injeta service_tier="fast" para GPTs TeamoRouter na lista branca via proxy loopback; Menos/Sem raciocínio reduzem de fato e injetam prompts/orçamentos de ferramentas
- Sem raciocínio: tools.restrict por agente limita as ferramentas a write / web_search / web_fetch, restaurando ao sair
- Ultra: Lead divide → membros em paralelo → moderador sintetiza, com substituição em falhas, cooldown de 10 min, repasse de chamadas de ferramentas e integração Agent Teams
- Menu com largura automática (240 px a min(440 px, 92vw)); seis canais independentes, uma falha nunca remove os controles

## Início rápido

Instale `dsh-effort-slider-pro` pelo painel de plugins do DSH ou use `install.cmd` / `install-profile.ps1`.
Arraste os controles no menu de modelos do campo de entrada; botão direito no de raciocínio (toque longo 600 ms / Shift+F10) abre a aparência.
Barra lateral Mais → Debate em grupo configura ativação, debate forçado, tamanho (normal 2–20 / alta precisão 2–6) e precisão; sem reiniciar.

## Requisitos

DeepSeek Harness Desktop com modelo que suporte níveis de raciocínio; Fast Mode exige GPTs TeamoRouter na lista branca e proxy loopback local.

## Observações

- Une dois projetos MIT: dsh-codex-effort-slider 2.0.4 e dsh-think-speed 1.11.0, ver NOTICE e CONTRIBUTORS.md.
- Qualquer falha no debate retorna ao fluxo oficial, garantindo sempre uma resposta.

## Licença e créditos

[MIT](LICENSE); união de dois projetos MIT, ver NOTICE e CONTRIBUTORS.md.

---

Para detalhes completos, capturas de tela e notas técnicas, consulte [Documentação completa em chinês](README.md)

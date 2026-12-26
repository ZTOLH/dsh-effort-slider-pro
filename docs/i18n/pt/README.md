[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · **Português** · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

[MIT](../../../LICENSE); união de dois projetos MIT, ver NOTICE e CONTRIBUTORS.md.

---

Para detalhes completos, capturas de tela e notas técnicas, consulte [Documentação completa em chinês](../../../README.md)

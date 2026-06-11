# 🎮 Lore Kids: Math — Roadmap Completo

## Status Atual do Projeto

**Pasta:** `C:\Users\darwin\Documents\lore-kids-math`  
**Arquivos:** `index.html` + `modo-duelo.js` + `painel-pais.js` + `idiomas.js` + `pwa.js` + `modo-escola.js`

---

## ✅ Funcionalidades Implementadas

- 9 mundos temáticos (×2 ao ×10) + 10º mundo final (Torre do Desafio 🏰)
- Seleção de personagem (🧙‍♂️🧙‍♀️⚔️🛡️🏹🧝‍♀️) com nome do jogador
- Múltipla escolha, cronômetro, dificuldade adaptativa (Flow State)
- Sistema de XP, títulos, streak 🔥, medalhas secretas
- Recompensas variáveis (dopamina), Efeito Zeigarnik, micro-vitórias
- Save/Load via localStorage
- Ranking local com histórico de partidas
- Modo Duelo (2 jogadores), Modo Escola (ranking da turma)
- Painel dos Pais (PIN + relatório de desempenho)
- 4 idiomas: 🇧🇷 PT / 🇺🇸 EN / 🇪🇸 ES / 🇫🇷 FR
- PWA (instalar como app, funcionar offline)
- Trilha sonora por mundo via Web Audio API
- Botão 🏠 Menu global em todas as telas
- Seletor de idioma global em todas as telas

---

## 🔄 Pendências Técnicas

| Item | Prioridade |
|---|---|
| Correção barra de rolagem (tela inicial) | 🔴 Alta |
| Scroll interno Painel dos Pais | 🔴 Alta |
| Múltiplos perfis (até 3 por dispositivo) | 🟡 Média |
| Relatório dos pais melhorado | 🟡 Média |
| Animações do personagem reagindo | 🟡 Média |

---

## 📋 Fase 1 — Terminar e Publicar

### Checklist de Qualidade

Antes de publicar, testar todos os fluxos:

| Teste | O que verificar |
|---|---|
| 🎮 Fluxo completo | Tela inicial → personagem → mapa → fase → resultado → mapa |
| 🗺️ Desbloqueio de mundos | Concluir fase → voltar ao mapa → próximo desbloqueado |
| 💾 Save/Load | Fechar navegador → reabrir → progresso preservado |
| 🏆 Ranking | Completar partida → nome aparece no ranking |
| 👨‍👩‍👧 Painel dos pais | PIN → relatório → dados corretos |
| 🌍 Idiomas | Trocar idioma → tudo traduzido |
| 📱 Mobile | Abrir no celular → layout correto |
| 🔄 Modo Duelo | 2 jogadores funcionando |
| 🏫 Modo Escola | Ranking da turma funcionando |
| 📶 Offline PWA | Desligar internet → jogo continua funcionando |

---

## 🚀 Como Publicar no GitHub Pages (Gratuito)

### Passo 1 — Criar conta no GitHub
- Acesse [github.com](https://github.com)
- Clique em "Sign up"
- Crie sua conta gratuitamente

### Passo 2 — Criar repositório
- Clique em "New repository"
- Nome: `lore-kids-math`
- Marque: ✅ Public
- Clique "Create repository"

### Passo 3 — Fazer upload dos arquivos
- Dentro do repositório clique "uploading an existing file"
- Arraste todos os arquivos da pasta `lore-kids-math`:
  - `index.html`
  - `modo-duelo.js`
  - `painel-pais.js`
  - `idiomas.js`
  - `pwa.js`
  - `modo-escola.js`
- Clique "Commit changes"

### Passo 4 — Ativar o GitHub Pages
- Vá em "Settings" do repositório
- Menu lateral: clique "Pages"
- Em "Branch": selecione `main`
- Clique "Save"
- Aguarde 2 minutos

### Passo 5 — Seu jogo estará online em:
```
https://seu-usuario.github.io/lore-kids-math
```

### Como instalar como app no celular
- Abrir o link no celular
- Chrome → menu (⋮) → "Adicionar à tela inicial"
- Vira um app instalado — gratuito, sem loja!

---

## 🧪 O que Validar com Usuários Reais

Peça para 3 a 5 crianças testarem e observe:

| O que observar | O que significa |
|---|---|
| Criança consegue navegar sozinha? | UX está boa ou precisa ajustar |
| Trava em alguma tela? | Bug a corrigir |
| Fica mais de 5 minutos? | Engajamento funcionando |
| Pede pra jogar de novo? | Retenção funcionando |
| Entende as perguntas? | Dificuldade adequada |

---

## 🗺️ Visão da Plataforma Lore Kids

```
Lore Kids (plataforma)
├── Lore Kids: Math        ← você está aqui
├── Lore Kids: Numbers     (Fase 2)
├── Lore Kids: Words       (Fase 3)
└── Lore Kids: Science     (Fase 4)
```

---

## 📚 Expansões Futuras — Lore Kids: Math

Novos módulos dentro do Math (mesma engine, novo conteúdo):

| Módulo | Conteúdo | Idade ideal |
|---|---|---|
| **Tabuada** ← atual | Multiplicação ×2 ao ×10 | 7–9 anos |
| **Aritmética** | Soma, subtração, divisão | 6–8 anos |
| **Frações** | ½, ¼, ¾ de forma visual | 8–10 anos |
| **Geometria** | Formas, perímetro, área | 9–10 anos |
| **Problemas** | Situações do dia a dia | 8–10 anos |

---

## 🎮 Novos Jogos Sugeridos

### Lore Kids: Words
| Recurso | Detalhe |
|---|---|
| Ortografia | Complete a palavra com a letra certa |
| Leitura | Texto curto + perguntas de interpretação |
| Vocabulário | Arraste a palavra para a imagem certa |
| Formação de frases | Monte a frase na ordem correta |
| Ditado animado | Personagem fala, criança escreve |

### Lore Kids: Science
| Recurso | Detalhe |
|---|---|
| Corpo humano | Identifique os órgãos no mapa do corpo |
| Animais | Classifique por habitat, alimentação |
| Plantas | Ciclo de vida, fotossíntese simplificada |
| Planetas | Ordem, tamanho, curiosidades |
| Experiências | Mini simulações visuais |

### Lore Kids: World
| Recurso | Detalhe |
|---|---|
| Geografia | Capitais, países, bandeiras |
| História | Linha do tempo interativa |
| Culturas | Tradições, comidas, idiomas |

---

## 💰 Estratégia de Monetização

| Fase | Modelo | Descrição |
|---|---|---|
| **Agora** | Gratuito | Validar produto com usuários reais |
| **Fase 2** | Freemium | Primeiros mundos grátis, resto paga |
| **Fase 3** | Assinatura | Acesso a todos os módulos por mês |
| **Fase 4** | B2B Escolar | Licença para escolas (maior ticket) |
| **Fase 5** | App nativo | iOS + Android via loja oficial |

### Recursos monetizáveis futuros
- 🎨 Skins de personagem exclusivos
- 🌍 Mundos bônus temáticos (Natal, Copa, Halloween)
- 📄 Certificado de conclusão (PDF imprimível)
- 📊 Relatório avançado dos pais (versão premium)
- 👨‍🏫 Painel do professor (versão escola)

---

## 🔐 Evolução Técnica Futura

### Quando crescer — Adicionar Firebase
- Login real com e-mail/senha ou Google
- Dados salvos na nuvem (sincroniza entre dispositivos)
- Relatório dos pais acessível de qualquer lugar
- Base para múltiplos filhos na mesma conta
- Necessário para monetização séria

### Estrutura de login ideal (futuro)
```
1. Criança abre o jogo
   → Escolhe seu perfil
   → Joga normalmente

2. Pais acessam o Painel
   → Login com e-mail + senha
   → Vinculam perfil da criança
   → Acessam relatório de qualquer dispositivo
   → Gerenciam múltiplos filhos
```

---

## 📅 Ordem de Execução Sugerida

```
✅ 1. Corrigir barra de rolagem
✅ 2. Corrigir scroll Painel dos Pais
⏳ 3. Rodar prompt grande (perfis + relatório + animações)
⏳ 4. Fazer checklist de qualidade completo
⏳ 5. Publicar no GitHub Pages
⏳ 6. Testar com crianças reais
⏳ 7. Corrigir bugs encontrados
⏳ 8. Adicionar módulo Aritmética (Fase 2)
⏳ 9. Avaliar monetização e Firebase
⏳ 10. Expandir para Lore Kids: Words
```

---

*Documento gerado em junho de 2026*  
*Projeto: Lore Kids: Math — Darwin*

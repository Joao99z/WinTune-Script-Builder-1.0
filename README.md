# ⚡ WinTune Script Builder

Aplicação web interativa para geração modular de scripts PowerShell (`.ps1`) voltados à otimização de desempenho, privacidade, latência de rede e remoção de *bloatware* no Windows 10 e Windows 11.

## 🎯 Funcionalidades

- **Perfis Pré-Configurados (Presets):** Seleção instantânea para perfis **Modo Competitivo (Jogos)** e **Minimalista / Trabalho**.
- **Preview em Tempo Real:** Terminal simulado que compila o código PowerShell dinamicamente conforme os módulos são selecionados.
- **Segurança Integrada:** Verificação nativa de privilégios de Administrador e criação opcional de Ponto de Restauração do Sistema antes de modificar chaves de registro (`HKLM` / `HKCU`).
- **Exportação Client-Side:** Download direto do arquivo `otimizacao-windows.ps1` com codificação UTF-8 BOM (compatível com acentuação no PowerShell) sem necessidade de servidor back-end.

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**
- **CSS3** (CSS Grid, Flexbox, Variáveis CSS e Design Responsivo)
- **JavaScript (ES6+)** (Manipulação dinâmica do DOM, arquitetura orientada a dados e API `Blob` para geração local de arquivos)

## 📂 Estrutura do Projeto

```text
wintune-script-builder/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
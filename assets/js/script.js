const tweaksData = [
  {
    category: "Performance & Energia",
    items: [
      {
        id: "ultimate-power",
        title: "Ativar Plano de Energia Desempenho Máximo",
        desc: "Desbloqueia e ativa o perfil oculto Ultimate Performance do Windows.",
        presets: ["gaming"],
        code: `# Ativar Plano de Energia Desempenho Máximo\npowercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61\npowercfg -setactive e9a42b02-d5df-448d-aa00-03f14749eb61`
      },
      {
        id: "game-dvr",
        title: "Desativar Xbox Game DVR e Gravação em Segundo Plano",
        desc: "Reduz quedas de FPS e input lag causados pela captura nativa do Xbox.",
        presets: ["gaming"],
        code: `# Desativar Xbox Game DVR\nNew-Item -Path "HKCU:\\System\\GameConfigStore" -Force | Out-Null\nSet-ItemProperty -Path "HKCU:\\System\\GameConfigStore" -Name "GameDVR_Enabled" -Type DWord -Value 0`
      },
      {
        id: "disable-hibernation",
        title: "Desativar Hibernação (Liberar Espaço no SSD)",
        desc: "Remove o arquivo hiberfil.sys e libera vários gigabytes no disco principal.",
        presets: ["gaming", "work"],
        code: `# Desativar Hibernação\npowercfg -h off`
      },
      {
        id: "disable-animations",
        title: "Reduzir Animações Visuais da Interface",
        desc: "Deixa a abertura de janelas e menus mais imediata.",
        presets: ["gaming", "work"],
        code: `# Otimizar efeitos visuais para desempenho\nSet-ItemProperty -Path "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects" -Name "VisualFXSetting" -Type DWord -Value 2`
      }
    ]
  },
  {
    category: "Privacidade & Telemetria",
    items: [
      {
        id: "disable-telemetry",
        title: "Reduzir Telemetria e Coleta de Dados Diagnósticos",
        desc: "Define o nível mínimo permitido de envio de dados para a Microsoft.",
        presets: ["gaming", "work"],
        code: `# Reduzir Telemetria do Windows\nNew-Item -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" -Force | Out-Null\nSet-ItemProperty -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" -Name "AllowTelemetry" -Type DWord -Value 0`
      },
      {
        id: "disable-bing-search",
        title: "Desativar Pesquisa Web (Bing) no Menu Iniciar",
        desc: "Acelera a busca local de arquivos e aplicativos no Menu Iniciar.",
        presets: ["gaming", "work"],
        code: `# Desativar Bing Search no Menu Iniciar\nNew-Item -Path "HKCU:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Explorer" -Force | Out-Null\nSet-ItemProperty -Path "HKCU:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Explorer" -Name "DisableSearchBoxSuggestions" -Type DWord -Value 1`
      }
    ]
  },
  {
    category: "Rede & Latência",
    items: [
      {
        id: "network-throttling",
        title: "Desativar Limitação de Tráfego Multimídia (Network Throttling)",
        desc: "Evita que o Windows limite pacotes de rede durante jogos online.",
        presets: ["gaming"],
        code: `# Remover Network Throttling Index\nSet-ItemProperty -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" -Name "NetworkThrottlingIndex" -Type DWord -Value 0xffffffff`
      },
      {
        id: "flush-dns",
        title: "Limpar Cache DNS e Renovar Configurações de Rede",
        desc: "Resolve rotas antigas e melhora a resolução de endereços.",
        presets: ["gaming", "work"],
        code: `# Limpar Cache DNS\nipconfig /flushdns`
      }
    ]
  },
  {
    category: "Debloat (Remoção de Apps Nativos)",
    items: [
      {
        id: "remove-cortana",
        title: "Remover Cortana",
        desc: "Desinstala o pacote legado da assistente Cortana.",
        presets: ["gaming", "work"],
        code: `# Remover Cortana\nGet-AppxPackage -allusers *Microsoft.549981C3F5F10* | Remove-AppxPackage -ErrorAction SilentlyContinue`
      },
      {
        id: "remove-clipchamp",
        title: "Remover Clipchamp e Apps Promocionais",
        desc: "Remove o editor pré-instalado Clipchamp do perfil atual.",
        presets: ["gaming", "work"],
        code: `# Remover Clipchamp\nGet-AppxPackage *Clipchamp.Clipchamp* | Remove-AppxPackage -ErrorAction SilentlyContinue`
      }
    ]
  }
];

const categoriesContainer = document.getElementById("categories-container");
const scriptPreview = document.getElementById("script-preview");
const selectedCount = document.getElementById("selected-count");
const restorePointCheckbox = document.getElementById("restore-point");
const copyBtn = document.getElementById("copy-btn");
const downloadBtn = document.getElementById("download-btn");
const toast = document.getElementById("toast");

// Renderizar categorias e cards na interface
function renderTweaks() {
  categoriesContainer.innerHTML = "";

  tweaksData.forEach((group) => {
    const block = document.createElement("div");
    block.className = "category-block";

    const title = document.createElement("h3");
    title.className = "category-title";
    title.textContent = group.category;
    block.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "tweaks-grid";

    group.items.forEach((item) => {
      const label = document.createElement("label");
      label.className = "checkbox-card";
      label.innerHTML = `
        <input type="checkbox" class="tweak-checkbox" value="${item.id}" />
        <div class="checkbox-info">
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </div>
      `;
      grid.appendChild(label);
    });

    block.appendChild(grid);
    categoriesContainer.appendChild(block);
  });

  document.querySelectorAll(".tweak-checkbox").forEach((cb) => {
    cb.addEventListener("change", updateScript);
  });
}

// Gerar o código PowerShell atualizado
function updateScript() {
  const checkedBoxes = Array.from(document.querySelectorAll(".tweak-checkbox:checked"));
  const selectedIds = checkedBoxes.map((cb) => cb.value);

  selectedCount.textContent = `${selectedIds.length} selecionado${selectedIds.length === 1 ? "" : "s"}`;

  let lines = [
    "# ==========================================================",
    "# Script gerado via WinTune Script Builder",
    "# Execute no PowerShell como Administrador",
    "# ==========================================================",
    "",
    "# Verificar privilégios de Administrador",
    'if (-not ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {',
    '    Write-Warning "Por favor, execute este script como Administrador!"',
    "    Exit",
    "}",
    ""
  ];

  if (restorePointCheckbox.checked) {
    lines.push(
      "# Criar Ponto de Restauração do Sistema",
      'Write-Host "Criando ponto de restauração..." -ForegroundColor Cyan',
      'Enable-ComputerRestore -Drive "C:\\"',
      'Checkpoint-Computer -Description "WinTune_Backup" -RestorePointType "MODIFY_SETTINGS" -ErrorAction SilentlyContinue',
      ""
    );
  }

  if (selectedIds.length === 0) {
    lines.push("# Nenhuma otimização selecionada ainda. Marque as opções ao lado.");
  } else {
    tweaksData.forEach((group) => {
      group.items.forEach((item) => {
        if (selectedIds.includes(item.id)) {
          lines.push(`Write-Host "Aplicando: ${item.title}..." -ForegroundColor Green`);
          lines.push(item.code);
          lines.push("");
        }
      });
    });

    lines.push('Write-Host "Otimizações concluídas! Reinicie o PC para aplicar todas as mudanças." -ForegroundColor Cyan');
  }

  scriptPreview.textContent = lines.join("\n");
}

// Aplicar perfis pré-configurados
function applyPreset(presetName) {
  const allCheckboxes = document.querySelectorAll(".tweak-checkbox");
  const flatItems = tweaksData.flatMap((g) => g.items);

  allCheckboxes.forEach((cb) => {
    if (presetName === "clear") {
      cb.checked = false;
    } else {
      const itemData = flatItems.find((i) => i.id === cb.value);
      cb.checked = itemData ? itemData.presets.includes(presetName) : false;
    }
  });

  updateScript();
}

// Notificação visual rápida
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// Eventos
document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
});

restorePointCheckbox.addEventListener("change", updateScript);

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(scriptPreview.textContent);
  showToast("Script copiado para a área de transferência!");
});

downloadBtn.addEventListener("click", () => {
  // Adiciona UTF-8 BOM (\uFEFF) para acentuação funcionar corretamente no PowerShell do Windows
  const blob = new Blob(["\uFEFF" + scriptPreview.textContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "otimizacao-windows.ps1";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Download do arquivo .ps1 iniciado!");
});

// Inicialização
renderTweaks();
updateScript();
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0f172a" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <title>JurisFoco 2.0 — Estudos Jurídicos, Questões & Simulados</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = { darkMode: 'class' };
  </script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap');
    body { font-family: 'Inter', sans-serif; -webkit-tap-highlight-color: transparent; }
    .font-serif-law { font-family: 'Playfair Display', serif; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  </style>
</head>
<body class="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 pb-24 md:pb-8 transition-colors duration-200">

  <!-- Toast Container -->
  <div id="toast-container" class="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 pointer-events-none"></div>

  <div class="min-h-screen flex flex-col md:flex-row">

    <!-- Sidebar Desktop -->
    <aside class="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-slate-900 text-white shadow-xl border-r border-slate-800">
      <div class="p-5 border-b border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-xl shadow">⚖️</div>
          <div>
            <h1 class="font-serif-law text-xl tracking-wide text-white leading-none">JurisFoco</h1>
            <p class="text-[11px] text-amber-400 mt-1">Geração 2.0 • 16 Matérias</p>
          </div>
        </div>
        <button onclick="toggleDarkMode()" title="Alternar Modo Escuro" class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm">
          <span id="dark-icon-desk">🌙</span>
        </button>
      </div>

      <nav class="flex-1 p-3.5 space-y-1" id="desktop-nav">
        <button onclick="switchTab('hoje')" data-tab="hoje" class="nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition">
          <span>📌</span> Hoje & Timer
        </button>
        <button onclick="switchTab('cronograma')" data-tab="cronograma" class="nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition">
          <span>📅</span> Cronograma Semanal
        </button>
        <button onclick="switchTab('questoes')" data-tab="questoes" class="nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition">
          <span>🎯</span> Questões & Simulados
        </button>
        <button onclick="switchTab('flashcards')" data-tab="flashcards" class="nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition">
          <span>🃏</span> Flashcards & Erros
        </button>
        <button onclick="switchTab('materias')" data-tab="materias" class="nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition">
          <span>📚</span> Matérias & Notas
        </button>
        <button onclick="switchTab('lembretes')" data-tab="lembretes" class="nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition">
          <span>🔔</span> Alertas & Backup
        </button>
      </nav>

      <div class="p-4 border-t border-slate-800 text-xs text-slate-400 space-y-1">
        <div class="flex justify-between text-amber-400 font-semibold">
          <span>🔥 Ofensiva:</span>
          <span id="sidebar-streak">0 dia(s)</span>
        </div>
        <p class="text-[11px] text-slate-400">📖 Doutrina • ⚖️ Juris • 📜 Lei Seca</p>
      </div>
    </aside>

    <!-- Header Mobile -->
    <header class="md:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow">
      <div class="flex items-center gap-2.5">
        <span class="text-xl">⚖️</span>
        <div>
          <h1 class="font-serif-law text-lg leading-tight">JurisFoco 2.0</h1>
          <p class="text-[11px] text-amber-400" id="mobile-streak">🔥 0 dia(s) de estudo</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="toggleDarkMode()" class="text-sm bg-slate-800 border border-slate-700 px-2.5 py-1.5 rounded-lg">
          <span id="dark-icon-mob">🌙</span>
        </button>
        <button onclick="requestNotificationPermission()" class="text-xs bg-slate-800 border border-slate-700 px-2.5 py-1.5 rounded-lg text-amber-400 font-medium">
          🔔
        </button>
      </div>
    </header>

    <!-- Conteúdo Principal -->
    <main class="flex-1 md:ml-64 p-4 md:p-8 max-w-6xl mx-auto w-full">

      <!-- =================================== -->
      <!-- ABA 1: HOJE & TIMER                 -->
      <!-- =================================== -->
      <section id="tab-hoje" class="tab-section space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">Painel de Estudos</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400" id="today-date-label">Carregando data...</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="switchTab('questoes'); switchQuestoesSubtab('praticar');" class="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-500 text-slate-900 text-sm font-bold rounded-xl hover:bg-amber-400 transition shadow-sm">
              🎯 Simulado / Questões
            </button>
            <button onclick="startErrorQuiz()" id="btn-quick-errors" class="hidden inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-500 transition shadow-sm">
              🔥 Revisar Erros (<span id="quick-error-count">0</span>)
            </button>
            <button onclick="openModal('modal-question')" class="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition">
              + Lançar Externas
            </button>
          </div>
        </div>

        <!-- Cards de Métricas -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Questões Feitas</p>
            <p class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1" id="stat-total-q">0</p>
            <p class="text-xs text-emerald-600 dark:text-emerald-400 mt-1" id="stat-accuracy">0% de acerto</p>
          </div>
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Caderno de Erros</p>
            <p class="text-2xl font-extrabold text-red-600 dark:text-red-400 mt-1" id="stat-errors">0</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Pendentes de revisão</p>
          </div>
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Metas de Hoje</p>
            <p class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1" id="stat-today-tasks">0/0</p>
            <p class="text-xs text-amber-600 dark:text-amber-400 mt-1" id="stat-study-time">0 min focados</p>
          </div>
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Banco Ativo</p>
            <p class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1" id="stat-bank-count">50</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">16 matérias completas</p>
          </div>
        </div>

        <!-- Foco de Hoje + Timer -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-bold text-lg text-slate-900 dark:text-white">📌 Roteiro de Hoje (<span id="today-day-name"></span>)</h3>
              <button onclick="switchTab('cronograma')" class="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">Ver semana →</button>
            </div>
            <div id="today-tasks-list" class="space-y-3"></div>
          </div>

          <!-- Timer Pomodoro -->
          <div class="bg-slate-900 dark:bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 shadow-lg flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-amber-400">⏱️ Timer de Foco</span>
                <select id="timer-mode" onchange="changeTimerMode()" class="bg-slate-800 text-xs rounded-lg px-2 py-1 border border-slate-700 text-slate-200">
                  <option value="50">Bloco 50 min</option>
                  <option value="25">Pomodoro 25 min</option>
                  <option value="15">Lei Seca 15 min</option>
                  <option value="120">Simulado 2h</option>
                </select>
              </div>
              <div class="my-8 text-center">
                <div id="timer-display" class="text-5xl font-extrabold tracking-tight font-mono text-white">50:00</div>
                <p id="timer-status" class="text-xs text-slate-400 mt-2">Pronto para iniciar seus estudos</p>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <button onclick="startTimer()" class="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-2.5 rounded-xl text-sm transition">Iniciar</button>
              <button onclick="pauseTimer()" class="bg-slate-800 hover:bg-slate-700 text-white font-medium py-2.5 rounded-xl text-sm transition">Pausar</button>
              <button onclick="resetTimer()" class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 rounded-xl text-sm transition">Zerar</button>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================== -->
      <!-- ABA 2: CRONOGRAMA SEMANAL           -->
      <!-- =================================== -->
      <section id="tab-cronograma" class="tab-section hidden space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">📅 Cronograma Semanal</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400">Organize questões, simulados e faculdade com alertas no horário.</p>
          </div>
          <button onclick="openModal('modal-task')" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 text-sm font-bold rounded-xl hover:opacity-90 transition">
            + Nova Tarefa no Cronograma
          </button>
        </div>

        <div class="flex gap-2 overflow-x-auto no-scrollbar pb-2" id="week-day-tabs"></div>

        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-lg text-slate-900 dark:text-white" id="selected-day-title">Segunda-feira</h3>
            <span class="text-xs text-slate-500 dark:text-slate-400" id="selected-day-count">0 tarefas</span>
          </div>
          <div id="schedule-day-list" class="space-y-3"></div>
        </div>
      </section>

      <!-- =================================== -->
      <!-- ABA 3: QUESTÕES & SIMULADOS         -->
      <!-- =================================== -->
      <section id="tab-questoes" class="tab-section hidden space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">🎯 Questões & Simulados</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400">Resolva baterias comentadas, simule provas e analise seu desempenho.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="openModal('modal-add-bank')" class="px-3.5 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold rounded-xl hover:bg-slate-50 transition">
              + Criar Questão
            </button>
            <button onclick="openModal('modal-question')" class="px-3.5 py-2 bg-slate-900 dark:bg-slate-700 text-white text-xs sm:text-sm font-semibold rounded-xl hover:opacity-90 transition">
              + Lançar Externas
            </button>
          </div>
        </div>

        <!-- Sub-abas -->
        <div class="flex gap-2 bg-slate-200/80 dark:bg-slate-800 p-1 rounded-xl w-fit">
          <button onclick="switchQuestoesSubtab('praticar')" id="subtab-btn-praticar" class="px-4 py-2 rounded-lg text-sm font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition">
            🎯 Resolver Agora
          </button>
          <button onclick="switchQuestoesSubtab('desempenho')" id="subtab-btn-desempenho" class="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 transition">
            📊 Desempenho & Histórico
          </button>
        </div>

        <!-- SUB-ABA 3A: GERADOR E PLAYER -->
        <div id="subtab-praticar" class="space-y-6">
          <div id="quiz-setup-card" class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-5">
            <div class="border-b border-slate-100 dark:border-slate-800 pb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-lg text-slate-900 dark:text-white">Gerador de Questões & Simulados</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">Todas as 16 matérias têm questões de Doutrina, Jurisprudência e Legislação Vigente.</p>
              </div>
              <button onclick="startErrorQuiz()" id="btn-setup-errors" class="hidden px-3 py-1.5 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 text-xs font-bold rounded-lg">
                🔥 Treinar Caderno de Erros
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Modo</label>
                <select id="quiz-mode" class="w-full border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm bg-white dark:bg-slate-800">
                  <option value="treino">Treino Livre (Gabarito na hora)</option>
                  <option value="simulado">Simulado Cronometrado (Nota final)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Matéria</label>
                <select id="quiz-subject" onchange="updateAvailableCount()" class="w-full border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm bg-white dark:bg-slate-800"></select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Enfoque (Tripé)</label>
                <select id="quiz-pillar" onchange="updateAvailableCount()" class="w-full border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm bg-white dark:bg-slate-800">
                  <option value="ALL">Todos os Pilares</option>
                  <option value="Doutrina">📖 Doutrina</option>
                  <option value="Jurisprudência">⚖️ Jurisprudência</option>
                  <option value="Legislação Vigente">📜 Legislação Vigente</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Quantidade</label>
                <select id="quiz-qty" class="w-full border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm bg-white dark:bg-slate-800">
                  <option value="5">5 questões</option>
                  <option value="10">10 questões</option>
                  <option value="16" selected>16 questões (Simulado Geral)</option>
                  <option value="999">Todas disponíveis</option>
                </select>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p class="text-xs text-slate-500 dark:text-slate-400" id="quiz-available-info">Carregando...</p>
              <button onclick="startQuizSession()" class="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl text-sm transition shadow-sm">
                🚀 Iniciar Bateria / Simulado
              </button>
            </div>
          </div>

          <!-- Player Ativo -->
          <div id="quiz-runner-card" class="hidden bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 md:p-7 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div class="flex items-center gap-2">
                <span id="quiz-progress-badge" class="px-3 py-1 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 text-xs font-bold rounded-lg">Questão 1/10</span>
                <span id="quiz-mode-badge" class="px-2.5 py-1 bg-amber-100 dark:bg-slate-800 text-amber-800 dark:text-amber-400 text-xs font-semibold rounded-lg">Treino</span>
              </div>
              <div class="flex items-center gap-3">
                <span id="quiz-timer-badge" class="font-mono text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg">⏱️ 00:00</span>
                <button onclick="abortQuiz()" class="text-xs text-slate-400 hover:text-red-500 font-medium">Sair</button>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <span id="q-run-subject" class="text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">Matéria</span>
              <span id="q-run-pillar" class="text-xs font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-900/40 px-2.5 py-1 rounded-md">Pilar</span>
              <span id="q-run-source" class="text-xs text-slate-500 dark:text-slate-400"></span>
            </div>

            <p id="q-run-statement" class="text-base md:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed"></p>

            <div id="q-run-options" class="space-y-2.5"></div>

            <div id="q-run-explanation" class="hidden p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <p class="text-xs font-bold uppercase tracking-wider" id="q-run-feedback-title">Gabarito Comentado</p>
              <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" id="q-run-explanation-text"></p>
            </div>

            <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <button onclick="prevQuizQuestion()" id="btn-prev-q" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl transition">← Anterior</button>
              <div class="flex gap-2">
                <button onclick="nextQuizQuestion()" id="btn-next-q" class="px-5 py-2 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 text-sm font-bold rounded-xl transition">Próxima →</button>
                <button onclick="finishQuizSession()" id="btn-finish-q" class="hidden px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl transition">Finalizar & Salvar ✓</button>
              </div>
            </div>
          </div>

          <!-- Resultado Final -->
          <div id="quiz-result-card" class="hidden space-y-5">
            <div class="bg-slate-900 text-white rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800">
              <div>
                <p class="text-xs uppercase tracking-wider text-amber-400 font-bold">Resultado Final</p>
                <h3 class="text-2xl font-extrabold mt-1" id="result-score-title">0 de 0 acertos (0%)</h3>
                <p class="text-xs text-slate-300 mt-1" id="result-score-sub">Desempenho salvo automaticamente!</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="resetQuizUI()" class="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl text-sm transition">Novo Simulado</button>
                <button onclick="switchQuestoesSubtab('desempenho')" class="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl text-sm transition">Estatísticas</button>
              </div>
            </div>

            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-4">
              <h4 class="font-bold text-base text-slate-900 dark:text-white">📋 Gabarito Comentado da Bateria</h4>
              <div id="result-review-list" class="space-y-4"></div>
            </div>
          </div>
        </div>

        <!-- SUB-ABA 3B: DESEMPENHO & HISTÓRICO -->
        <div id="subtab-desempenho" class="hidden space-y-6">
          <!-- Desempenho por Pilar -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4" id="pillar-stats-row"></div>

          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <h3 class="font-bold text-base text-slate-900 dark:text-white mb-4">📊 Taxa de Acerto por Matéria</h3>
            <div id="subject-stats-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
          </div>

          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <h3 class="font-bold text-base text-slate-900 dark:text-white mb-4">🕒 Histórico Recente</h3>
            <div id="question-history-list" class="space-y-2.5"></div>
          </div>
        </div>
      </section>

      <!-- =================================== -->
      <!-- ABA 4: FLASHCARDS & CADERNO DE ERROS-->
      <!-- =================================== -->
      <section id="tab-flashcards" class="tab-section hidden space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">🃏 Flashcards & Caderno de Erros</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400">Memorize súmulas, prazos e conceitos-chave e elimine seus erros recorrentes.</p>
          </div>
          <button onclick="openModal('modal-add-flashcard')" class="px-4 py-2.5 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 text-sm font-bold rounded-xl hover:opacity-90 transition">
            + Novo Flashcard
          </button>
        </div>

        <!-- Flashcard Player -->
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Revisão Ativa</span>
              <select id="fc-filter-subject" onchange="resetFlashcardDeck()" class="border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs bg-white dark:bg-slate-800"></select>
            </div>
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400" id="fc-counter">1 / 16</span>
          </div>

          <div onclick="flipFlashcard()" class="cursor-pointer min-h-[200px] rounded-2xl bg-slate-900 dark:bg-slate-800 text-white p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-inner transition hover:ring-2 hover:ring-amber-500 select-none">
            <span id="fc-badge" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 mb-3">Matéria</span>
            <p id="fc-content" class="text-lg md:text-xl font-semibold leading-relaxed max-w-2xl"></p>
            <span id="fc-hint" class="text-[11px] text-slate-400 mt-5">👆 Toque no card para virar</span>
          </div>

          <div class="flex items-center justify-between gap-3">
            <button onclick="prevFlashcard()" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold">← Anterior</button>
            <div class="flex gap-2">
              <button onclick="flipFlashcard()" class="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-xl text-sm font-bold">Virar Card</button>
              <button onclick="nextFlashcard()" class="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded-xl text-sm font-semibold">Próximo →</button>
            </div>
          </div>
        </div>

        <!-- Caderno de Erros -->
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-bold text-lg text-slate-900 dark:text-white">🔥 Caderno de Erros Automático</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Toda questão errada nos simulados aparece aqui até você acertá-la em uma nova tentativa.</p>
            </div>
            <button onclick="startErrorQuiz()" class="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold rounded-xl transition">
              🎯 Refazer Erros Agora
            </button>
          </div>
          <div id="error-notebook-list" class="space-y-3"></div>
        </div>
      </section>

      <!-- =================================== -->
      <!-- ABA 5: MATÉRIAS, TRIPÉ & NOTAS      -->
      <!-- =================================== -->
      <section id="tab-materias" class="tab-section hidden space-y-6">
        <div>
          <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">📚 Matérias, Tripé & Caderno de Notas</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">Clique em "Anotações" para guardar artigos, súmulas ou resumos de cada disciplina.</p>
        </div>

        <div class="bg-slate-900 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-slate-800">
          <div class="text-sm">
            <span class="font-bold text-amber-400">Fontes Oficiais:</span>
            <span class="text-slate-300 ml-1">Mantenha a legislação e os informativos sempre atualizados.</span>
          </div>
          <div class="flex flex-wrap gap-2 text-xs">
            <a href="https://www4.planalto.gov.br/legislacao" target="_blank" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700">📜 Planalto (Lei Seca)</a>
            <a href="https://portal.stf.jus.br/informacoes/informativos.asp" target="_blank" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700">⚖️ Informativos STF</a>
            <a href="https://processo.stj.jus.br/jurisprudencia/externo/informativo/" target="_blank" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700">⚖️ Informativos STJ</a>
          </div>
        </div>

        <div id="subjects-hub-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
      </section>

      <!-- =================================== -->
      <!-- ABA 6: ALERTAS & BACKUP             -->
      <!-- =================================== -->
      <section id="tab-lembretes" class="tab-section hidden space-y-6">
        <div>
          <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">🔔 Notificações, Lembretes & Dados</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">Configure alarmes de estudo e faça backup completo do seu progresso.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-4">
            <h3 class="font-bold text-lg text-slate-900 dark:text-white">Status das Notificações</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300" id="notif-status-text">Verificando...</p>
            <div class="flex flex-wrap gap-2">
              <button onclick="requestNotificationPermission()" class="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white text-sm font-medium rounded-xl">Permitir Notificações</button>
              <button onclick="testNotification()" class="px-4 py-2 bg-amber-500 text-slate-900 text-sm font-bold rounded-xl">Testar Alerta</button>
            </div>
          </div>

          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-4">
            <h3 class="font-bold text-lg text-slate-900 dark:text-white">⏰ Lembretes Diários Fixos</h3>
            <form onsubmit="addCustomReminder(event)" class="flex gap-2">
              <input type="time" id="rem-time" required class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
              <input type="text" id="rem-text" placeholder="Ex: Ler Informativo STF/STJ" required class="flex-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
              <button type="submit" class="bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 px-4 py-2 rounded-xl text-sm font-bold">+</button>
            </form>
            <div id="custom-reminders-list" class="space-y-2"></div>
          </div>

          <div class="md:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 class="font-bold text-base text-slate-900 dark:text-white">💾 Backup & Restauração</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Exporta cronograma, questões próprias, flashcards, anotações e desempenho.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="exportData()" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-sm font-medium rounded-xl">Exportar (.json)</button>
              <label class="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-sm font-medium rounded-xl cursor-pointer">
                Importar (.json)
                <input type="file" accept=".json" onchange="importData(event)" class="hidden" />
              </label>
              <button onclick="resetToDefault()" class="px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium rounded-xl">Restaurar Padrão</button>
            </div>
          </div>
        </div>
      </section>

    </main>
  </div>

  <!-- Navegação Inferior Mobile -->
  <nav class="md:hidden fixed bottom-0 inset-x-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-around py-2 z-30 shadow-lg" id="mobile-nav">
    <button onclick="switchTab('hoje')" data-tab="hoje" class="mob-btn flex flex-col items-center text-[10px] font-semibold">
      <span class="text-base">📌</span>Hoje
    </button>
    <button onclick="switchTab('cronograma')" data-tab="cronograma" class="mob-btn flex flex-col items-center text-[10px] font-medium">
      <span class="text-base">📅</span>Semana
    </button>
    <button onclick="switchTab('questoes')" data-tab="questoes" class="mob-btn flex flex-col items-center text-[10px] font-medium">
      <span class="text-base">🎯</span>Simulados
    </button>
    <button onclick="switchTab('flashcards')" data-tab="flashcards" class="mob-btn flex flex-col items-center text-[10px] font-medium">
      <span class="text-base">🃏</span>Cards
    </button>
    <button onclick="switchTab('materias')" data-tab="materias" class="mob-btn flex flex-col items-center text-[10px] font-medium">
      <span class="text-base">📚</span>Matérias
    </button>
    <button onclick="switchTab('lembretes')" data-tab="lembretes" class="mob-btn flex flex-col items-center text-[10px] font-medium">
      <span class="text-base">🔔</span>Alertas
    </button>
  </nav>

  <!-- MODAL: NOVA TAREFA -->
  <div id="modal-task" class="fixed inset-0 bg-slate-900/60 hidden items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200 dark:border-slate-800">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg">Agendar Estudo / Simulado</h3>
        <button onclick="closeModal('modal-task')" class="text-slate-400 text-xl">&times;</button>
      </div>
      <form onsubmit="saveNewTask(event)" class="space-y-3">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Dia da Semana</label>
            <select id="task-day" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Horário (Alerta)</label>
            <input type="time" id="task-time" value="19:00" required class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-500 mb-1">Matéria</label>
          <select id="task-subject" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Modalidade</label>
            <select id="task-type" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm">
              <option value="Questões">Questões</option>
              <option value="Simulado">Simulado</option>
              <option value="Faculdade / Aula">Faculdade / Aula</option>
              <option value="Revisão">Revisão</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Meta</label>
            <input type="text" id="task-goal" placeholder="Ex: 30 questões" required class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          </div>
        </div>
        <div class="flex flex-wrap gap-3 text-sm pt-1">
          <label class="flex items-center gap-1.5"><input type="checkbox" id="task-doutrina" checked class="accent-amber-500"> 📖 Doutrina</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" id="task-juris" checked class="accent-amber-500"> ⚖️ Jurisprudência</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" id="task-lei" checked class="accent-amber-500"> 📜 Lei Seca</label>
        </div>
        <button type="submit" class="w-full bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 font-bold py-2.5 rounded-xl text-sm">Salvar no Cronograma</button>
      </form>
    </div>
  </div>

  <!-- MODAL: LANÇAR QUESTÕES EXTERNAS -->
  <div id="modal-question" class="fixed inset-0 bg-slate-900/60 hidden items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200 dark:border-slate-800">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg">Lançar Questões Externas</h3>
        <button onclick="closeModal('modal-question')" class="text-slate-400 text-xl">&times;</button>
      </div>
      <form onsubmit="saveQuestionLog(event)" class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-500 mb-1">Matéria</label>
          <select id="q-subject" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></select>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Tipo</label>
            <select id="q-type" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-2 py-2 text-sm">
              <option value="Questões">Questões</option>
              <option value="Simulado">Simulado</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Resolvidas</label>
            <input type="number" id="q-total" min="1" value="20" required class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Acertos</label>
            <input type="number" id="q-correct" min="0" value="15" required class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          </div>
        </div>
        <div class="flex flex-wrap gap-3 text-sm">
          <label class="flex items-center gap-1.5"><input type="checkbox" id="q-doutrina" class="accent-amber-500"> 📖 Doutrina</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" id="q-juris" checked class="accent-amber-500"> ⚖️ Jurisprudência</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" id="q-lei" checked class="accent-amber-500"> 📜 Lei Seca</label>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-500 mb-1">Anotação / Súmula / Artigo</label>
          <input type="text" id="q-notes" placeholder="Ex: Súmula 473 STF, Art. 186 CC" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
        </div>
        <button type="submit" class="w-full bg-amber-500 text-slate-900 font-bold py-2.5 rounded-xl text-sm">Registrar Desempenho</button>
      </form>
    </div>
  </div>

  <!-- MODAL: ADICIONAR QUESTÃO AO BANCO -->
  <div id="modal-add-bank" class="fixed inset-0 bg-slate-900/60 hidden items-center justify-center z-50 p-4 overflow-y-auto">
    <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 my-8 border border-slate-200 dark:border-slate-800">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg">+ Criar Questão no Banco</h3>
        <button onclick="closeModal('modal-add-bank')" class="text-slate-400 text-xl">&times;</button>
      </div>
      <form onsubmit="saveCustomBankQuestion(event)" class="space-y-3">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Matéria</label>
            <select id="bank-subject" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-500 mb-1">Enfoque (Tripé)</label>
            <select id="bank-pillar" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm">
              <option value="Legislação Vigente">📜 Legislação Vigente</option>
              <option value="Jurisprudência">⚖️ Jurisprudência</option>
              <option value="Doutrina">📖 Doutrina</option>
            </select>
          </div>
        </div>
        <textarea id="bank-statement" rows="3" required placeholder="Enunciado da questão..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></textarea>
        <div class="grid grid-cols-1 gap-2">
          <input type="text" id="bank-opt-0" required placeholder="Alternativa A" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          <input type="text" id="bank-opt-1" required placeholder="Alternativa B" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          <input type="text" id="bank-opt-2" required placeholder="Alternativa C" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
          <input type="text" id="bank-opt-3" required placeholder="Alternativa D" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <select id="bank-correct" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm">
            <option value="0">Correta: A</option>
            <option value="1">Correta: B</option>
            <option value="2">Correta: C</option>
            <option value="3">Correta: D</option>
          </select>
          <input type="text" id="bank-source" placeholder="Fonte (ex: FGV / Faculdade)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm" />
        </div>
        <textarea id="bank-explanation" rows="2" required placeholder="Gabarito comentado (artigo, súmula ou doutrina)..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></textarea>
        <button type="submit" class="w-full bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 font-bold py-2.5 rounded-xl text-sm">Salvar Questão</button>
      </form>
    </div>
  </div>

  <!-- MODAL: NOVO FLASHCARD -->
  <div id="modal-add-flashcard" class="fixed inset-0 bg-slate-900/60 hidden items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200 dark:border-slate-800">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg">+ Novo Flashcard</h3>
        <button onclick="closeModal('modal-add-flashcard')" class="text-slate-400 text-xl">&times;</button>
      </div>
      <form onsubmit="saveCustomFlashcard(event)" class="space-y-3">
        <select id="fc-new-subject" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></select>
        <textarea id="fc-new-front" rows="3" required placeholder="Frente (Pergunta, Súmula ou Artigo)..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></textarea>
        <textarea id="fc-new-back" rows="3" required placeholder="Verso (Resposta / Regra Vigente)..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 text-sm"></textarea>
        <button type="submit" class="w-full bg-amber-500 text-slate-900 font-bold py-2.5 rounded-xl text-sm">Criar Flashcard</button>
      </form>
    </div>
  </div>

  <!-- MODAL: ANOTAÇÕES DA MATÉRIA -->
  <div id="modal-subject-notes" class="fixed inset-0 bg-slate-900/60 hidden items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 border border-slate-200 dark:border-slate-800">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-lg" id="notes-modal-title">Anotações</h3>
        <button onclick="closeModal('modal-subject-notes')" class="text-slate-400 text-xl">&times;</button>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400">Anote artigos-chave, súmulas vinculantes, temas repetitivos e pontos de prova.</p>
      <textarea id="subject-notes-textarea" rows="7" placeholder="Ex: Art. 5º CF, Súmula 473 STF, prazos..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl px-3 py-2.5 text-sm leading-relaxed"></textarea>
      <button onclick="saveSubjectNotes()" class="w-full bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 font-bold py-2.5 rounded-xl text-sm">Salvar Anotações</button>
    </div>
  </div>

  <script>
    // ==========================================
    // 1. BASE DE DADOS: 16 MATÉRIAS, 50 QUESTÕES & 16 FLASHCARDS
    // ==========================================
    const SUBJECTS = [
      "Direito Civil",
      "Processo Civil",
      "Direito Constitucional",
      "Direito Penal",
      "Processo Penal",
      "Direito Administrativo",
      "Direito do Consumidor",
      "Direito Empresarial",
      "Direito Eleitoral",
      "Direitos Humanos",
      "Filosofia do Direito",
      "Direito do Trabalho",
      "Processo do Trabalho",
      "Direito Previdenciário",
      "Informativos dos Tribunais Superiores",
      "Língua Portuguesa Brasileira"
    ];

    const BUILT_IN_QUESTIONS = [
      // 1. Direito Civil (3 pilares)
      { id: "dc1", subject: "Direito Civil", pillar: "Legislação Vigente", source: "Código Civil (Art. 927)", statement: "Quanto à responsabilidade civil objetiva prevista no parágrafo único do art. 927 do Código Civil, haverá obrigação de reparar o dano, independentemente de culpa:", options: ["Somente quando o agente praticar ato ilícito doloso contra o patrimônio alheio.", "Nos casos especificados em lei, ou quando a atividade normalmente desenvolvida pelo autor do dano implicar, por sua natureza, risco para os direitos de outrem.", "Apenas nas relações de consumo envolvendo fornecimento de produtos defeituosos.", "Exclusivamente quando o causador do dano for pessoa jurídica de direito público."], correct: 1, explanation: "Art. 927, parágrafo único, CC: consagra a cláusula geral da responsabilidade objetiva fundada na teoria do risco da atividade." },
      { id: "dc2", subject: "Direito Civil", pillar: "Doutrina", source: "Código Civil (Art. 178)", statement: "Na doutrina civilista sobre os defeitos do negócio jurídico, o prazo decadencial para pleitear a anulação do negócio celebrado sob erro, dolo ou coação é de:", options: ["2 anos, contado da data em que o agente atingiu a maioridade.", "3 anos, sendo imprescritível nos casos de coação moral.", "4 anos, contado no caso de coação do dia em que ela cessar, e nos de erro ou dolo do dia em que se realizou o negócio jurídico.", "5 anos, tratando-se de nulidade absoluta reconhecível de ofício."], correct: 2, explanation: "Art. 178 do Código Civil: prazo decadencial de 4 anos (inciso I para coação; inciso II para erro, dolo, fraude contra credores, estado de perigo ou lesão)." },
      { id: "dc3", subject: "Direito Civil", pillar: "Jurisprudência", source: "STF - Tema 809", statement: "Ao julgar a equiparação sucessória entre cônjuge e companheiro (Tema 809 de Repercussão Geral), o STF decidiu ser inconstitucional a distinção de regimes prevista no art. 1.790 do CC, aplicando-se à sucessão do companheiro:", options: ["As mesmas regras sucessórias previstas no art. 1.829 do Código Civil para o cônjuge.", "Apenas a meação dos bens adquiridos onerosamente, sem direito à herança.", "Metade da cota que caberia ao cônjuge casado no regime de comunhão parcial.", "A exclusão total caso o de cujus tenha deixado descendentes."], correct: 0, explanation: "Tema 809/STF: 'É inconstitucional a distinção de regimes sucessórios entre cônjuges e companheiros prevista no art. 1.790 do CC/2002, devendo ser aplicado, tanto nas hipóteses de casamento quanto nas de união estável, o regime do art. 1.829 do CC/2002'." },

      // 2. Processo Civil (3 pilares)
      { id: "pc1", subject: "Processo Civil", pillar: "Legislação Vigente", source: "CPC (Art. 304)", statement: "Concedida a tutela antecipada requerida em caráter antecedente, ela se tornará estável se:", options: ["Não for interposto o respectivo recurso contra a decisão que a concedeu, extinguindo-se o processo sem formação de coisa julgada material.", "O réu apresentar contestação em 15 dias, formando coisa julgada imediata.", "O autor não aditar a petição inicial em 30 dias.", "Houver concordância do MP, impedindo qualquer ação revisional futura."], correct: 0, explanation: "Art. 304 do CPC: estabiliza-se se não houver recurso (agravo de instrumento), extinguindo o processo sem formar coisa julgada (§ 6º), cabendo ação revisional em 2 anos (§ 5º)." },
      { id: "pc2", subject: "Processo Civil", pillar: "Jurisprudência", source: "STJ - Tema 1.296 / Súmula 410", statement: "Segundo a Súmula 410 e o Tema Repetitivo 1.296 do STJ, a cobrança de multa diária (astreintes) pelo descumprimento de obrigação de fazer ou não fazer:", options: ["Independe de intimação do devedor.", "Exige a prévia intimação pessoal do devedor para cumprimento da obrigação.", "Só é cabível após o trânsito em julgado da sentença.", "É limitada ao teto do valor da causa."], correct: 1, explanation: "Súmula 410/STJ e Tema 1.296/STJ (Corte Especial, 2026): a cobrança das astreintes exige a prévia intimação pessoal do devedor." },
      { id: "pc3", subject: "Processo Civil", pillar: "Doutrina", source: "CPC (Arts. 4º e 6º)", statement: "Na sistemática doutrinária do CPC/2015, o modelo cooperativo de processo e o princípio da primazia da decisão de mérito determinam que:", options: ["O juiz deve extinguir imediatamente o processo diante de qualquer vício sanável.", "Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razoável, decisão de mérito justa e efetiva.", "As partes não podem celebrar negócios jurídicos processuais.", "A decisão surpresa é permitida sem oitiva prévia das partes em questões de ordem pública."], correct: 1, explanation: "Arts. 4º, 6º e 10 do CPC/2015: consagram o princípio da primazia da resolução de mérito, o modelo cooperativo de processo e a vedação à decisão surpresa." },

      // 3. Direito Constitucional (3 pilares)
      { id: "co1", subject: "Direito Constitucional", pillar: "Legislação Vigente", source: "CF/88 e Lei 9.882/99", statement: "Sobre a Arguição de Descumprimento de Preceito Fundamental (ADPF), é correto afirmar que:", options: ["Não pode ter por objeto leis municipais nem direito pré-constitucional.", "Possui caráter subsidiário, cabendo apenas quando não houver outro meio eficaz de sanar a lesividade.", "Pode ser ajuizada por qualquer cidadão eleitor.", "Possui apenas eficácia inter partes."], correct: 1, explanation: "Art. 4º, § 1º, Lei 9.882/99: subsidiariedade da ADPF. Cabe inclusive contra lei municipal e direito pré-constitucional." },
      { id: "co2", subject: "Direito Constitucional", pillar: "Jurisprudência", source: "STF - Súmula Vinculante 11", statement: "Nos termos da Súmula Vinculante 11 do STF, o uso de algemas:", options: ["É obrigatório para todo preso em flagrante.", "Só é lícito em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, justificada a excepcionalidade por escrito.", "Depende sempre de mandado judicial prévio, mesmo em flagrante violento.", "Não gera nulidade caso falte justificativa escrita."], correct: 1, explanation: "Súmula Vinculante 11/STF: uso excepcional, exigindo resistência ou fundado receio de fuga/perigo e justificativa por escrito, sob pena de responsabilidade e nulidade." },
      { id: "co3", subject: "Direito Constitucional", pillar: "Doutrina", source: "José Afonso da Silva", statement: "Segundo a clássica classificação doutrinária de José Afonso da Silva sobre a aplicabilidade das normas constitucionais, normas de eficácia CONTIDA são aquelas que:", options: ["Não produzem nenhum efeito antes da edição de lei integrativa.", "Têm aplicabilidade direta e imediata, mas o legislador infraconstitucional pode restringir ou reduzir seu alcance.", "Não podem sofrer qualquer restrição por lei ordinária.", "Dependem de emenda constitucional para entrar em vigor."], correct: 1, explanation: "Normas de eficácia contida (ou restringível) têm aplicabilidade direta, imediata e integral enquanto não sobrevier lei que restrinja seu alcance (ex: art. 5º, XIII, CF — liberdade profissional)." },

      // 4. Direito Penal (3 pilares)
      { id: "dp1", subject: "Direito Penal", pillar: "Doutrina", source: "CP (Art. 20)", statement: "Na teoria do crime, o erro sobre elemento constitutivo do tipo legal de crime (erro de tipo essencial):", options: ["Exclui sempre o dolo, mas permite a punição por crime culposo, se previsto em lei e evitável.", "Exclui apenas a culpabilidade, mantendo o dolo.", "Não gera consequência jurídica.", "Apenas atenua a pena na segunda fase da dosimetria."], correct: 0, explanation: "Art. 20, caput, CP: erro de tipo exclui sempre o dolo; se vencível (evitável), pune-se por culpa, se houver previsão legal." },
      { id: "dp2", subject: "Direito Penal", pillar: "Jurisprudência", source: "STJ - Temas 1.154 e 1.241", statement: "Segundo o STJ (Temas 1.154 e 1.241), no tráfico privilegiado (art. 33, § 4º, Lei 11.343/06), a expressiva quantidade de droga apreendida:", options: ["Nunca pode afastar a minorante.", "Pode, por si só, afastar a causa de diminuição de pena se incompatível com a condição de pequeno ou eventual traficante.", "Obriga a redução máxima de 2/3.", "Desclassifica o delito para porte para consumo próprio."], correct: 1, explanation: "STJ (2026): a expressiva quantidade de droga apreendida pode afastar a minorante do tráfico privilegiado quando incompatível com pequeno/eventual traficante." },
      { id: "dp3", subject: "Direito Penal", pillar: "Legislação Vigente", source: "CP (Art. 15)", statement: "De acordo com o art. 15 do Código Penal, o agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza (desistência voluntária e arrependimento eficaz):", options: ["Responde pelo crime tentado com redução obrigatória de 2/3.", "Só responde pelos atos já praticados.", "Fica isento de pena inclusive pelos atos anteriores.", "Responde pelo crime consumado atenuado."], correct: 1, explanation: "Art. 15 do CP ('Ponte de Ouro'): na desistência voluntária e no arrependimento eficaz, o agente só responde pelos atos já praticados." },

      // 5. Processo Penal (3 pilares)
      { id: "pp1", subject: "Processo Penal", pillar: "Legislação Vigente", source: "CPP (Art. 28-A)", statement: "Para a propositura do Acordo de Não Persecução Penal (ANPP, art. 28-A do CPP), exige-se:", options: ["Crime com violência ou grave ameaça e pena máxima inferior a 4 anos.", "Não ser caso de arquivamento, confissão formal e circunstancial, infração sem violência ou grave ameaça e pena mínima inferior a 4 anos.", "Apenas primariedade do réu, dispensada confissão.", "Solicitação obrigatória do juiz de ofício."], correct: 1, explanation: "Art. 28-A do CPP: não ser caso de arquivamento + confissão formal e circunstancial + crime sem violência/grave ameaça + pena mínima inferior a 4 anos." },
      { id: "pp2", subject: "Processo Penal", pillar: "Jurisprudência", source: "CPP (Art. 311) e STF", statement: "Pela estrutura acusatória e redação vigente do art. 311 do CPP, a prisão preventiva:", options: ["Pode ser decretada de ofício pelo juiz na ação penal.", "Não pode ser decretada de ofício pelo juiz em nenhuma fase, exigindo requerimento do MP, querelante, assistente ou representação policial.", "Pode ser decretada pelo delegado de polícia.", "Independe de fundamentação concreta em crimes hediondos."], correct: 1, explanation: "Art. 311 CPP e jurisprudência do STF/STJ: vedada a decretação de prisão preventiva de ofício pelo juiz tanto no inquérito quanto no processo." },
      { id: "pp3", subject: "Processo Penal", pillar: "Doutrina", source: "CF/88 (Art. 5º, LXIII)", statement: "Na doutrina processual penal, o princípio 'nemo tenetur se detegere' assegura ao investigado ou acusado:", options: ["A obrigação de fornecer padrão gráfico e material genético contra a sua vontade.", "O direito ao silêncio e à não autoincriminação, não podendo seu silêncio ser interpretado em prejuízo da defesa.", "O direito de mentir sobre sua qualificação pessoal (nome e identidade).", "A dispensa de comparecimento em qualquer audiência judicial."], correct: 1, explanation: "Art. 5º, LXIII, CF e art. 186, parágrafo único, CPP: ninguém é obrigado a produzir prova contra si mesmo. O silêncio não importa confissão nem prejudica a defesa (mas mentir sobre a identidade configura falsa identidade, Súmula 522/STJ)." },

      // 6. Direito Administrativo (3 pilares)
      { id: "da1", subject: "Direito Administrativo", pillar: "Legislação Vigente", source: "Lei 14.133/2021 (Art. 28)", statement: "Na Nova Lei de Licitações (Lei nº 14.133/2021), são modalidades de licitação vigentes:", options: ["Pregão, concorrência, tomada de preços e convite.", "Pregão, concorrência, concurso, leilão e diálogo competitivo.", "Concorrência, convite e credenciamento.", "Leilão, diálogo competitivo e registro de preços."], correct: 1, explanation: "Art. 28 da Lei 14.133/21: pregão, concorrência, concurso, leilão e diálogo competitivo (tomada de preços e convite foram extintas)." },
      { id: "da2", subject: "Direito Administrativo", pillar: "Jurisprudência", source: "STF - Súmula 473", statement: "Conforme a Súmula 473 do STF sobre autotutela administrativa, a Administração Pública:", options: ["Só anula atos ilegais via ação judicial.", "Pode anular seus próprios atos quando ilegais, e revogá-los por conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada a apreciação judicial.", "Revoga atos ilegais com efeito ex tunc.", "Dispensa contraditório mesmo afetando terceiros."], correct: 1, explanation: "Súmula 473/STF: anulação por ilegalidade (ex tunc) e revogação por conveniência/oportunidade (ex nunc), respeitados direitos adquiridos." },
      { id: "da3", subject: "Direito Administrativo", pillar: "Doutrina", source: "Atributos do Ato Administrativo", statement: "Sobre os atributos dos atos administrativos (Presunção de legitimidade, Imperatividade, Tipicidade e Autoexecutoriedade), é correto afirmar que:", options: ["Todos os atos administrativos possuem imperatividade e autoexecutoriedade, inclusive uma certidão de tempo de serviço.", "A presunção de legitimidade é absoluta (jure et de jure), não admitindo prova em contrário.", "A imperatividade e a autoexecutoriedade não estão presentes em todos os atos administrativos (ex: atos enunciativos e negociais não têm imperatividade).", "A autoexecutoriedade impede o controle posterior do ato pelo Poder Judiciário."], correct: 2, explanation: "Presunção de legitimidade é relativa (juris tantum) e está em todos os atos; já a imperatividade (não existe em atos enunciativos/negociais) e a autoexecutoriedade (exige previsão legal ou urgência, ex: cobrança de multa não paga exige execução judicial) não estão em todos os atos." },

      // 7. Direito do Consumidor (3 pilares)
      { id: "con1", subject: "Direito do Consumidor", pillar: "Legislação Vigente", source: "CDC (Art. 26)", statement: "Segundo o CDC, o direito de reclamar pelos vícios aparentes ou de fácil constatação caduca em:", options: ["30 dias para serviços e produtos não duráveis, e 90 dias para serviços e produtos duráveis.", "5 anos para qualquer produto.", "60 dias para não duráveis e 180 dias para duráveis.", "15 dias a contar da nota fiscal."], correct: 0, explanation: "Art. 26, I e II, CDC: decadência em 30 dias (não duráveis) e 90 dias (duráveis)." },
      { id: "con2", subject: "Direito do Consumidor", pillar: "Jurisprudência", source: "STJ - Tema 929", statement: "Conforme o Tema 929 do STJ, a repetição em dobro do indébito (art. 42, parágrafo único, CDC):", options: ["Exige prova de má-fé subjetiva (dolo).", "Independe da natureza do elemento volitivo do fornecedor, bastando cobrança indevida contrária à boa-fé objetiva, salvo engano justificável.", "Só vale para contratos bancários.", "Foi afastada pelo STF."], correct: 1, explanation: "Tema 929/STJ: independe de má-fé, bastando conduta contrária à boa-fé objetiva (salvo engano justificável)." },
      { id: "con3", subject: "Direito do Consumidor", pillar: "Doutrina", source: "CDC (Art. 2º) e STJ", statement: "Na doutrina e jurisprudência do STJ sobre o conceito de consumidor (art. 2º do CDC), a chamada 'Teoria Finalista Mitigada (ou Aprofundada)' permite que:", options: ["Qualquer grande multinacional seja tratada como consumidora mesmo revendendo o insumo.", "Pessoa jurídica ou profissional que adquire bem para sua atividade seja excepcionalmente equiparado a consumidor, desde que comprovada sua vulnerabilidade técnica, jurídica ou fática no caso concreto.", "Apenas pessoas físicas de baixa renda utilizem o CDC.", "Fornecedores sejam protegidos contra consumidores inadimplentes pelo CDC."], correct: 1, explanation: "Pela Teoria Finalista Aprofundada/Mitigada adotada pelo STJ, admite-se excepcionalmente a aplicação do CDC à pessoa jurídica/profissional que não seja destinatário final fático absoluto, quando demonstrada sua vulnerabilidade diante do fornecedor." },

      // 8. Direito Empresarial (3 pilares)
      { id: "emp1", subject: "Direito Empresarial", pillar: "Legislação Vigente", source: "Lei 11.101/2005 (Art. 6º)", statement: "Na Recuperação Judicial, o prazo de suspensão das ações e execuções contra o devedor (stay period) é de:", options: ["90 dias improrrogáveis.", "180 dias, prorrogável por igual período uma única vez, em caráter excepcional, se o devedor não tiver concorrido para a demora.", "360 dias renováveis automaticamente.", "180 dias incluindo execuções fiscais."], correct: 1, explanation: "Art. 6º, § 4º, Lei 11.101/05: 180 dias prorrogáveis uma única vez por igual período em caráter excepcional." },
      { id: "emp2", subject: "Direito Empresarial", pillar: "Doutrina", source: "Direito Cambiário", statement: "O princípio cambiário segundo o qual o possuidor de boa-fé exercita direito próprio, livre de defesas pessoais contra portadores anteriores, é o da:", options: ["Cartularidade.", "Autonomia (subprincípio da inoponibilidade das exceções pessoais).", "Tipicidade societária.", "Relatividade contratual."], correct: 1, explanation: "Princípio da autonomia (art. 916 CC e art. 17 LUG): inoponibilidade das exceções pessoais a terceiros de boa-fé." },
      { id: "emp3", subject: "Direito Empresarial", pillar: "Jurisprudência", source: "CC (Art. 50) e STJ", statement: "Pela Teoria Maior da desconsideração da personalidade jurídica (art. 50 do Código Civil), consolidada na jurisprudência do STJ, para atingir bens pessoais dos sócios:", options: ["Basta a comprovação de insolvência ou mero encerramento irregular sem bens penhoráveis.", "Exige-se a demonstração de abuso da personalidade jurídica, caracterizado pelo desvio de finalidade ou pela confusão patrimonial.", "É dispensada a instauração de incidente processual e o contraditório.", "Aplica-se automaticamente a sócios minoritários sem poder de gestão em qualquer dívida civil."], correct: 1, explanation: "Art. 50 CC e jurisprudência pacífica do STJ: o mero inadimplemento ou encerramento sem bens não autoriza a desconsideração na seara civil/empresarial (Teoria Maior); exige-se prova de desvio de finalidade ou confusão patrimonial." },

      // 9. Direito Eleitoral (3 pilares)
      { id: "el1", subject: "Direito Eleitoral", pillar: "Legislação Vigente", source: "CF/88 (Art. 16)", statement: "Sobre o princípio da anualidade eleitoral (art. 16 da CF):", options: ["A lei eleitoral entra em vigor 1 ano após publicada.", "A lei que alterar o processo eleitoral entra em vigor na data de sua publicação, não se aplicando à eleição que ocorra até 1 ano da sua vigência.", "Vale apenas para resoluções do TSE.", "Permite mudança de regras eleitorais 6 meses antes do pleito."], correct: 1, explanation: "Art. 16 CF: entra em vigor na publicação, mas não se aplica à eleição que ocorra até 1 ano da vigência." },
      { id: "el2", subject: "Direito Eleitoral", pillar: "Jurisprudência", source: "STF - Súmula Vinculante 18", statement: "Segundo a Súmula Vinculante 18 do STF, a dissolução da sociedade ou do vínculo conjugal no curso do mandato:", options: ["Afasta a inelegibilidade reflexa.", "Não afasta a inelegibilidade prevista no § 7º do art. 14 da Constituição Federal.", "Só mantém a inelegibilidade se houver filhos.", "Aplica-se apenas a prefeitos."], correct: 1, explanation: "SV 18/STF: a dissolução do vínculo conjugal no curso do mandato não afasta a inelegibilidade reflexa do art. 14, § 7º, CF." },
      { id: "el3", subject: "Direito Eleitoral", pillar: "Doutrina", source: "CF/88 (Art. 14, § 3º, VI)", statement: "Quanto à capacidade eleitoral passiva (condições de elegibilidade), as idades mínimas constitucionais exigidas para Presidente da República, Governador, Prefeito e Vereador são, respectivamente:", options: ["35, 30, 21 e 18 anos.", "35, 35, 21 e 21 anos.", "30, 30, 21 e 18 anos.", "35, 30, 18 e 18 anos."], correct: 0, explanation: "Art. 14, § 3º, VI, CF: 35 anos (Presidente, Vice e Senador); 30 anos (Governador e Vice); 21 anos (Deputado Federal, Estadual/Distrital, Prefeito, Vice e Juiz de paz); 18 anos (Vereador)." },

      // 10. Direitos Humanos (3 pilares)
      { id: "dh1", subject: "Direitos Humanos", pillar: "Jurisprudência", source: "STF - RE 466.343", statement: "Os tratados internacionais de direitos humanos NÃO aprovados pelo rito do art. 5º, § 3º, da CF possuem status hierárquico:", options: ["De lei ordinária.", "Supraconstitucional.", "Supralegal, abaixo da CF e acima das leis infraconstitucionais.", "Meramente programático."], correct: 2, explanation: "RE 466.343/STF: tratados de direitos humanos sem rito de emenda têm status supralegal (paralisam leis ordinárias contrárias)." },
      { id: "dh2", subject: "Direitos Humanos", pillar: "Doutrina", source: "Convenção Americana (Art. 61)", statement: "No Sistema Interamericano de Direitos Humanos, quem pode submeter um caso contencioso diretamente à Corte Interamericana?", options: ["Qualquer cidadão vítima.", "Apenas os Estados-Partes e a Comissão Interamericana de Direitos Humanos (CIDH).", "O Ministério Público estadual.", "Qualquer ONG internacional."], correct: 1, explanation: "Art. 61.1 do Pacto de São José: somente Estados-Partes e a Comissão (CIDH) podem submeter casos à Corte." },
      { id: "dh3", subject: "Direitos Humanos", pillar: "Legislação Vigente", source: "Pacto de São José e SV 25/STF", statement: "Em conformidade com o Pacto de São José da Costa Rica (art. 7.7) e a Súmula Vinculante 25 do STF, sobre a prisão civil por dívida no Brasil:", options: ["É lícita a prisão civil do depositário infiel e do devedor de alimentos.", "É ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito, subsistindo apenas a prisão por inadimplemento voluntário e inescusável de obrigação alimentícia.", "É proibida qualquer modalidade de prisão civil, inclusive por pensão alimentícia.", "É permitida a prisão civil por dívida fiscal superior a 100 salários mínimos."], correct: 1, explanation: "Súmula Vinculante 25/STF + Art. 7.7 da Convenção Americana: é ilícita a prisão civil de depositário infiel (a única prisão civil admitida no ordenamento brasileiro é a do devedor de alimentos)." },

      // 11. Filosofia do Direito (3 pilares)
      { id: "fd1", subject: "Filosofia do Direito", pillar: "Doutrina", source: "Hans Kelsen", statement: "Na 'Teoria Pura do Direito' de Hans Kelsen, o fundamento último de validade lógico-transcendental de todo o ordenamento jurídico é:", options: ["O Direito Natural.", "A Norma Fundamental (Grundnorm).", "A regra de reconhecimento de Hart.", "A moralidade crítica."], correct: 1, explanation: "Para Kelsen, a Norma Fundamental Pressuposta (Grundnorm) é o fundamento último de validade da primeira Constituição histórica." },
      { id: "fd2", subject: "Filosofia do Direito", pillar: "Jurisprudência", source: "Robert Alexy e STF", statement: "Amplamente utilizada pela jurisprudência do STF na colisão entre direitos fundamentais, a teoria da ponderação de Robert Alexy propõe a aplicação da máxima da proporcionalidade em três subprincípios sucessivos, quais sejam:", options: ["Legalidade, anterioridade e tipicidade.", "Adequação, necessidade e proporcionalidade em sentido estrito.", "Isonomia, impessoalidade e moralidade.", "Subsunção, analogia e equidade."], correct: 1, explanation: "Segundo Robert Alexy (recepcionado pelo STF), a proporcionalidade desdobra-se em: adequação (meio idôneo), necessidade (meio menos gravoso) e proporcionalidade em sentido estrito (custo-benefício / ponderação entre os pesos dos princípios)." },
      { id: "fd3", subject: "Filosofia do Direito", pillar: "Legislação Vigente", source: "LINDB (Arts. 5º e 20)", statement: "Positivando critérios filosóficos de hermenêutica e consequencialismo na legislação brasileira vigente, a LINDB (Decreto-Lei 4.657/1942, arts. 5º e 20) estabelece que:", options: ["O juiz deve aplicar a lei de forma puramente literal, ignorando fins sociais.", "Na aplicação da lei, o juiz atenderá aos fins sociais e às exigências do bem comum, e nas esferas administrativa, controladora e judicial não se decidirá com base em valores jurídicos abstratos sem considerar as consequências práticas da decisão.", "O magistrado pode deixar de decidir alegando lacuna ou obscuridade na lei.", "As decisões baseadas em princípios abstratos dispensam motivação sobre alternativas possíveis."], correct: 1, explanation: "Arts. 5º e 20 da LINDB (este incluído pela Lei 13.655/2018): consagram a interpretação teleológica (fins sociais/bem comum) e o consequencialismo jurídico." },

      // 12. Direito do Trabalho (3 pilares)
      { id: "dt1", subject: "Direito do Trabalho", pillar: "Legislação Vigente", source: "CF/88 (Art. 7º, XXIX)", statement: "A prescrição dos créditos resultantes das relações de trabalho urbano e rural ocorre em:", options: ["5 anos após a saída, sem limite.", "5 anos durante a relação, até o limite de 2 anos após a extinção do contrato de trabalho.", "2 anos durante o contrato e 5 após a saída.", "10 anos após o término do contrato."], correct: 1, explanation: "Art. 7º, XXIX, CF e art. 11 CLT: prescrição quinquenal (5 anos) até o limite de 2 anos (bienal) após a extinção do contrato." },
      { id: "dt2", subject: "Direito do Trabalho", pillar: "Doutrina", source: "Princípios do Direito do Trabalho", statement: "Na doutrina juslaboral, o princípio segundo o qual, havendo divergência entre o que ocorre na prática cotidiana da prestação de serviços e o que consta nos documentos formais (ex: contrato de prestação de serviços mascarando vínculo de emprego), deve prevalecer a verdade dos fatos, denomina-se:", options: ["Princípio da irrenunciabilidade absoluta das formas.", "Princípio da primazia da realidade sobre a forma.", "Princípio da autonomia da vontade plena.", "Princípio da intangibilidade formal."], correct: 1, explanation: "Princípio da Primazia da Realidade sobre a Forma (Américo Plá Rodriguez): no Direito do Trabalho, os fatos reais prevalecem sobre os ajustes formais ou rótulos contratuais (art. 9º da CLT)." },
      { id: "dt3", subject: "Direito do Trabalho", pillar: "Jurisprudência", source: "TST - Súmula 443", statement: "De acordo com a Súmula 443 do Tribunal Superior do Trabalho, presume-se discriminatória a despedida de empregado:", options: ["Com mais de 5 anos de empresa, independentemente de doença.", "Portador do vírus HIV ou de outra doença grave que suscite estigma ou preconceito, sendo inválido o ato e tendo o empregado direito à reintegração no emprego.", "Que faltou injustificadamente por mais de 30 dias seguidos.", "Durante o período do contrato de experiência."], correct: 1, explanation: "Súmula 443/TST: presume-se discriminatória a despedida de empregado portador do vírus HIV ou de outra doença grave que suscite estigma ou preconceito, assegurando o direito à reintegração." },

      // 13. Processo do Trabalho (3 pilares)
      { id: "pt1", subject: "Processo do Trabalho", pillar: "Legislação Vigente", source: "CLT (Arts. 775 e 895)", statement: "Na CLT vigente, os prazos processuais trabalhistas são contados:", options: ["Em dias corridos, sendo 15 dias para Recurso Ordinário.", "Em dias úteis, com exclusão do dia do começo e inclusão do dia do vencimento, sendo 8 dias para Recurso Ordinário.", "Em dias úteis apenas para a Fazenda Pública.", "Em horas a partir da audiência."], correct: 1, explanation: "Arts. 775 e 895 CLT: prazos em dias úteis e prazo de 8 dias para Recurso Ordinário." },
      { id: "pt2", subject: "Processo do Trabalho", pillar: "Jurisprudência", source: "STF - ADI 5766", statement: "Na ADI 5766, o STF declarou inconstitucional:", options: ["A existência de honorários advocatícios na Justiça do Trabalho.", "A cobrança de honorários periciais e advocatícios sucumbenciais sobre créditos obtidos pelo beneficiário da justiça gratuita.", "A concessão de justiça gratuita a sindicatos.", "O depósito recursal em dobro para microempresas."], correct: 1, explanation: "ADI 5766/STF: inconstitucional descontar honorários periciais e sucumbenciais dos créditos obtidos por beneficiário da justiça gratuita." },
      { id: "pt3", subject: "Processo do Trabalho", pillar: "Doutrina", source: "CLT (Art. 791) e Súmula 425/TST", statement: "Sobre o 'jus postulandi' das partes na Justiça do Trabalho (art. 791 da CLT e Súmula 425 do TST), é correto afirmar que:", options: ["Permite à parte atuar sem advogado inclusive em recursos ao TST e ações rescisórias.", "Limita-se às Varas do Trabalho e aos Tribunais Regionais do Trabalho, não alcançando a ação rescisória, a ação cautelar, o mandado de segurança e os recursos de competência do TST.", "Foi totalmente revogado pela Constituição Federal de 1988.", "É permitido apenas para o empregador."], correct: 1, explanation: "Súmula 425/TST: o jus postulandi das partes (art. 791 CLT) limita-se às Varas do Trabalho e aos TRTs, não alcançando ação rescisória, cautelar, mandado de segurança e recursos ao TST." },

      // 14. Direito Previdenciário (3 pilares)
      { id: "prev1", subject: "Direito Previdenciário", pillar: "Jurisprudência", source: "STF - Tema 1.102 / ADIs 2.110 e 2.111", statement: "No julgamento definitivo da 'Revisão da Vida Toda' (ADIs 2.110 e 2.111 e Tema 1.102/STF, encerrado em 2026), o STF decidiu que:", options: ["O segurado pode escolher livremente a regra definitiva do art. 29 da Lei 8.213/91.", "A regra de transição do art. 3º da Lei nº 9.876/1999 é obrigatória, não podendo o segurado optar pelo cálculo mais benéfico.", "Apenas trabalhadores rurais têm direito à revisão.", "Todos os valores recebidos por decisão judicial até 2024 devem ser devolvidos."], correct: 1, explanation: "STF (Tema 1.102 / ADIs 2.110 e 2.111, encerrado em 2026): a regra de transição da Lei 9.876/99 é cogente (obrigatória), afastando a revisão da vida toda." },
      { id: "prev2", subject: "Direito Previdenciário", pillar: "Legislação Vigente", source: "Lei 8.213/91 (Art. 26)", statement: "Nos termos da Lei nº 8.213/1991, qual benefício do RGPS INDEPENDE de carência?", options: ["Aposentadoria programada urbana.", "Auxílio por incapacidade temporária por doença comum não grave.", "Pensão por morte, salário-família e salário-maternidade para a segurada empregada.", "Salário-maternidade para a contribuinte individual."], correct: 2, explanation: "Art. 26 da Lei 8.213/91: independem de carência pensão por morte, salário-família, auxílio-acidente e salário-maternidade para empregada, avulsa e doméstica." },
      { id: "prev3", subject: "Direito Previdenciário", pillar: "Doutrina", source: "CF/88 (Art. 194, parágrafo único)", statement: "Nos termos do art. 194, parágrafo único, da Constituição Federal, a gestão administrativa da Seguridade Social possui caráter democrático e descentralizado, mediante gestão:", options: ["Unilateral do Ministério da Fazenda.", "Bipartite, composta apenas por União e Estados.", "Quadripartite, com participação dos trabalhadores, dos empregadores, dos aposentados e do Governo nos órgãos colegiados.", "Tripartite, excluindo os aposentados das decisões."], correct: 2, explanation: "Art. 194, parágrafo único, VII, CF/88: caráter democrático e descentralizado da administração, mediante gestão quadripartite (trabalhadores, empregadores, aposentados e Governo)." },

      // 15. Informativos dos Tribunais Superiores (3 pilares)
      { id: "inf1", subject: "Informativos dos Tribunais Superiores", pillar: "Jurisprudência", source: "STJ - Tema 1.157 (2026)", statement: "Em tese repetitiva fixada em 2026 (Tema 1.157), a Primeira Seção do STJ decidiu que o INSS:", options: ["Não pode cancelar administrativamente benefício por incapacidade concedido judicialmente.", "Pode cancelar administrativamente benefícios por incapacidade concedidos por decisão judicial transitada em julgado, sem necessidade de propor ação revisional.", "Só pode revisar após 10 anos.", "Depende de autorização do MPF."], correct: 1, explanation: "Tema 1.157/STJ (2026): o INSS pode cancelar na via administrativa benefício por incapacidade concedido judicialmente após constatar recuperação em perícia, sem ação revisional." },
      { id: "inf2", subject: "Informativos dos Tribunais Superiores", pillar: "Jurisprudência", source: "STJ - Tema 1.295 (2026)", statement: "Conforme o Tema 1.295 do STJ (2026), quanto ao tratamento de pacientes com Transtorno do Espectro Autista (TEA) por planos de saúde:", options: ["É válida a limitação a 40 sessões anuais.", "É abusiva a limitação da quantidade de sessões de terapia multidisciplinar prescritas a pacientes com TEA.", "Planos só cobrem consultas médicas.", "A cobertura depende de internação."], correct: 1, explanation: "Tema 1.295/STJ (2026): é abusiva a limitação da quantidade de sessões de terapia multidisciplinar prescritas a pacientes com TEA." },
      { id: "inf3", subject: "Informativos dos Tribunais Superiores", pillar: "Legislação Vigente", source: "CPC (Art. 927)", statement: "Conforme o art. 927 do Código de Processo Civil, os juízes e os tribunais observarão obrigatoriamente os precedentes vinculantes, entre os quais se incluem:", options: ["Apenas as decisões monocráticas de juízes de primeiro grau.", "As decisões do STF em controle concentrado de constitucionalidade, os enunciados de súmula vinculante e os acórdãos em incidente de resolução de demandas repetitivas (IRDR) e recursos repetitivos.", "Somente pareceres da Advocacia-Geral da União.", "Exclusivamente tratados comerciais bilaterais."], correct: 1, explanation: "Art. 927 do CPC: estabelece o rol de precedentes de observância obrigatória (controle concentrado STF, SV, IRDR, IAC, recursos extraordinário e especial repetitivos, súmulas STF/STJ e orientações do plenário/órgão especial)." },
      { id: "inf4", subject: "Informativos dos Tribunais Superiores", pillar: "Doutrina", source: "Teoria dos Precedentes (CPC Art. 489)", statement: "Na teoria dos precedentes judiciais aplicada aos Informativos do STF e STJ, a técnica pela qual o magistrado demonstra que o caso concreto possui particularidades fáticas que impedem a aplicação da ratio decidendi de um precedente vinculante chama-se:", options: ["Overruling.", "Distinguishing (distinção).", "Obiter dictum.", "Repristinação."], correct: 1, explanation: "Distinguishing é a técnica de confronto entre o caso concreto e o precedente para demonstrar a distinção fática/jurídica e afastar sua aplicação. Overruling é a superação total do precedente." },

      // 16. Língua Portuguesa Brasileira (3 pilares)
      { id: "lp1", subject: "Língua Portuguesa Brasileira", pillar: "Doutrina", source: "Norma Culta (Crase)", statement: "Assinale a alternativa em que o emprego do acento indicativo de crase está INTEGRALMENTE correto:", options: ["O juiz referiu-se à todas as provas dos autos.", "A petição foi protocolada às pressas, visando à garantia do direito à ampla defesa.", "O réu começou à falar antes da oitiva.", "Entregou o memorial à Vossa Excelência."], correct: 1, explanation: "'Às pressas' (locução adverbial feminina), 'visando à garantia' (visar no sentido de almejar exige preposição 'a') e 'direito à ampla defesa'. Não se usa crase antes de 'todas', verbos ('falar') ou 'Vossa Excelência'." },
      { id: "lp2", subject: "Língua Portuguesa Brasileira", pillar: "Doutrina", source: "Concordância e Partícula 'SE'", statement: "Considerando as regras de concordância verbal da Língua Portuguesa Brasileira, a frase que respeita rigorosamente a norma culta é:", options: ["Analisa-se, nesta sessão plenária, diversos recursos extraordinários relevantes.", "Tratam-se de garantias fundamentais previstas na Constituição Federal.", "Analisam-se, nesta sessão plenária, diversos recursos extraordinários relevantes.", "Precisam-se de advogados especializados."], correct: 2, explanation: "'Analisam-se diversos recursos' (VTD + 'se' partícula apassivadora = concorda no plural). 'Trata-se de garantias' e 'Precisa-se de advogados' (VTI + índice de indeterminação = fica no singular)." },
      { id: "lp3", subject: "Língua Portuguesa Brasileira", pillar: "Legislação Vigente", source: "Decreto 9.758/2019 (Redação Oficial)", statement: "De acordo com o Decreto nº 9.758/2019 e o Manual de Redação da Presidência da República (comunicação oficial na Administração Pública Federal), qual forma de tratamento deve ser utilizada em comunicações oficiais dirigidas a autoridades da Administração Pública Federal (como Ministros de Estado), salvo exceções legais específicas?", options: ["O pronome 'Vossa Magnificência', seguido de 'Digníssimo'.", "O pronome de tratamento 'Senhor', independentemente do nível hierárquico, da natureza do cargo ou da função.", "Obrigatoriamente 'Ilustríssimo Senhor Doutor'.", "Exclusivamente 'Vossa Excelência Reverendíssima'."], correct: 1, explanation: "Art. 2º do Decreto nº 9.758/2019: o único pronome de tratamento utilizado na comunicação com agentes públicos federais é 'Senhor' (vedados Vossa Excelência, Ilustríssimo, Digníssimo, Doutor como título genérico na esfera do Decreto, ressalvados os casos previstos em lei para outros Poderes)." },
      { id: "lp4", subject: "Língua Portuguesa Brasileira", pillar: "Jurisprudência", source: "Coesão Textual em Peças Jurídicas", statement: "Na redação de decisões judiciais e pareceres, qual alternativa apresenta uma conjunção CONCESSIVA (que introduz ideia contrária sem impedir a realização da oração principal), exigindo o modo subjuntivo?", options: ["Portanto, o pedido merece acolhimento.", "Conquanto o réu tenha alegado prescrição, o prazo ainda não havia transcorrido.", "Porque o autor não juntou provas, o processo foi extinto.", "Logo, indefiro a tutela de urgência."], correct: 1, explanation: "'Conquanto' (assim como 'embora', 'ainda que', 'posto que') é conjunção subordinativa concessiva e rege o verbo no subjuntivo ('tenha alegado'). 'Portanto' e 'Logo' são conclusivas; 'Porque' é causal/explicativa." }
    ];

    const BUILT_IN_FLASHCARDS = [
      { id: "fc1", subject: "Direito Civil", front: "Qual o prazo geral de prescrição no Código Civil quando a lei não fixa prazo menor (Art. 205 CC)?", back: "10 anos (Art. 205 CC). Prazos especiais estão no Art. 206 (ex: reparação civil = 3 anos; cobrança de dívida líquida = 5 anos)." },
      { id: "fc2", subject: "Processo Civil", front: "Quais são os prazos gerais de contestação, apelação e embargos de declaração no CPC?", back: "Contestação: 15 dias úteis. Apelação/Agravo/REsp/RE: 15 dias úteis. Embargos de Declaração: 5 dias úteis (Art. 219 e 1.003, § 5º, CPC)." },
      { id: "fc3", subject: "Direito Constitucional", front: "Cláusulas Pétreas (Art. 60, § 4º, CF/88): quais são os 4 núcleos intangíveis?", back: "1) Forma federativa de Estado; 2) Voto direto, secreto, universal e periódico; 3) Separação dos Poderes; 4) Direitos e garantias individuais." },
      { id: "fc4", subject: "Direito Penal", front: "Qual a diferença entre Arrependimento Eficaz (Art. 15 CP) e Arrependimento Posterior (Art. 16 CP)?", back: "Eficaz: ocorre ANTES da consumação e impede o resultado (responde só pelos atos praticados). Posterior: ocorre APÓS a consumação (crime sem violência/grave ameaça, reparado até o recebimento da denúncia -> reduz a pena de 1/3 a 2/3)." },
      { id: "fc5", subject: "Processo Penal", front: "Qual o prazo para conclusão do Inquérito Policial (regra geral do Art. 10 CPP)?", back: "10 dias se o indiciado estiver preso (prorrogável por mais 15 dias pelo juiz das garantias, art. 3º-B, § 2º CPP) e 30 dias se estiver solto." },
      { id: "fc6", subject: "Direito Administrativo", front: "Quais são os 5 princípios expressos da Administração Pública no Art. 37, caput, da CF/88 (LIMPE)?", back: "Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência." },
      { id: "fc7", subject: "Direito do Consumidor", front: "Qual o prazo de direito de arrependimento nas compras fora do estabelecimento comercial (Art. 49 CDC)?", back: "7 dias a contar da assinatura do contrato ou do ato de recebimento do produto ou serviço, com devolução imediata de valores pagos." },
      { id: "fc8", subject: "Direito Empresarial", front: "Na sociedade limitada (Ltda.), como funciona a responsabilidade dos sócios (Art. 1.052 CC)?", back: "A responsabilidade de cada sócio é restrita ao valor de suas quotas, mas TODOS respondem solidariamente pela integralização do capital social." },
      { id: "fc9", subject: "Direito Eleitoral", front: "Quais são as hipóteses de voto OBRIGATÓRIO e FACULTATIVO no Brasil (Art. 14, § 1º, CF)?", back: "Obrigatório: maiores de 18 e menores de 70 anos. Facultativo: analfabetos, maiores de 70 anos, e maiores de 16 e menores de 18 anos." },
      { id: "fc10", subject: "Direitos Humanos", front: "Qual o rito para um Tratado de Direitos Humanos equivaler a Emenda Constitucional (Art. 5º, § 3º, CF)?", back: "Aprovação em cada Casa do Congresso Nacional (Câmara e Senado), em 2 turnos, por 3/5 dos votos dos respectivos membros." },
      { id: "fc11", subject: "Filosofia do Direito", front: "Qual a distinção de Dworkin entre Regras e Princípios?", back: "Regras: lógica do 'tudo ou nada' (validade). Princípios: dimensão de peso ou importância (requerem ponderação no caso concreto)." },
      { id: "fc12", subject: "Direito do Trabalho", front: "Quais os 5 requisitos cumulativos do vínculo de emprego (Arts. 2º e 3º CLT - SHOPP)?", back: "Subordinação jurídica, Habitualidade (não eventualidade), Onerosidade, Pessoa física e Pessoalidade." },
      { id: "fc13", subject: "Processo do Trabalho", front: "Qual o rito sumaríssimo na Justiça do Trabalho (Art. 852-A CLT)?", back: "Causas cujo valor não exceda a 40 salários mínimos. Excluídas as demandas em que é parte a Administração Pública direta, autárquica e fundacional. Máximo de 2 testemunhas por parte." },
      { id: "fc14", subject: "Direito Previdenciário", front: "Como é contado o tempo de contribuição da Carência para Auxílio por Incapacidade Temporária e Aposentadoria Programada?", back: "Auxílio por incapacidade temporária (doença comum): 12 contribuições mensais. Aposentadoria programada: 180 contribuições mensais (Art. 25, I e II, Lei 8.213/91)." },
      { id: "fc15", subject: "Informativos dos Tribunais Superiores", front: "STJ Tema 1.157 (2026) sobre benefícios por incapacidade concedidos judicialmente:", back: "O INSS pode cancelar administrativamente benefício por incapacidade concedido por sentença transitada em julgado caso perícia constate recuperação, sem precisar de ação revisional." },
      { id: "fc16", subject: "Língua Portuguesa Brasileira", front: "Diferença entre 'Há' (verbo haver) e 'A' (preposição) na indicação de tempo:", back: "'Há' indica tempo decorrido no passado ('A lei foi publicada há dois anos'). 'A' indica tempo futuro ou distância ('O prazo vencerá daqui a cinco dias')." }
    ];

    const DAYS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
    const STORAGE_KEY = "jurisfoco_v1_state";

    function createDefaultState() {
      return {
        darkMode: false,
        schedule: [
          { id: 101, day: 1, time: "14:00", subject: "Direito Constitucional", type: "Questões", goal: "30 questões (Banca/Concurso)", doutrina: true, juris: true, lei: true, done: false },
          { id: 102, day: 1, time: "16:00", subject: "Língua Portuguesa Brasileira", type: "Questões", goal: "25 questões (Gramática e Texto)", doutrina: true, juris: false, lei: false, done: false },
          { id: 103, day: 1, time: "19:00", subject: "Direito Civil", type: "Faculdade / Aula", goal: "Resumo + 15 questões", doutrina: true, juris: true, lei: true, done: false },
          { id: 201, day: 2, time: "14:00", subject: "Direito Administrativo", type: "Questões", goal: "30 questões (Atos e Licitações)", doutrina: true, juris: true, lei: true, done: false },
          { id: 202, day: 2, time: "16:00", subject: "Processo Civil", type: "Questões", goal: "25 questões (CPC Vigente)", doutrina: true, juris: true, lei: true, done: false },
          { id: 203, day: 2, time: "19:00", subject: "Direito Penal", type: "Faculdade / Aula", goal: "Parte Geral/Especial + 20 questões", doutrina: true, juris: true, lei: true, done: false },
          { id: 301, day: 3, time: "14:00", subject: "Processo Penal", type: "Questões", goal: "25 questões (Inquérito/Prisões)", doutrina: true, juris: true, lei: true, done: false },
          { id: 302, day: 3, time: "16:00", subject: "Direito do Trabalho", type: "Questões", goal: "20 questões (CLT + Súmulas TST)", doutrina: true, juris: true, lei: true, done: false },
          { id: 303, day: 3, time: "19:00", subject: "Processo do Trabalho", type: "Questões", goal: "20 questões (Recursos/Execução)", doutrina: false, juris: true, lei: true, done: false },
          { id: 401, day: 4, time: "14:00", subject: "Direito do Consumidor", type: "Questões", goal: "20 questões (CDC + STJ)", doutrina: true, juris: true, lei: true, done: false },
          { id: 402, day: 4, time: "16:00", subject: "Direito Empresarial", type: "Questões", goal: "20 questões (Societário/Falência)", doutrina: true, juris: true, lei: true, done: false },
          { id: 403, day: 4, time: "19:00", subject: "Direito Eleitoral", type: "Questões", goal: "20 questões (TSE + Lei Seca)", doutrina: true, juris: true, lei: true, done: false },
          { id: 501, day: 5, time: "14:00", subject: "Direitos Humanos", type: "Questões", goal: "20 questões (Tratados + CF)", doutrina: true, juris: true, lei: true, done: false },
          { id: 502, day: 5, time: "16:00", subject: "Filosofia do Direito", type: "Revisão", goal: "15 questões (Teoria/Escolas)", doutrina: true, juris: false, lei: false, done: false },
          { id: 503, day: 5, time: "19:00", subject: "Informativos dos Tribunais Superiores", type: "Revisão", goal: "Leitura STF/STJ + 15 questões", doutrina: false, juris: true, lei: false, done: false },
          { id: 601, day: 6, time: "09:00", subject: "Direito Constitucional", type: "Simulado", goal: "Simulado Geral no JurisFoco", doutrina: true, juris: true, lei: true, done: false },
          { id: 602, day: 6, time: "15:00", subject: "Direito Civil", type: "Revisão", goal: "Caderno de Erros + Lei Seca", doutrina: false, juris: true, lei: true, done: false },
          { id: 1, day: 0, time: "10:00", subject: "Informativos dos Tribunais Superiores", type: "Revisão", goal: "Revisão semanal de julgados", doutrina: false, juris: true, lei: false, done: false },
          { id: 2, day: 0, time: "11:00", subject: "Língua Portuguesa Brasileira", type: "Revisão", goal: "Redação / Interpretação", doutrina: true, juris: false, lei: false, done: false },
          { id: 3, day: 0, time: "15:00", subject: "Direito Previdenciário", type: "Questões", goal: "25 questões (Leis 8.212 e 8.213/91)", doutrina: true, juris: true, lei: true, done: false }
        ],
        questionLogs: [],
        customQuestions: [],
        customFlashcards: [],
        errorNotebook: [], // IDs das questões erradas
        subjectNotes: {},
        studyMinutes: 0,
        studyDates: [],
        reminders: [
          { id: 1, time: "08:00", text: "Leitura diária de Lei Seca (15 min)" },
          { id: 2, time: "20:00", text: "Revisar Informativos STF/STJ do dia" }
        ],
        lastNotifiedMinute: ""
      };
    }

    let state = loadState();
    let selectedScheduleDay = new Date().getDay();
    let activeNotesSubject = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createDefaultState();
        const parsed = JSON.parse(raw);
        const def = createDefaultState();
        return {
          ...def,
          ...parsed,
          customQuestions: parsed.customQuestions || [],
          customFlashcards: parsed.customFlashcards || [],
          errorNotebook: parsed.errorNotebook || [],
          subjectNotes: parsed.subjectNotes || {},
          studyDates: parsed.studyDates || [],
          studyMinutes: parsed.studyMinutes || 0
        };
      } catch (e) {
        return createDefaultState();
      }
    }

    function saveState() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function recordActivityToday() {
      const today = new Date().toISOString().slice(0, 10);
      if (!state.studyDates.includes(today)) {
        state.studyDates.push(today);
        saveState();
      }
    }

    function calculateStreak() {
      if (!state.studyDates || state.studyDates.length === 0) return 0;
      const set = new Set(state.studyDates);
      let streak = 0;
      let d = new Date();
      const todayStr = d.toISOString().slice(0, 10);
      if (!set.has(todayStr)) {
        d.setDate(d.getDate() - 1);
      }
      while (set.has(d.toISOString().slice(0, 10))) {
        streak++;
        d.setDate(d.getDate() - 1);
      }
      return streak;
    }

    function getAllQuestions() {
      return [...BUILT_IN_QUESTIONS, ...(state.customQuestions || [])];
    }

    function getAllFlashcards() {
      return [...BUILT_IN_FLASHCARDS, ...(state.customFlashcards || [])];
    }

    // ==========================================
    // 2. DARK MODE & NAVEGAÇÃO
    // ==========================================
    function applyDarkMode() {
      const html = document.documentElement;
      if (state.darkMode) {
        html.classList.add('dark');
        document.getElementById('dark-icon-desk').textContent = '☀️';
        document.getElementById('dark-icon-mob').textContent = '☀️';
      } else {
        html.classList.remove('dark');
        document.getElementById('dark-icon-desk').textContent = '🌙';
        document.getElementById('dark-icon-mob').textContent = '🌙';
      }
    }

    function toggleDarkMode() {
      state.darkMode = !state.darkMode;
      saveState();
      applyDarkMode();
    }

    function switchTab(tabId) {
      document.querySelectorAll('.tab-section').forEach(el => el.classList.add('hidden'));
      document.getElementById(`tab-${tabId}`).classList.remove('hidden');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.tab === tabId) {
          btn.className = "nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition bg-amber-500 text-slate-900 shadow";
        } else {
          btn.className = "nav-btn w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:bg-slate-800";
        }
      });

      document.querySelectorAll('.mob-btn').forEach(btn => {
        if (btn.dataset.tab === tabId) {
          btn.className = "mob-btn flex flex-col items-center text-[10px] font-bold text-amber-500";
        } else {
          btn.className = "mob-btn flex flex-col items-center text-[10px] font-medium text-slate-500 dark:text-slate-400";
        }
      });

      renderAll();
    }

    function switchQuestoesSubtab(sub) {
      const pEl = document.getElementById('subtab-praticar');
      const dEl = document.getElementById('subtab-desempenho');
      const btnP = document.getElementById('subtab-btn-praticar');
      const btnD = document.getElementById('subtab-btn-desempenho');

      if (sub === 'praticar') {
        pEl.classList.remove('hidden');
        dEl.classList.add('hidden');
        btnP.className = "px-4 py-2 rounded-lg text-sm font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition";
        btnD.className = "px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 transition";
      } else {
        pEl.classList.add('hidden');
        dEl.classList.remove('hidden');
        btnD.className = "px-4 py-2 rounded-lg text-sm font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm transition";
        btnP.className = "px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 transition";
        renderQuestionsStats();
      }
    }

    function populateDropdowns() {
      const subjectSelects = [
        document.getElementById('task-subject'),
        document.getElementById('q-subject'),
        document.getElementById('bank-subject'),
        document.getElementById('fc-new-subject')
      ];
      subjectSelects.forEach(sel => {
        sel.innerHTML = SUBJECTS.map(s => `<option value="${s}">${s}</option>`).join('');
      });

      document.getElementById('quiz-subject').innerHTML = `<option value="ALL">Todas as 16 Matérias (Geral)</option>` + SUBJECTS.map(s => `<option value="${s}">${s}</option>`).join('');
      document.getElementById('fc-filter-subject').innerHTML = `<option value="ALL">Todas as Matérias</option>` + SUBJECTS.map(s => `<option value="${s}">${s}</option>`).join('');

      const daySel = document.getElementById('task-day');
      daySel.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<option value="${d}">${DAYS[d]}</option>`).join('');
      daySel.value = selectedScheduleDay;
    }

    function openModal(id) {
      document.getElementById(id).classList.remove('hidden');
      document.getElementById(id).classList.add('flex');
      if (id === 'modal-task') document.getElementById('task-day').value = selectedScheduleDay;
    }

    function closeModal(id) {
      document.getElementById(id).classList.add('hidden');
      document.getElementById(id).classList.remove('flex');
    }

    // ==========================================
    // 3. MOTOR DE QUESTÕES, SIMULADOS & CADERNO DE ERROS
    // ==========================================
    let activeQuiz = null;
    let simTimerInterval = null;

    function getFilteredBankQuestions() {
      const subj = document.getElementById('quiz-subject').value;
      const pillar = document.getElementById('quiz-pillar').value;
      return getAllQuestions().filter(q => {
        const matchSubj = subj === 'ALL' || q.subject === subj;
        const matchPillar = pillar === 'ALL' || q.pillar === pillar;
        return matchSubj && matchPillar;
      });
    }

    function updateAvailableCount() {
      const list = getFilteredBankQuestions();
      document.getElementById('quiz-available-info').textContent = `${list.length} questão(ões) disponível(is) para os filtros selecionados.`;
    }

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function startQuizSession(customPool = null, customLabel = null) {
      const pool = customPool || getFilteredBankQuestions();
      if (pool.length === 0) {
        showToast("Nenhuma questão encontrada para este filtro.");
        return;
      }

      const mode = customPool ? 'treino' : document.getElementById('quiz-mode').value;
      const qty = customPool ? pool.length : Number(document.getElementById('quiz-qty').value);
      const selectedQuestions = shuffleArray(pool).slice(0, Math.min(qty, pool.length));

      activeQuiz = {
        mode,
        label: customLabel,
        questions: selectedQuestions,
        answers: new Array(selectedQuestions.length).fill(null),
        currentIndex: 0,
        elapsedSeconds: 0
      };

      document.getElementById('quiz-setup-card').classList.add('hidden');
      document.getElementById('quiz-result-card').classList.add('hidden');
      document.getElementById('quiz-runner-card').classList.remove('hidden');

      clearInterval(simTimerInterval);
      simTimerInterval = setInterval(() => {
        if (!activeQuiz) return;
        activeQuiz.elapsedSeconds++;
        const m = String(Math.floor(activeQuiz.elapsedSeconds / 60)).padStart(2, '0');
        const s = String(activeQuiz.elapsedSeconds % 60).padStart(2, '0');
        document.getElementById('quiz-timer-badge').textContent = `⏱️ ${m}:${s}`;
      }, 1000);

      renderQuizQuestion();
    }

    function startErrorQuiz() {
      const errIds = state.errorNotebook || [];
      const allQs = getAllQuestions();
      const errPool = allQs.filter(q => errIds.includes(q.id));
      if (errPool.length === 0) {
        showToast("Seu Caderno de Erros está vazio! Parabéns!");
        return;
      }
      switchTab('questoes');
      switchQuestoesSubtab('praticar');
      startQuizSession(errPool, "🔥 Caderno de Erros");
    }

    function renderQuizQuestion() {
      const q = activeQuiz.questions[activeQuiz.currentIndex];
      const userAns = activeQuiz.answers[activeQuiz.currentIndex];
      const total = activeQuiz.questions.length;
      const isLast = activeQuiz.currentIndex === total - 1;

      document.getElementById('quiz-progress-badge').textContent = `Questão ${activeQuiz.currentIndex + 1} de ${total}`;
      document.getElementById('quiz-mode-badge').textContent = activeQuiz.label || (activeQuiz.mode === 'simulado' ? 'Simulado Cronometrado' : 'Treino Livre');
      document.getElementById('q-run-subject').textContent = q.subject;
      document.getElementById('q-run-pillar').textContent = q.pillar;
      document.getElementById('q-run-source').textContent = q.source || '';
      document.getElementById('q-run-statement').textContent = q.statement;

      const letters = ['A', 'B', 'C', 'D'];
      const optContainer = document.getElementById('q-run-options');
      optContainer.innerHTML = q.options.map((opt, idx) => {
        let cls = "w-full text-left p-3.5 rounded-xl border text-sm transition flex items-start gap-3 ";
        if (activeQuiz.mode === 'treino' && userAns !== null) {
          if (idx === q.correct) {
            cls += "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold";
          } else if (idx === userAns) {
            cls += "bg-red-50 dark:bg-red-950/60 border-red-400 text-red-900 dark:text-red-200";
          } else {
            cls += "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-500";
          }
        } else {
          if (idx === userAns) {
            cls += "bg-amber-50 dark:bg-amber-900/30 border-amber-500 text-slate-900 dark:text-white font-semibold shadow-sm";
          } else {
            cls += "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200";
          }
        }
        return `
          <button onclick="selectQuizOption(${idx})" class="${cls}">
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${idx === userAns ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}">${letters[idx]}</span>
            <span>${opt}</span>
          </button>
        `;
      }).join('');

      const expBox = document.getElementById('q-run-explanation');
      if (activeQuiz.mode === 'treino' && userAns !== null) {
        expBox.classList.remove('hidden');
        const isCorrect = userAns === q.correct;
        document.getElementById('q-run-feedback-title').textContent = isCorrect ? "✅ Resposta Correta! — Gabarito Comentado" : `❌ Você marcou ${letters[userAns]} (Correta: ${letters[q.correct]}) — Adicionada ao Caderno de Erros`;
        document.getElementById('q-run-feedback-title').className = `text-xs font-bold uppercase tracking-wider ${isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`;
        document.getElementById('q-run-explanation-text').textContent = q.explanation;
      } else {
        expBox.classList.add('hidden');
      }

      document.getElementById('btn-prev-q').disabled = activeQuiz.currentIndex === 0;
      document.getElementById('btn-prev-q').classList.toggle('opacity-40', activeQuiz.currentIndex === 0);

      if (isLast) {
        document.getElementById('btn-next-q').classList.add('hidden');
        document.getElementById('btn-finish-q').classList.remove('hidden');
      } else {
        document.getElementById('btn-next-q').classList.remove('hidden');
        document.getElementById('btn-finish-q').classList.add('hidden');
      }
    }

    function selectQuizOption(idx) {
      if (activeQuiz.mode === 'treino' && activeQuiz.answers[activeQuiz.currentIndex] !== null) return;
      activeQuiz.answers[activeQuiz.currentIndex] = idx;
      renderQuizQuestion();
    }

    function prevQuizQuestion() {
      if (activeQuiz.currentIndex > 0) {
        activeQuiz.currentIndex--;
        renderQuizQuestion();
      }
    }

    function nextQuizQuestion() {
      if (activeQuiz.currentIndex < activeQuiz.questions.length - 1) {
        activeQuiz.currentIndex++;
        renderQuizQuestion();
      }
    }

    function abortQuiz() {
      if (confirm("Deseja sair sem salvar esta bateria?")) resetQuizUI();
    }

    function resetQuizUI() {
      clearInterval(simTimerInterval);
      activeQuiz = null;
      document.getElementById('quiz-runner-card').classList.add('hidden');
      document.getElementById('quiz-result-card').classList.add('hidden');
      document.getElementById('quiz-setup-card').classList.remove('hidden');
      updateAvailableCount();
    }

    function finishQuizSession() {
      clearInterval(simTimerInterval);
      const answeredCount = activeQuiz.answers.filter(a => a !== null).length;
      if (answeredCount === 0) {
        alert("Responda pelo menos uma questão antes de finalizar.");
        return;
      }

      recordActivityToday();
      let totalCorrect = 0;
      const bySubject = {};
      const letters = ['A', 'B', 'C', 'D'];

      activeQuiz.questions.forEach((q, idx) => {
        const ans = activeQuiz.answers[idx];
        if (ans === null) return;
        const ok = ans === q.correct;
        if (ok) {
          totalCorrect++;
          // Remove do caderno de erros se acertou!
          state.errorNotebook = state.errorNotebook.filter(id => id !== q.id);
        } else {
          // Adiciona ao caderno de erros automaticamente!
          if (!state.errorNotebook.includes(q.id)) state.errorNotebook.push(q.id);
        }

        if (!bySubject[q.subject]) {
          bySubject[q.subject] = { total: 0, correct: 0, doutrina: false, juris: false, lei: false };
        }
        bySubject[q.subject].total++;
        if (ok) bySubject[q.subject].correct++;
        if (q.pillar === 'Doutrina') bySubject[q.subject].doutrina = true;
        if (q.pillar === 'Jurisprudência') bySubject[q.subject].juris = true;
        if (q.pillar === 'Legislação Vigente') bySubject[q.subject].lei = true;
      });

      const todayStr = new Date().toLocaleDateString('pt-BR');
      const logType = activeQuiz.mode === 'simulado' ? 'Simulado' : 'Questões';
      Object.entries(bySubject).forEach(([subj, data]) => {
        state.questionLogs.push({
          id: Date.now() + Math.floor(Math.random() * 10000),
          date: todayStr,
          subject: subj,
          type: logType,
          total: data.total,
          correct: data.correct,
          doutrina: data.doutrina,
          juris: data.juris,
          lei: data.lei,
          notes: activeQuiz.label || `${logType} no JurisFoco`
        });
      });

      // Somar minutos estudados se durou pelo menos 1 min
      const mins = Math.floor(activeQuiz.elapsedSeconds / 60);
      if (mins > 0) state.studyMinutes += mins;

      saveState();

      const pct = Math.round((totalCorrect / answeredCount) * 100);
      const m = String(Math.floor(activeQuiz.elapsedSeconds / 60)).padStart(2, '0');
      const s = String(activeQuiz.elapsedSeconds % 60).padStart(2, '0');

      document.getElementById('quiz-runner-card').classList.add('hidden');
      document.getElementById('quiz-result-card').classList.remove('hidden');
      document.getElementById('result-score-title').textContent = `${totalCorrect} de ${answeredCount} acertos (${pct}%)`;
      document.getElementById('result-score-sub').textContent = `Tempo: ${m}:${s} • Erros salvos no Caderno de Erros e estatísticas atualizadas!`;

      const reviewEl = document.getElementById('result-review-list');
      reviewEl.innerHTML = activeQuiz.questions.map((q, idx) => {
        const ans = activeQuiz.answers[idx];
        const ok = ans === q.correct;
        return `
          <div class="p-4 rounded-xl border ${ans === null ? 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30' : ok ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30' : 'border-red-200 dark:border-red-800 bg-red-50/40 dark:bg-red-950/30'} space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold">${idx + 1}. ${q.subject} (${q.pillar})</span>
              <span class="text-xs font-bold ${ans === null ? 'text-slate-500' : ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}">
                ${ans === null ? 'Não respondida' : ok ? '✅ Acertou' : `❌ Marcou ${letters[ans]} (Correta: ${letters[q.correct]})`}
              </span>
            </div>
            <p class="text-sm font-medium">${q.statement}</p>
            <p class="text-xs text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/70 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700"><strong>Gabarito (${letters[q.correct]}):</strong> ${q.explanation}</p>
          </div>
        `;
      }).join('');

      renderAll();
      showToast(`Resultado salvo: ${totalCorrect}/${answeredCount} (${pct}%)!`);
    }

    function saveCustomBankQuestion(e) {
      e.preventDefault();
      state.customQuestions.push({
        id: "custom_" + Date.now(),
        subject: document.getElementById('bank-subject').value,
        pillar: document.getElementById('bank-pillar').value,
        source: document.getElementById('bank-source').value.trim() || "Questão Própria",
        statement: document.getElementById('bank-statement').value.trim(),
        options: [
          document.getElementById('bank-opt-0').value.trim(),
          document.getElementById('bank-opt-1').value.trim(),
          document.getElementById('bank-opt-2').value.trim(),
          document.getElementById('bank-opt-3').value.trim()
        ],
        correct: Number(document.getElementById('bank-correct').value),
        explanation: document.getElementById('bank-explanation').value.trim()
      });
      saveState();
      closeModal('modal-add-bank');
      e.target.reset();
      renderAll();
      showToast("Nova questão salva no seu banco!");
    }

    // ==========================================
    // 4. FLASHCARDS & CADERNO DE ERROS
    // ==========================================
    let fcIndex = 0;
    let fcFlipped = false;

    function getFilteredFlashcards() {
      const subj = document.getElementById('fc-filter-subject')?.value || 'ALL';
      const all = getAllFlashcards();
      return subj === 'ALL' ? all : all.filter(c => c.subject === subj);
    }

    function resetFlashcardDeck() {
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcards();
    }

    function flipFlashcard() {
      fcFlipped = !fcFlipped;
      renderFlashcards();
    }

    function nextFlashcard() {
      const deck = getFilteredFlashcards();
      if (deck.length === 0) return;
      fcIndex = (fcIndex + 1) % deck.length;
      fcFlipped = false;
      renderFlashcards();
    }

    function prevFlashcard() {
      const deck = getFilteredFlashcards();
      if (deck.length === 0) return;
      fcIndex = (fcIndex - 1 + deck.length) % deck.length;
      fcFlipped = false;
      renderFlashcards();
    }

    function renderFlashcards() {
      const deck = getFilteredFlashcards();
      const counterEl = document.getElementById('fc-counter');
      const badgeEl = document.getElementById('fc-badge');
      const contentEl = document.getElementById('fc-content');
      const hintEl = document.getElementById('fc-hint');

      if (deck.length === 0) {
        counterEl.textContent = "0 / 0";
        badgeEl.textContent = "Vazio";
        contentEl.textContent = "Nenhum flashcard nesta matéria. Crie o seu no botão '+ Novo Flashcard'!";
        hintEl.textContent = "";
        return;
      }

      if (fcIndex >= deck.length) fcIndex = 0;
      const card = deck[fcIndex];
      counterEl.textContent = `${fcIndex + 1} / ${deck.length}`;
      badgeEl.textContent = fcFlipped ? `✅ RESPOSTA • ${card.subject}` : `❓ PERGUNTA • ${card.subject}`;
      contentEl.textContent = fcFlipped ? card.back : card.front;
      hintEl.textContent = fcFlipped ? "👆 Toque para voltar à pergunta" : "👆 Toque para ver a resposta";

      // Renderiza Caderno de Erros
      const errIds = state.errorNotebook || [];
      const errPool = getAllQuestions().filter(q => errIds.includes(q.id));
      const errListEl = document.getElementById('error-notebook-list');
      if (errPool.length === 0) {
        errListEl.innerHTML = `<p class="text-sm text-emerald-600 dark:text-emerald-400 py-4 text-center">🎉 Nenhuma questão pendente no Caderno de Erros!</p>`;
      } else {
        errListEl.innerHTML = errPool.map(q => `
          <div class="p-3.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/40 dark:bg-red-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-bold text-red-700 dark:text-red-400">${q.subject} • ${q.pillar}</span>
              <p class="text-xs sm:text-sm font-medium mt-0.5 line-clamp-2">${q.statement}</p>
            </div>
            <button onclick="removeErrorItem('${q.id}')" class="text-xs px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold shrink-0 hover:bg-emerald-50">
              ✓ Marcar Dominada
            </button>
          </div>
        `).join('');
      }
    }

    function removeErrorItem(qId) {
      state.errorNotebook = state.errorNotebook.filter(id => id !== qId);
      saveState();
      renderAll();
      showToast("Questão marcada como dominada!");
    }

    function saveCustomFlashcard(e) {
      e.preventDefault();
      state.customFlashcards.push({
        id: "fc_custom_" + Date.now(),
        subject: document.getElementById('fc-new-subject').value,
        front: document.getElementById('fc-new-front').value.trim(),
        back: document.getElementById('fc-new-back').value.trim()
      });
      saveState();
      closeModal('modal-add-flashcard');
      e.target.reset();
      resetFlashcardDeck();
      showToast("Flashcard criado!");
    }

    // ==========================================
    // 5. RENDERIZAÇÃO GERAL & NOTAS POR MATÉRIA
    // ==========================================
    function renderAll() {
      renderDashboard();
      renderSchedule();
      renderQuestionsStats();
      renderFlashcards();
      renderSubjectsHub();
      renderReminders();
      updateAvailableCount();
    }

    function getTripeBadges(item) {
      let html = '';
      if (item.doutrina) html += `<span class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-md text-[11px] font-medium">📖 Doutrina</span>`;
      if (item.juris) html += `<span class="px-2 py-0.5 bg-purple-50 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded-md text-[11px] font-medium">⚖️ Jurisprudência</span>`;
      if (item.lei) html += `<span class="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 rounded-md text-[11px] font-medium">📜 Lei Seca</span>`;
      return html;
    }

    function renderDashboard() {
      const now = new Date();
      const todayIdx = now.getDay();
      const streak = calculateStreak();
      document.getElementById('sidebar-streak').textContent = `${streak} dia(s)`;
      document.getElementById('mobile-streak').textContent = `🔥 ${streak} dia(s) de estudo`;

      document.getElementById('today-day-name').textContent = DAYS[todayIdx];
      document.getElementById('today-date-label').textContent = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      document.getElementById('stat-bank-count').textContent = getAllQuestions().length;
      document.getElementById('stat-study-time').textContent = `${state.studyMinutes || 0} min focados`;

      const errCount = (state.errorNotebook || []).length;
      document.getElementById('stat-errors').textContent = errCount;
      document.getElementById('quick-error-count').textContent = errCount;
      document.getElementById('btn-quick-errors').classList.toggle('hidden', errCount === 0);
      document.getElementById('btn-setup-errors').classList.toggle('hidden', errCount === 0);

      const totalQ = state.questionLogs.reduce((acc, l) => acc + Number(l.total), 0);
      const totalCorrect = state.questionLogs.reduce((acc, l) => acc + Number(l.correct), 0);
      const accuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

      document.getElementById('stat-total-q').textContent = totalQ;
      document.getElementById('stat-accuracy').textContent = `${accuracy}% de acerto geral`;

      const todayTasks = state.schedule.filter(t => t.day === todayIdx).sort((a, b) => a.time.localeCompare(b.time));
      const doneToday = todayTasks.filter(t => t.done).length;
      document.getElementById('stat-today-tasks').textContent = `${doneToday}/${todayTasks.length}`;

      const listEl = document.getElementById('today-tasks-list');
      if (todayTasks.length === 0) {
        listEl.innerHTML = `<div class="text-center py-8 text-slate-400 text-sm">Dia livre no cronograma. Aproveite para fazer um simulado!</div>`;
        return;
      }

      listEl.innerHTML = todayTasks.map(t => `
        <div class="flex items-start justify-between gap-3 p-3.5 rounded-xl border ${t.done ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-65' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'} transition">
          <div class="flex items-start gap-3">
            <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${t.id})" class="mt-1 w-5 h-5 accent-amber-500 rounded cursor-pointer" />
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">${t.time}</span>
                <span class="text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/40 px-2 py-0.5 rounded">${t.type}</span>
                <h4 class="font-bold text-sm ${t.done ? 'line-through' : ''}">${t.subject}</h4>
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${t.goal}</p>
              <div class="flex flex-wrap gap-1.5 mt-2">${getTripeBadges(t)}</div>
            </div>
          </div>
          <button onclick="quickPracticeSubject('${t.subject}')" class="text-[11px] font-bold px-2.5 py-1.5 bg-amber-500/15 hover:bg-amber-500/30 text-amber-700 dark:text-amber-400 rounded-lg shrink-0">
            Treinar →
          </button>
        </div>
      `).join('');
    }

    function renderSchedule() {
      const orderedDays = [1, 2, 3, 4, 5, 6, 0];
      const tabsEl = document.getElementById('week-day-tabs');
      tabsEl.innerHTML = orderedDays.map(d => {
        const active = d === selectedScheduleDay;
        const count = state.schedule.filter(t => t.day === d).length;
        return `
          <button onclick="selectScheduleDay(${d})" class="px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition flex items-center gap-2 ${active ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 shadow' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
            ${DAYS[d].split('-')[0]}
            <span class="text-[11px] px-1.5 py-0.5 rounded-full ${active ? 'bg-amber-500 dark:bg-slate-900 text-slate-900 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-800'}">${count}</span>
          </button>
        `;
      }).join('');

      document.getElementById('selected-day-title').textContent = DAYS[selectedScheduleDay];
      const dayTasks = state.schedule.filter(t => t.day === selectedScheduleDay).sort((a, b) => a.time.localeCompare(b.time));
      document.getElementById('selected-day-count').textContent = `${dayTasks.length} atividade(s)`;

      const listEl = document.getElementById('schedule-day-list');
      if (dayTasks.length === 0) {
        listEl.innerHTML = `<p class="text-center py-8 text-slate-400 text-sm">Dia livre! Adicione metas no botão acima.</p>`;
        return;
      }

      listEl.innerHTML = dayTasks.map(t => `
        <div class="flex items-start justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 ${t.done ? 'bg-slate-50 dark:bg-slate-800/30 opacity-70' : 'bg-white dark:bg-slate-900'}">
          <div class="flex items-start gap-3">
            <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${t.id})" class="mt-1 w-5 h-5 accent-amber-500 cursor-pointer" />
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-mono font-bold bg-slate-900 dark:bg-slate-700 text-white px-2 py-0.5 rounded">${t.time}</span>
                <span class="text-xs font-semibold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded">${t.type}</span>
                <h4 class="font-bold text-sm ${t.done ? 'line-through' : ''}">${t.subject}</h4>
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${t.goal}</p>
              <div class="flex flex-wrap gap-1.5 mt-2">${getTripeBadges(t)}</div>
            </div>
          </div>
          <button onclick="deleteTask(${t.id})" class="text-slate-400 hover:text-red-500 text-sm px-2 py-1">🗑️</button>
        </div>
      `).join('');
    }

    function renderQuestionsStats() {
      // Estatísticas por Pilar
      const pillars = [
        { key: 'doutrina', label: '📖 Doutrina', color: 'text-blue-600 dark:text-blue-400' },
        { key: 'juris', label: '⚖️ Jurisprudência', color: 'text-purple-600 dark:text-purple-400' },
        { key: 'lei', label: '📜 Legislação Vigente', color: 'text-amber-600 dark:text-amber-400' }
      ];
      document.getElementById('pillar-stats-row').innerHTML = pillars.map(p => {
        const logs = state.questionLogs.filter(l => l[p.key]);
        const tot = logs.reduce((a, b) => a + Number(b.total), 0);
        const cor = logs.reduce((a, b) => a + Number(b.correct), 0);
        const pct = tot > 0 ? Math.round((cor / tot) * 100) : 0;
        return `
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <p class="text-xs font-bold ${p.color}">${p.label}</p>
            <p class="text-xl font-extrabold mt-1">${tot > 0 ? pct + '%' : '—'}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400">${cor}/${tot} questões com este foco</p>
          </div>
        `;
      }).join('');

      const statsGrid = document.getElementById('subject-stats-grid');
      statsGrid.innerHTML = SUBJECTS.map(subj => {
        const logs = state.questionLogs.filter(l => l.subject === subj);
        const total = logs.reduce((a, b) => a + Number(b.total), 0);
        const correct = logs.reduce((a, b) => a + Number(b.correct), 0);
        const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
        const barColor = pct >= 75 ? 'bg-emerald-500' : pct >= 55 ? 'bg-amber-500' : total === 0 ? 'bg-slate-200 dark:bg-slate-700' : 'bg-red-500';

        return `
          <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
            <div class="flex justify-between items-start gap-2 mb-2">
              <h4 class="text-xs font-bold leading-snug">${subj}</h4>
              <span class="text-xs font-bold">${total > 0 ? pct + '%' : '—'}</span>
            </div>
            <div class="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div class="h-full ${barColor} transition-all" style="width: ${pct}%"></div>
            </div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">${correct} acertos de ${total} questões</p>
          </div>
        `;
      }).join('');

      const histEl = document.getElementById('question-history-list');
      if (state.questionLogs.length === 0) {
        histEl.innerHTML = `<p class="text-center py-6 text-slate-400 text-sm">Nenhum registro ainda. Resolva um simulado na aba anterior!</p>`;
        return;
      }

      const sorted = [...state.questionLogs].reverse().slice(0, 30);
      histEl.innerHTML = sorted.map(l => {
        const pct = Math.round((l.correct / l.total) * 100);
        return `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded ${l.type === 'Simulado' ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}">${l.type}</span>
                <span class="font-bold text-sm">${l.subject}</span>
                <span class="text-xs text-slate-400">${l.date}</span>
              </div>
              ${l.notes ? `<p class="text-xs text-slate-600 dark:text-slate-400 mt-1">📌 ${l.notes}</p>` : ''}
              <div class="flex flex-wrap gap-1.5 mt-1.5">${getTripeBadges(l)}</div>
            </div>
            <div class="flex items-center gap-3 self-end sm:self-center">
              <p class="text-sm font-bold">${l.correct}/${l.total} (${pct}%)</p>
              <button onclick="deleteQuestionLog(${l.id})" class="text-slate-400 hover:text-red-500 text-sm">🗑️</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderSubjectsHub() {
      const hub = document.getElementById('subjects-hub-grid');
      const allQs = getAllQuestions();
      hub.innerHTML = SUBJECTS.map(subj => {
        const tasks = state.schedule.filter(t => t.subject === subj);
        const logs = state.questionLogs.filter(l => l.subject === subj);
        const bankCount = allQs.filter(q => q.subject === subj).length;
        const hasNote = Boolean((state.subjectNotes[subj] || '').trim());
        const qCount = logs.reduce((a, b) => a + Number(b.total), 0);

        return `
          <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-3">
            <div>
              <div class="flex justify-between items-start gap-2">
                <h4 class="font-bold text-sm">${subj}</h4>
                <button onclick="quickPracticeSubject('${subj}')" class="text-[11px] font-bold px-2.5 py-1 bg-amber-100 dark:bg-amber-900/40 hover:opacity-80 text-amber-900 dark:text-amber-300 rounded-lg shrink-0">Treinar (${bankCount})</button>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${tasks.length} bloco(s)/sem • ${qCount} resolvidas</p>
            </div>
            <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span class="text-[11px] text-slate-500 dark:text-slate-400">📖 ⚖️ 📜 Completo</span>
              <button onclick="openSubjectNotes('${subj}')" class="text-xs font-semibold px-2.5 py-1 rounded-lg ${hasNote ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">
                📝 ${hasNote ? 'Ver Notas' : '+ Anotações'}
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    function openSubjectNotes(subj) {
      activeNotesSubject = subj;
      document.getElementById('notes-modal-title').textContent = `📝 Notas: ${subj}`;
      document.getElementById('subject-notes-textarea').value = state.subjectNotes[subj] || '';
      openModal('modal-subject-notes');
    }

    function saveSubjectNotes() {
      if (!activeNotesSubject) return;
      state.subjectNotes[activeNotesSubject] = document.getElementById('subject-notes-textarea').value;
      saveState();
      closeModal('modal-subject-notes');
      renderSubjectsHub();
      showToast(`Anotações de ${activeNotesSubject} salvas!`);
    }

    function quickPracticeSubject(subj) {
      switchTab('questoes');
      switchQuestoesSubtab('praticar');
      resetQuizUI();
      document.getElementById('quiz-subject').value = subj;
      document.getElementById('quiz-pillar').value = 'ALL';
      updateAvailableCount();
    }

    function renderReminders() {
      const statusEl = document.getElementById('notif-status-text');
      if (!("Notification" in window)) {
        statusEl.textContent = "Seu navegador não suporta push nativo, mas os alertas internos e sonoros funcionam normalmente.";
      } else if (Notification.permission === "granted") {
        statusEl.innerHTML = `<span class="text-emerald-600 dark:text-emerald-400 font-semibold">✅ Notificações ativadas!</span>`;
      } else if (Notification.permission === "denied") {
        statusEl.innerHTML = `<span class="text-red-600 dark:text-red-400 font-semibold">❌ Notificações bloqueadas nas configurações do navegador.</span>`;
      } else {
        statusEl.textContent = "Clique em 'Permitir Notificações' para ativar lembretes nos horários agendados.";
      }

      const listEl = document.getElementById('custom-reminders-list');
      if (state.reminders.length === 0) {
        listEl.innerHTML = `<p class="text-xs text-slate-400">Nenhum lembrete fixo.</p>`;
        return;
      }
      listEl.innerHTML = state.reminders.sort((a, b) => a.time.localeCompare(b.time)).map(r => `
        <div class="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm">
          <div class="flex items-center gap-2">
            <span class="font-mono font-bold text-xs bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-900 px-2 py-0.5 rounded">${r.time}</span>
            <span>${r.text}</span>
          </div>
          <button onclick="deleteReminder(${r.id})" class="text-slate-400 hover:text-red-500 text-xs">🗑️</button>
        </div>
      `).join('');
    }

    // ==========================================
    // 6. AÇÕES DE CRONOGRAMA & LANÇAMENTO MANUAL
    // ==========================================
    function selectScheduleDay(day) { selectedScheduleDay = day; renderSchedule(); }

    function toggleTask(id) {
      const t = state.schedule.find(x => x.id === id);
      if (t) {
        t.done = !t.done;
        if (t.done) recordActivityToday();
        saveState();
        renderAll();
      }
    }

    function deleteTask(id) {
      state.schedule = state.schedule.filter(x => x.id !== id);
      saveState();
      renderAll();
      showToast("Tarefa removida.");
    }

    function saveNewTask(e) {
      e.preventDefault();
      const newTask = {
        id: Date.now(),
        day: Number(document.getElementById('task-day').value),
        time: document.getElementById('task-time').value,
        subject: document.getElementById('task-subject').value,
        type: document.getElementById('task-type').value,
        goal: document.getElementById('task-goal').value,
        doutrina: document.getElementById('task-doutrina').checked,
        juris: document.getElementById('task-juris').checked,
        lei: document.getElementById('task-lei').checked,
        done: false
      };
      state.schedule.push(newTask);
      selectedScheduleDay = newTask.day;
      saveState();
      closeModal('modal-task');
      e.target.reset();
      renderAll();
      showToast("Meta adicionada ao cronograma!");
    }

    function saveQuestionLog(e) {
      e.preventDefault();
      const total = Number(document.getElementById('q-total').value);
      const correct = Number(document.getElementById('q-correct').value);
      if (correct > total) { alert("Acertos não podem exceder resolvidas."); return; }
      recordActivityToday();
      const log = {
        id: Date.now(),
        date: new Date().toLocaleDateString('pt-BR'),
        subject: document.getElementById('q-subject').value,
        type: document.getElementById('q-type').value,
        total,
        correct,
        doutrina: document.getElementById('q-doutrina').checked,
        juris: document.getElementById('q-juris').checked,
        lei: document.getElementById('q-lei').checked,
        notes: document.getElementById('q-notes').value.trim()
      };
      state.questionLogs.push(log);
      saveState();
      closeModal('modal-question');
      e.target.reset();
      renderAll();
      showToast(`Registrado: ${correct}/${total} em ${log.subject}!`);
    }

    function deleteQuestionLog(id) {
      state.questionLogs = state.questionLogs.filter(l => l.id !== id);
      saveState();
      renderAll();
    }

    function addCustomReminder(e) {
      e.preventDefault();
      state.reminders.push({
        id: Date.now(),
        time: document.getElementById('rem-time').value,
        text: document.getElementById('rem-text').value.trim()
      });
      saveState();
      e.target.reset();
      renderReminders();
      showToast("Lembrete salvo!");
    }

    function deleteReminder(id) {
      state.reminders = state.reminders.filter(r => r.id !== id);
      saveState();
      renderReminders();
    }

    // ==========================================
    // 7. TIMER POMODORO
    // ==========================================
    let timerSeconds = 50 * 60;
    let timerInitialMins = 50;
    let timerInterval = null;

    function playBeep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } catch (e) {}
    }

    function updateTimerDisplay() {
      const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
      const s = String(timerSeconds % 60).padStart(2, '0');
      document.getElementById('timer-display').textContent = `${m}:${s}`;
    }

    function changeTimerMode() {
      pauseTimer();
      timerInitialMins = Number(document.getElementById('timer-mode').value);
      timerSeconds = timerInitialMins * 60;
      updateTimerDisplay();
      document.getElementById('timer-status').textContent = "Tempo ajustado.";
    }

    function startTimer() {
      if (timerInterval) return;
      document.getElementById('timer-status').textContent = "Foco total! Bons estudos.";
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          pauseTimer();
          recordActivityToday();
          state.studyMinutes = (state.studyMinutes || 0) + timerInitialMins;
          saveState();
          renderDashboard();
          playBeep();
          sendSystemNotification("⏱️ Tempo Concluído!", `Você focou ${timerInitialMins} minutos! Faça uma pausa ou resolva questões.`);
          document.getElementById('timer-status').textContent = "Bloco finalizado! 🎉";
        }
      }, 1000);
    }

    function pauseTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      document.getElementById('timer-status').textContent = "Timer pausado.";
    }

    function resetTimer() {
      pauseTimer();
      timerInitialMins = Number(document.getElementById('timer-mode').value);
      timerSeconds = timerInitialMins * 60;
      updateTimerDisplay();
      document.getElementById('timer-status').textContent = "Pronto para iniciar seus estudos.";
    }

    // ==========================================
    // 8. NOTIFICAÇÕES & BACKUP
    // ==========================================
    function showToast(msg) {
      const container = document.getElementById('toast-container');
      const div = document.createElement('div');
      div.className = "bg-slate-900 text-white text-sm px-4 py-3 rounded-xl shadow-lg border-l-4 border-amber-500 pointer-events-auto";
      div.textContent = msg;
      container.appendChild(div);
      setTimeout(() => div.remove(), 4000);
    }

    function requestNotificationPermission() {
      if (!("Notification" in window)) {
        showToast("Alertas internos ativados.");
        return;
      }
      Notification.requestPermission().then(perm => {
        renderReminders();
        if (perm === "granted") sendSystemNotification("⚖️ JurisFoco 2.0 Ativado", "Alertas prontos para os horários de estudo!");
        else showToast("Usando alertas sonoros e visuais internos.");
      });
    }

    function sendSystemNotification(title, body) {
      playBeep();
      showToast(`${title} — ${body}`);
      if ("Notification" in window && Notification.permission === "granted") {
        try { new Notification(title, { body }); } catch (e) {}
      }
    }

    function testNotification() {
      sendSystemNotification("🔔 Lembrete JurisFoco 2.0", "Hora de revisar Doutrina, Jurisprudência e Lei Seca!");
    }

    setInterval(() => {
      const now = new Date();
      const hhmm = now.toTimeString().slice(0, 5);
      const day = now.getDay();
      const key = `${day}-${hhmm}`;
      if (state.lastNotifiedMinute === key) return;

      const matchingTasks = state.schedule.filter(t => t.day === day && t.time === hhmm && !t.done);
      const matchingReminders = state.reminders.filter(r => r.time === hhmm);

      if (matchingTasks.length > 0 || matchingReminders.length > 0) {
        state.lastNotifiedMinute = key;
        saveState();
        matchingTasks.forEach(t => sendSystemNotification(`📚 Hora de ${t.subject}`, `${t.type}: ${t.goal}`));
        matchingReminders.forEach(r => sendSystemNotification("⏰ Lembrete JurisFoco", r.text));
      }
    }, 20000);

    function exportData() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jurisfoco2-backup-${new Date().toISOString().slice(0,10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }

    function importData(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed.schedule && parsed.questionLogs) {
            state = { ...createDefaultState(), ...parsed };
            saveState();
            applyDarkMode();
            renderAll();
            showToast("Backup restaurado com sucesso!");
          }
        } catch { alert("Arquivo inválido."); }
      };
      reader.readAsText(file);
    }

    function resetToDefault() {
      if (confirm("Deseja restaurar o cronograma padrão? Seus dados atuais serão substituídos.")) {
        state = createDefaultState();
        saveState();
        applyDarkMode();
        renderAll();
        showToast("Sistema restaurado para o padrão 2.0.");
      }
    }

    // Inicializar
    applyDarkMode();
    populateDropdowns();
    updateTimerDisplay();
    switchTab('hoje');
  </script>
</body>
</html>

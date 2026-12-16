/* Central SuperAdds · Cérebro (IA) · montado em 16/12/2026 03:06 (central/montar.py). Não edite aqui: edite ui/ e paginas/. */
(function () {
"use strict";
var CFG = {"pagina": "ia", "titulo": "Cérebro (IA)", "alvo": "central-superadds", "porteiro": "https://superadds-central.mkt-7c4.workers.dev", "dados": ["https://raw.githubusercontent.com/SupertrocoWeb/painel/main/central/ia.json", "https://cdn.jsdelivr.net/gh/SupertrocoWeb/painel@main/central/ia.json"], "sessao_continua": false, "paginas": [{"id": "inicio", "nome": "Início", "icone": "casa", "url": "https://supertroco-4.rds.land/inicio"}, {"id": "aovivo", "nome": "Ao vivo", "icone": "tv", "url": "https://retail-media.superadds.com.br/super-adds-ao-vivo"}, {"id": "conversas", "nome": "Conversas", "icone": "conversa", "url": "https://retail-media.superadds.com.br/superadds-conversas", "abas": [{"id": "anunciantes", "nome": "Anunciantes"}, {"id": "supertroco", "nome": "Supertroco"}]}, {"id": "personas", "nome": "Personas", "icone": "pessoas", "url": "https://retail-media.superadds.com.br/super-adds-personas", "abas": [{"id": "visao", "nome": "Visão geral"}, {"id": "comportamento", "nome": "Comportamento"}, {"id": "rotina", "nome": "Rotina"}, {"id": "pessoas", "nome": "Pessoas"}, {"id": "conversas", "nome": "Conversas"}]}, {"id": "financeiro", "nome": "Financeiro", "icone": "carteira", "url": "https://retail-media.superadds.com.br/superadds-financeiro"}, {"id": "estrategia", "nome": "Estratégia", "icone": "alvo", "url": "https://retail-media.superadds.com.br/superadds-estrategias"}, {"id": "ia", "nome": "Cérebro (IA)", "icone": "ia", "url": "https://retail-media.superadds.com.br/superadds-ia-brain", "abas": [{"id": "visao", "nome": "Visão geral"}, {"id": "por-dentro", "nome": "Por dentro"}]}, {"id": "dev", "nome": "Desenvolvedor", "icone": "codigo", "url": "https://retail-media.superadds.com.br/superadds-for-devs"}, {"id": "orcamento", "nome": "Orçamento", "icone": "calc", "url": "https://retail-media.superadds.com.br/superadds-base"}]};
var CSS = "/* kit.css — visual da Central SuperAdds (todas as páginas). Embutido em cada página pelo montar.py.\n   Escuro por padrão (como a referência), com opção clara. As cores de série são a paleta validada\n   (claro x escuro); as de situação nunca aparecem sem ícone e texto. */\n:host{all:initial;display:block}\n*{box-sizing:border-box;margin:0;padding:0}\n[hidden]{display:none !important}\n\n.sa{\n  --plano:#0f1821; --sup:#172330; --sup2:#1e2c3b; --lateral:#080d12; --borda:rgba(255,255,255,.07);\n  --tinta:#eef3f6; --tinta2:#b6c3ce; --mudo:#8696a5; --grade:#243444; --eixo:#35485c; --trilho:#2b3d50;\n  --marca:#22c3c1; --marca2:#5fe0dc; --marca-tinta:#04211f; --marca-suave:rgba(34,195,193,.12);\n  --faixa:linear-gradient(100deg,#0d8a68 0%,#12a3a0 42%,#1b78c9 100%);\n  --s1:#3987e5; --s2:#d95926; --s3:#199e70; --s4:#c98500; --s5:#d55181; --s6:#008300; --s7:#9085e9; --s8:#e66767;\n  --bom:#0ca30c; --atencao:#fab219; --serio:#ec835a; --critico:#d03b3b; --sobe:#0ca30c;\n  --aviso-fundo:rgba(250,178,25,.10); --aviso-borda:rgba(250,178,25,.35); --aviso-tinta:#f6cf7a;\n  --info-fundo:rgba(57,135,229,.10); --info-borda:rgba(57,135,229,.35); --info-tinta:#a9c9f3;\n  --bom-tinta:#7ad97a; --bom-fundo:rgba(12,163,12,.14); --bom-borda:rgba(12,163,12,.5);\n  --atencao-tinta:#f6cf7a; --atencao-fundo:rgba(250,178,25,.12); --atencao-borda:rgba(250,178,25,.5);\n  --critico-tinta:#ffa3a3; --critico-fundo:rgba(208,59,59,.16); --critico-borda:rgba(208,59,59,.55);\n  --sombra:0 1px 2px rgba(0,0,0,.3),0 8px 24px rgba(0,0,0,.25);\n  --disp:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif;\n  --corpo:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;\n  color-scheme:dark;\n  position:fixed;inset:0;z-index:2147480000;overflow:hidden;\n  display:grid;grid-template-columns:232px minmax(0,1fr);\n  background:var(--plano);color:var(--tinta);font-family:var(--corpo);font-size:14px;line-height:1.5;\n  -webkit-font-smoothing:antialiased;text-align:left;\n}\n.sa.claro{\n  --plano:#f1f4f7; --sup:#fcfcfb; --sup2:#f3f6f8; --lateral:#0b1620; --borda:rgba(11,11,11,.09);\n  --tinta:#0b0b0b; --tinta2:#52514e; --mudo:#6c6b66; --grade:#e3e6e9; --eixo:#c3c2b7; --trilho:#e3e6e9;\n  --marca:#0f9c9a; --marca2:#15b8b6; --marca-tinta:#ffffff; --marca-suave:rgba(15,156,154,.10);\n  --s1:#2a78d6; --s2:#eb6834; --s3:#1baf7a; --s4:#eda100; --s5:#e87ba4; --s6:#008300; --s7:#6250d6; --s8:#e34948;\n  --sobe:#006300;\n  --aviso-fundo:#fdf6e7; --aviso-borda:#f1e1bd; --aviso-tinta:#7a5208;\n  --info-fundo:#eef5fd; --info-borda:#cfe1f8; --info-tinta:#1d4f8f;\n  --bom-tinta:#006300; --bom-fundo:#e9f6e9; --bom-borda:#b4dfb4;\n  --atencao-tinta:#7a5208; --atencao-fundo:#fdf6e7; --atencao-borda:#ecd7a6;\n  --critico-tinta:#a61f1f; --critico-fundo:#fdeeee; --critico-borda:#efbcbc;\n  --sombra:0 1px 2px rgba(16,24,40,.05),0 6px 18px rgba(16,24,40,.06);\n  color-scheme:light;\n}\nbutton,input,select{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:2px solid var(--marca);outline-offset:2px}\na{color:inherit;text-decoration:none}\n.num{font-variant-numeric:tabular-nums}\n\n/* ------------------------------------------------------------- barra lateral */\n.lado{background:var(--lateral);color:#dfe8ee;display:flex;flex-direction:column;min-height:0;overflow-y:auto;\n  border-right:1px solid rgba(255,255,255,.05)}\n.logo{display:flex;align-items:center;gap:11px;padding:22px 20px 26px}\n.logo .sig{width:36px;height:36px;border-radius:10px;background:var(--faixa);display:grid;place-items:center;flex:0 0 auto}\n.logo .sig svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2.2}\n.logo b{font-family:var(--disp);font-weight:800;font-size:15px;letter-spacing:-.01em;display:block;line-height:1.15}\n.logo small{font-size:11px;color:#8ea0ae;display:block}\n.nav{display:flex;flex-direction:column;gap:2px;padding:0 10px}\n.nav a{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;color:#aebdc8;font-size:13.5px;\n  font-weight:500;transition:background .15s,color .15s;position:relative}\n.nav a svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.9;flex:0 0 auto}\n.nav a:hover{background:rgba(255,255,255,.05);color:#fff}\n.nav a.ativa{background:rgba(34,195,193,.14);color:#fff}\n.nav a.ativa::before{content:\"\";position:absolute;left:-10px;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:#22c3c1}\n.nav a span{white-space:nowrap}\n.nav a.sub{padding:6px 12px 6px 42px;font-size:12.5px;color:#8ea0ae}\n.nav a.sub.ativa{background:transparent;color:#5fe0dc}\n.nav a.sub.ativa::before{top:6px;bottom:6px}\n.nav a.sub[aria-disabled]{opacity:.6}\n.nav a .em-breve{margin-left:auto;font-size:9.5px;color:#7d8f9d;border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:0 6px;line-height:16px}\n.lado .rodape{margin-top:auto;padding:16px 14px 18px;display:flex;flex-direction:column;gap:8px;font-size:12px;color:#8ea0ae}\n.lado .rodape .linha{display:flex;align-items:center;gap:8px}\n.lado .rodape button{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);color:#cfdbe3;border-radius:9px;\n  padding:7px 10px;font-size:12px;display:flex;align-items:center;gap:8px;width:100%}\n.lado .rodape button:hover{background:rgba(255,255,255,.09);color:#fff}\n.lado .rodape svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2}\n.relogio{display:flex;align-items:center;gap:7px}\n.relogio i{width:7px;height:7px;border-radius:50%;background:#22c3c1;display:inline-block}\n\n/* ------------------------------------------------------------- conteúdo */\n.corpo{overflow-y:auto;overflow-x:hidden;min-width:0;min-height:0;scroll-behavior:smooth}   /* tabela larga rola dentro da caixa dela */\n/* O conteúdo vai até 1760px e fica no centro (telas grandes); a faixa alinha o texto com ele */\n.faixa{background:var(--faixa);color:#fff;padding:26px max(34px, calc((100% - 1760px) / 2 + 34px)) 30px;position:relative;overflow:hidden}\n.faixa::after{content:\"\";position:absolute;right:-80px;top:-120px;width:420px;height:420px;border-radius:50%;\n  background:radial-gradient(closest-side,rgba(255,255,255,.16),transparent);pointer-events:none}\n.faixa .trilha{font-size:12px;opacity:.85;margin-bottom:6px}\n.faixa h1{font-family:var(--disp);font-weight:800;font-size:26px;letter-spacing:-.02em;line-height:1.15}\n.faixa .sub{font-size:13.5px;opacity:.92;margin-top:5px;max-width:760px}\n.faixa .meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;position:relative;z-index:1}\n.faixa .pilula{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:4px 11px;\n  font-size:12px;display:inline-flex;align-items:center;gap:6px;backdrop-filter:blur(4px)}\n.miolo{padding:24px 34px 48px;max-width:1760px;margin:0 auto;overflow-wrap:anywhere}   /* nome comprido de template quebra em vez de vazar */\n\n.secao{display:flex;align-items:baseline;gap:10px;margin:30px 0 12px}\n.secao:first-child{margin-top:0}\n.secao h2{font-family:var(--disp);font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--tinta2)}\n.secao span{font-size:12px;color:var(--mudo)}\n\n/* Grades que se ajustam ao espaço que TÊM (não à tela): no máximo N colunas, e menos quando o lugar aperta — assim\n   os quadros dentro de um cartão estreito descem para a linha de baixo em vez de ficarem espremidos */\n.grade{display:grid;gap:14px}\n.g2{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(260px,calc((100% - 14px) / 2))),1fr))}\n.g3{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(220px,calc((100% - 28px) / 3))),1fr))}\n.g4{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(160px,calc((100% - 42px) / 4))),1fr))}\n.g5{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(150px,calc((100% - 56px) / 5))),1fr))}\n.g-12{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}\n.g-21{grid-template-columns:minmax(0,2fr) minmax(0,1fr)}\n\n.cartao{background:var(--sup);border:1px solid var(--borda);border-radius:14px;padding:18px 20px;box-shadow:var(--sombra);min-width:0}\n.cartao .topo{display:flex;align-items:flex-start;justify-content:space-between;gap:8px 10px;margin-bottom:12px;flex-wrap:wrap}\n.cartao .topo > div:first-child{flex:1 1 180px;min-width:0}\n.cartao h3{font-family:var(--disp);font-weight:700;font-size:14.5px;letter-spacing:-.005em}\n.cartao .cap{font-size:12px;color:var(--mudo);margin-top:2px;line-height:1.45}\n.cartao .acao{font-size:12px;color:var(--marca);font-weight:600;white-space:nowrap;display:inline-flex;align-items:center;gap:4px}\n.cartao .acao:hover{text-decoration:underline}\n\n/* número em destaque com barra de cor embaixo (como na referência) */\n.tile{background:var(--sup);border:1px solid var(--borda);border-radius:14px;padding:16px 18px 18px;box-shadow:var(--sombra);\n  position:relative;overflow:hidden;min-width:0}\n.tile::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--barra,var(--marca))}\n.tile .rot{font-size:12px;color:var(--tinta2);font-weight:500}\n.tile .val{font-family:var(--disp);font-weight:700;font-size:26px;letter-spacing:-.02em;line-height:1.15;margin-top:6px}\n.tile{container-type:inline-size}\n@container (max-width:190px){ .tile .val{font-size:21px} }\n.tile .val small{font-size:14px;font-weight:600;color:var(--tinta2);margin-left:4px}\n.tile .nota{font-size:12px;color:var(--mudo);margin-top:6px;line-height:1.4}\n.tile .nota b{color:var(--tinta2);font-weight:600}\n\n.aviso{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--aviso-borda);background:var(--aviso-fundo);color:var(--aviso-tinta);\n  border-radius:12px;padding:11px 14px;font-size:13px;margin-bottom:14px}\n.aviso.info{border-color:var(--info-borda);background:var(--info-fundo);color:var(--info-tinta)}\n.aviso svg{width:17px;height:17px;flex:0 0 auto;stroke:currentColor;fill:none;stroke-width:2;margin-top:1px}\n\n/* legenda */\n.legenda{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12px;color:var(--tinta2);margin-top:10px}\n.legenda span{display:inline-flex;align-items:center;gap:6px}\n.legenda i{width:10px;height:10px;border-radius:3px;display:inline-block}\n\n/* gráficos */\nsvg.graf{display:block;width:100%;height:auto;overflow:visible}\nsvg.graf text{font-family:var(--corpo);fill:var(--mudo);font-size:11px}\nsvg.graf .grade-l{stroke:var(--grade);stroke-width:1}\nsvg.graf .base{stroke:var(--eixo);stroke-width:1}\nsvg.graf .alvo{cursor:pointer;fill:transparent}\nsvg.graf .realce{fill:var(--tinta);opacity:0;transition:opacity .12s}\nsvg.graf g.col:hover .realce{opacity:.06}\n\n/* mostrador */\n.mostrador{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:center}\n.mostrador .lado-t .grande{font-family:var(--disp);font-weight:800;font-size:31px;letter-spacing:-.025em;line-height:1.05}\n.mostrador .lado-t .rot{font-size:13px;color:var(--tinta2);margin-top:4px}\n.mostrador .pares{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}\n.mostrador .par{border-left:3px solid var(--cor,var(--marca));padding-left:10px}\n.mostrador .par b{font-family:var(--disp);font-size:16px;font-weight:700;display:block;line-height:1.2;white-space:nowrap}\n.mostrador svg.graf{max-width:270px;margin:0 auto}\n.rosca svg.graf{max-width:180px;margin:0 auto}\n.mostrador .par span{font-size:12px;color:var(--mudo)}\n.saldo .rot{font-size:12px;color:var(--tinta2);font-weight:500}\n.saldo .val{font-family:var(--disp);font-weight:700;font-size:26px;letter-spacing:-.02em;line-height:1.15;margin-top:4px}\n.saldo .val small{font-size:13px;font-weight:600;color:var(--tinta2);margin-left:6px}\n.trilho{height:8px;border-radius:999px;background:var(--trilho);margin-top:16px;position:relative;overflow:visible}\n.trilho .cheio{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--marca)}\n.trilho .marco{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--tinta);border-radius:2px}\n.trilho-leg{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mudo);margin-top:8px}\n\n/* rosca */\n.rosca{display:grid;grid-template-columns:160px minmax(0,1fr);gap:22px;align-items:center}\n.rosca ul{list-style:none;display:flex;flex-direction:column;gap:12px}\n.rosca li{display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:10px;align-items:baseline}\n.rosca li i{width:12px;height:12px;border-radius:3px;display:inline-block;transform:translateY(1px)}\n.rosca li b{font-weight:600}\n.rosca li .v{font-variant-numeric:tabular-nums;font-weight:600;text-align:right}\n.rosca li small{display:block;color:var(--mudo);font-size:11.5px}\n\n/* barras horizontais */\n.barras{display:flex;flex-direction:column;gap:12px}\n.barra .linha{display:flex;justify-content:space-between;gap:10px;font-size:13px;margin-bottom:5px}\n.barra .linha span{color:var(--tinta2)}\n.barra .linha b{font-variant-numeric:tabular-nums;font-weight:600}\n.barra .linha b small{color:var(--mudo);font-weight:500;margin-left:6px}\n.barra .t{height:10px;border-radius:0 4px 4px 0;background:var(--grade);position:relative}\n.barra .t i{position:absolute;left:0;top:0;bottom:0;border-radius:0 4px 4px 0;display:block}\n\n/* tabela */\n.tabela-caixa{overflow-x:auto;border:1px solid var(--borda);border-radius:12px}\ntable.t{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums;min-width:760px}\ntable.t th{position:sticky;top:0;background:var(--sup2);color:var(--tinta2);font-weight:600;text-align:right;padding:9px 12px;\n  border-bottom:1px solid var(--borda);white-space:nowrap;font-size:11.5px;letter-spacing:.01em}\ntable.t td{padding:8px 12px;border-bottom:1px solid var(--borda);text-align:right;white-space:nowrap}\ntable.t th:first-child,table.t td:first-child{text-align:left}\ntable.t tr:last-child td{border-bottom:0}\ntable.t tr:hover td{background:var(--marca-suave)}\ntable.t tfoot td{font-weight:700;background:var(--sup2)}\n.ok{color:var(--sobe);display:inline-flex;align-items:center;gap:4px}\n.ok svg,.dif svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2.4}\n.dif{color:var(--serio);display:inline-flex;align-items:center;gap:4px}\n\n/* atalhos */\n.atalho{display:flex;gap:14px;align-items:flex-start;transition:border-color .15s,transform .15s}\n.atalho:hover{border-color:var(--marca);transform:translateY(-1px)}\n.atalho .ic{width:40px;height:40px;border-radius:11px;background:var(--marca-suave);color:var(--marca);display:grid;place-items:center;flex:0 0 auto}\n.atalho .ic svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.9}\n.atalho b{font-family:var(--disp);font-size:14.5px;display:block}\n.atalho p{font-size:12.5px;color:var(--mudo);margin-top:3px;line-height:1.45}\n\n/* abas numa linha */\n.abas{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;min-width:0;max-width:100%}\n.abas button{background:var(--sup);border:1px solid var(--borda);color:var(--tinta2);border-radius:999px;padding:7px 14px;font-size:13px;\n  font-weight:600;display:inline-flex;align-items:center;gap:7px;transition:background .15s,border-color .15s,color .15s}\n.abas button:hover{border-color:var(--marca);color:var(--tinta)}\n.abas button.on{background:var(--marca);border-color:var(--marca);color:var(--marca-tinta)}\n.abas button i{width:9px;height:9px;border-radius:50%;display:inline-block}\n.abas button small{font-weight:500;opacity:.75;font-size:11.5px}\n.abas.parceiros{background:var(--sup);border:1px solid var(--borda);border-radius:14px;padding:6px;gap:4px;box-shadow:var(--sombra)}\n.abas.parceiros button{border:0;background:transparent;border-radius:10px;padding:9px 16px;font-size:13.5px;white-space:nowrap;flex:0 0 auto}\n.abas.parceiros button.on{background:var(--marca);color:var(--marca-tinta)}\n.abas.meses button{padding:5px 12px;font-size:12px}\n\n/* \"o que você quer ver hoje?\" */\n.pergunta{font-family:var(--disp);font-weight:800;font-size:18px;letter-spacing:-.01em;margin:0 0 12px}\n.escolhas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:22px}\n.escolha{background:var(--sup);border:1px solid var(--borda);border-radius:14px;padding:14px 16px;text-align:left;box-shadow:var(--sombra);\n  display:flex;gap:12px;align-items:flex-start;transition:border-color .15s,transform .15s;color:var(--tinta);position:relative}\n.escolha:hover{border-color:var(--marca);transform:translateY(-1px)}\n.escolha.on{border-color:var(--marca);box-shadow:0 0 0 1px var(--marca),var(--sombra)}\n.escolha .ic{width:36px;height:36px;border-radius:10px;background:var(--marca-suave);color:var(--marca);display:grid;place-items:center;flex:0 0 auto}\n.escolha .ic svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.9}\n.escolha b{font-family:var(--disp);font-size:14px;display:block}\n.escolha span{font-size:12px;color:var(--mudo);display:block;margin-top:2px;line-height:1.4}\n.escolha em{font-style:normal;font-family:var(--disp);font-weight:700;font-size:15px;color:var(--tinta);display:block;margin-top:6px}\n\n/* selos (sempre com texto) */\n.selo{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:600;\n  border:1px solid var(--borda);color:var(--tinta2);background:var(--sup2);white-space:nowrap}\n.selo svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.4}\n.selo.bom{color:var(--sobe);border-color:currentColor;background:transparent}\n.selo.ruim{color:var(--serio);border-color:currentColor;background:transparent}\n.selo.marca{color:var(--marca);border-color:currentColor;background:transparent}\n\n/* listas do plano e do recibo */\n.plano{display:flex;flex-direction:column;gap:10px}\n.item-plano{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:12px;align-items:start;padding:14px 16px;border:1px solid var(--borda);\n  border-radius:12px;background:var(--sup)}\n.item-plano .n{width:30px;height:30px;border-radius:9px;background:var(--marca-suave);color:var(--marca);display:grid;place-items:center;font-weight:800;font-family:var(--disp)}\n.item-plano .n svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2.4}\n.item-plano h4{font-family:var(--disp);font-size:14.5px;font-weight:700}\n.item-plano .onde{font-size:12.5px;color:var(--tinta2);margin-top:2px;display:flex;flex-wrap:wrap;gap:6px 12px}\n.item-plano .porque{font-size:13px;color:var(--tinta);margin-top:8px;line-height:1.5}\n.item-plano .lado-d{text-align:right;display:flex;flex-direction:column;gap:6px;align-items:flex-end}\n.item-plano .lado-d b{font-family:var(--disp);font-size:20px}\n.item-plano .lado-d small{font-size:11.5px;color:var(--mudo)}\n.recibo{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:12px;line-height:1.55;background:var(--sup2);border:1px dashed var(--eixo);\n  border-radius:12px;padding:16px 18px;white-space:pre;overflow:auto;max-height:520px;color:var(--tinta)}\n\n/* desenvolvedor */\n.kv{display:grid;grid-template-columns:minmax(120px,auto) minmax(0,1fr);gap:7px 16px;font-size:13px}\n.kv dt{color:var(--mudo)}\n.kv dd{color:var(--tinta);font-variant-numeric:tabular-nums;word-break:break-word}\n.kv dd code,.cod{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:12px;background:var(--sup2);border:1px solid var(--borda);\n  border-radius:6px;padding:1px 6px}\npre.codigo{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:11.5px;line-height:1.5;background:#0a1016;color:#d6e2ea;\n  border:1px solid var(--borda);border-radius:10px;padding:12px 14px;overflow:auto;max-height:340px;white-space:pre-wrap;word-break:break-word}\n.form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.form label{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--tinta2);font-weight:600}\n.form input,.form select{background:var(--sup2);border:1px solid var(--borda);border-radius:9px;padding:9px 11px;font-size:13px;color:var(--tinta);min-width:0}\n.form .larga{grid-column:1 / -1}\n.botao{background:var(--marca);color:var(--marca-tinta);border:0;border-radius:10px;padding:9px 16px;font-weight:700;font-size:13px;\n  display:inline-flex;align-items:center;gap:7px;white-space:nowrap;flex:0 0 auto}\n.botao.sec{background:var(--sup2);color:var(--tinta);border:1px solid var(--borda)}\n.botao:hover{filter:brightness(1.07)}\n.botao[disabled]{opacity:.55;cursor:wait}\n.botao svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2}\n.consultas{display:flex;flex-direction:column;gap:8px}\n.consulta{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 12px;border:1px solid var(--borda);border-radius:10px;background:var(--sup2)}\n.consulta .m{font-family:ui-monospace,Consolas,monospace;font-size:11px;font-weight:700;color:var(--marca);border:1px solid currentColor;border-radius:5px;padding:0 5px}\n.consulta .u{font-family:ui-monospace,Consolas,monospace;font-size:12px;color:var(--tinta2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.estado-vivo{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--tinta2)}\n.estado-vivo i{width:8px;height:8px;border-radius:50%;background:var(--mudo);display:inline-block}\n.estado-vivo.ok i{background:var(--bom)}\n.estado-vivo.falha i{background:var(--critico)}\n.linha-tempo{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n.linha-tempo span{font-size:12px;border:1px solid var(--borda);border-radius:999px;padding:3px 10px;color:var(--mudo)}\n.linha-tempo span.feito{color:var(--sobe);border-color:currentColor}\n\n/* bloco retrátil */\n.retratil{background:var(--sup);border:1px solid var(--borda);border-radius:14px;box-shadow:var(--sombra);margin-bottom:12px;min-width:0}\n.retratil > .cab{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;padding:14px 18px;\n  background:transparent;border:0;border-radius:14px;text-align:left;color:var(--tinta)}\n.retratil > .cab:hover{background:var(--marca-suave)}\n.retratil > .cab:focus-visible{outline:2px solid var(--marca);outline-offset:-2px}\n.retratil .seta{width:26px;height:26px;border-radius:8px;background:var(--sup2);display:grid;place-items:center;color:var(--tinta2)}\n.retratil .seta svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.2;transition:transform .15s}\n.retratil.aberto > .cab .seta svg{transform:rotate(90deg)}\n.retratil .tit{display:flex;align-items:center;gap:10px;min-width:0}\n.retratil .tit .ic{width:34px;height:34px;border-radius:10px;background:var(--marca-suave);color:var(--marca);display:grid;place-items:center;flex:0 0 auto}\n.retratil .tit .ic svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.9}\n.retratil.leve .tit .ic{width:28px;height:28px;border-radius:8px}\n.retratil.leve .tit .ic svg{width:15px;height:15px}\n.retratil .tit b{font-family:var(--disp);font-weight:700;font-size:15px;display:block;line-height:1.25}\n.retratil .tit small{display:block;font-size:12px;color:var(--mudo);margin-top:2px;line-height:1.4}\n.retratil .dir{display:flex;gap:18px;align-items:center;justify-content:flex-end;flex-wrap:wrap}\n.retratil > .conteudo{padding:16px 18px 18px;border-top:1px solid var(--borda)}\n.retratil:not(.aberto) > .conteudo{display:none}\n.retratil.leve{box-shadow:none;background:var(--sup2);margin-bottom:8px;border-radius:12px}\n.retratil.leve > .cab{padding:10px 14px;border-radius:12px}\n.retratil.leve > .cab .seta{background:var(--sup)}\n.retratil.leve .tit b{font-size:13.5px}\n.retratil.leve > .conteudo{padding:12px 14px 14px}\n.mini{display:flex;flex-direction:column;align-items:flex-end;line-height:1.2}\n.mini b{font-family:var(--disp);font-weight:700;font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}\n.mini small{font-size:11px;color:var(--mudo);white-space:nowrap}\n\n/* etiqueta de situação (sempre com ícone e texto) */\n.tag{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:2px 9px 2px 7px;font-size:11.5px;font-weight:600;\n  white-space:nowrap;border:1px solid var(--borda);color:var(--tinta2);background:var(--sup2);line-height:1.5}\n.tag svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.4;flex:0 0 auto}\n.tag.bom{color:var(--bom-tinta);background:var(--bom-fundo);border-color:var(--bom-borda)}\n.tag.atencao{color:var(--atencao-tinta);background:var(--atencao-fundo);border-color:var(--atencao-borda)}\n.tag.critico{color:var(--critico-tinta);background:var(--critico-fundo);border-color:var(--critico-borda)}\n.tags{display:flex;flex-wrap:wrap;gap:6px}\n\n/* uso de limites */\n.uso{display:flex;flex-direction:column;gap:6px;padding:11px 0;border-bottom:1px solid var(--borda)}\n.uso:last-child{border-bottom:0}\n.uso .linha{display:flex;justify-content:space-between;gap:2px 10px;font-size:13px;flex-wrap:wrap}\n.uso .linha span{color:var(--tinta2);min-width:0}\n.uso .linha small{color:var(--mudo);font-weight:500}\n.uso .linha b{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}\n.uso .t{height:8px;border-radius:999px;background:var(--trilho);overflow:hidden}\n.uso .t i{display:block;height:100%;border-radius:999px;background:var(--marca)}\n.uso .pct{font-size:11px;color:var(--mudo)}\n\n/* filtros numa linha */\n.filtros{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:16px}\n.filtros label{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--mudo);font-weight:600;flex:1 1 150px;min-width:140px;max-width:250px}\n.filtros select,.filtros input{background:var(--sup);border:1px solid var(--borda);border-radius:9px;padding:8px 10px;font-size:13px;color:var(--tinta);\n  min-width:0;width:100%}\n.filtros select:hover,.filtros input:hover{border-color:var(--marca)}\n.filtros .botao{flex:0 0 auto}\n\n/* calendário */\n.cal .cab-cal{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:10px}\n.cal .cab-cal b{font-family:var(--disp);font-size:15px;font-weight:700}\n.cal .navs{display:flex;gap:6px}\n.cal .navs button{width:30px;height:30px;border-radius:9px;border:1px solid var(--borda);background:var(--sup2);display:grid;place-items:center;color:var(--tinta)}\n.cal .navs button[disabled]{opacity:.35;cursor:default}\n.cal .navs svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2.2}\n.cal .sem,.cal .grade-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}\n.cal .sem{font-size:11px;color:var(--mudo);text-align:center;margin-bottom:6px;text-transform:uppercase;letter-spacing:.04em}\n.cal .d{min-height:64px;border-radius:10px;border:1px solid var(--borda);padding:6px 8px;display:flex;flex-direction:column;justify-content:space-between;\n  text-align:left;color:var(--tinta);background:color-mix(in srgb,var(--s1) calc(var(--int,0) * 55%),var(--sup2));min-width:0}\n.cal .d.vazio{background:transparent;border-color:transparent}\n.cal .d.sem-dado{background:transparent;border-style:dashed;opacity:.6}\n.cal button.d:hover{border-color:var(--marca)}\n.cal .d.on{border-color:var(--marca);box-shadow:0 0 0 2px var(--marca)}\n.cal .d .n{font-size:11px;font-weight:600;color:var(--tinta2)}\n.cal .d .v{font-family:var(--disp);font-weight:700;font-size:12.5px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.01em}\n\ntable.t.compacta{min-width:0}\ntable.t.compacta th,table.t.compacta td{padding:7px 8px}\n\n/* mapa de calor em tabela */\ntable.t td.calor{background:color-mix(in srgb,var(--s1) calc(var(--int,0) * 60%),transparent)}\n\n/* paginação de tabela */\n.paginacao{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-top:10px;font-size:12.5px;color:var(--mudo);flex-wrap:wrap}\n.paginacao .navs{display:flex;gap:6px}\n\n/* texto da IA */\n.ia{border-left:3px solid var(--marca);padding:2px 0 2px 14px}\n.ia li{margin:6px 0 0 18px;font-size:13.5px;line-height:1.55}\n.ia p{font-size:13.5px;line-height:1.6}\n.retrato dt{font-family:var(--disp);font-weight:700;font-size:13px;color:var(--tinta2);margin-top:14px}\n.retrato dt:first-child{margin-top:0}\n.retrato dd{font-size:14px;line-height:1.65;margin-top:3px}\n\n/* Cérebro: cadeias de raciocínio (o porquê em elos) */\n.cadeias{display:flex;flex-direction:column;gap:12px}\n.cadeia{border:1px solid var(--borda);border-radius:14px;background:var(--sup);padding:16px 18px;box-shadow:var(--sombra);min-width:0}\n.cadeia .cab-c{display:flex;justify-content:space-between;gap:10px 16px;align-items:flex-start}\n.cadeia .quando{font-size:12px;color:var(--tinta2);font-weight:600;display:flex;gap:4px 14px;flex-wrap:wrap}\n.cadeia .quando span{display:inline-flex;align-items:center;gap:5px}\n.cadeia .quando svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2}\n.cadeia h4{font-family:var(--disp);font-size:15px;font-weight:700;line-height:1.45;margin-top:6px;max-width:900px}\n.cadeia .tags{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;flex:0 0 auto;max-width:300px}\n.elos{list-style:none;margin:12px 0 0;padding:0 0 0 2px}\n.elos li{position:relative;padding:0 0 10px 22px;font-size:13.5px;line-height:1.55}\n.elos li::before{content:\"\";position:absolute;left:4px;top:6px;width:9px;height:9px;border-radius:50%;background:var(--marca)}\n.elos li::after{content:\"\";position:absolute;left:8px;top:17px;bottom:0;width:1px;background:var(--eixo)}\n.elos li:last-child{padding-bottom:2px}\n.elos li:last-child::after{display:none}\n.elos li.ctx{color:var(--tinta2)}\n.elos li.ctx::before{background:var(--sup);border:1.5px solid var(--mudo);width:8px;height:8px}\n.elos li.fraco::before{background:var(--sup);border:1.5px solid var(--marca);width:8px;height:8px}\n.ev{display:inline-flex;align-items:center;margin-left:6px;font-size:11px;font-weight:700;color:var(--marca);border:1px solid currentColor;\n  border-radius:6px;padding:0 5px;cursor:help;vertical-align:1px;white-space:nowrap}\n.ev small{font-weight:500;color:var(--mudo);margin-left:4px}\n.cadeia .pe{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:12.5px;color:var(--tinta2);border-top:1px dashed var(--eixo);margin-top:10px;padding-top:10px}\n.cadeia .pe b{color:var(--tinta);font-weight:600}\n.revisao{font-size:12.5px;color:var(--tinta2);margin-top:10px;display:flex;gap:8px;align-items:flex-start;background:var(--sup2);border-radius:10px;padding:8px 10px}\n.revisao svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;flex:0 0 auto;margin-top:2px}\n.lista-ia{display:flex;flex-direction:column;gap:10px}\n.lista-ia > div{border:1px solid var(--borda);border-radius:12px;padding:12px 14px;background:var(--sup2)}\n.lista-ia h5{font-family:var(--disp);font-size:13.5px;font-weight:700;display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}\n.lista-ia p{font-size:13px;line-height:1.55;margin-top:4px;color:var(--tinta2)}\n.lista-ia p b{color:var(--tinta)}\n.camadas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.camadas > div{border:1px solid var(--borda);border-radius:12px;padding:14px;background:var(--sup2)}\n.camadas h5{font-family:var(--disp);font-size:13.5px;font-weight:700;margin-bottom:6px}\n.camadas p,.camadas li{font-size:12.5px;line-height:1.55;color:var(--tinta2)}\n.camadas ul{margin:0;padding-left:16px}\n/* Cérebro: os três tempos (já fizemos · estamos fazendo · vamos fazer) */\n.tempo{display:flex;flex-direction:column}\n.tempo .cab-t{display:flex;flex-direction:column;gap:2px;margin-bottom:10px}\n.tempo .cab-t .rot{font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--mudo);font-weight:700}\n.tempo .cab-t b{font-family:var(--disp);font-size:15.5px;font-weight:700}\n.tempo .grande{font-family:var(--disp);font-weight:700;font-size:30px;letter-spacing:-.02em;line-height:1.1}\n.tempo .grande small{font-size:13px;font-weight:600;color:var(--tinta2);margin-left:6px;letter-spacing:0}\n.tempo ul{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:9px}\n.tempo li{font-size:13px;line-height:1.5;padding-top:9px;border-top:1px solid var(--borda);overflow-wrap:anywhere}\n.tempo li .tag{margin-left:2px;vertical-align:middle}\n.tempo li small{font-size:11.5px}\n.tempo .aviso{margin-top:12px}\n.tempo.amanha{border-color:var(--marca);box-shadow:0 0 0 1px var(--marca),var(--sombra)}\n.tempo.amanha .cab-t .rot{color:var(--marca)}\n/* Início: Ao vivo · Meta */\n.aovivo{margin-bottom:16px}\n.av-cab{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}\n.av-cab b{font-family:var(--disp);font-size:14.5px;font-weight:700}\n.av-cab .cap{font-size:12px;color:var(--mudo)}\n.av-cab .av-status{margin-left:auto}\n.aovivo .pulso{position:relative;display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--marca);flex:0 0 auto}\n.aovivo .pulso::after{content:\"\";position:absolute;inset:-5px;border-radius:50%;border:2px solid var(--marca);opacity:0;animation:av-pulso 1.6s ease-out infinite}\n.aovivo.parado .pulso{background:var(--mudo)}\n.aovivo.parado .pulso::after{animation:none}\n@keyframes av-pulso{0%{transform:scale(.5);opacity:.9}100%{transform:scale(1.6);opacity:0}}\n.aovivo{container-type:inline-size}\n.av-grade{display:grid;grid-template-columns:minmax(0,1.1fr) repeat(3,minmax(0,1fr)) minmax(0,1.4fr);gap:12px}\n.av-bloco{background:var(--sup2);border:1px solid var(--borda);border-radius:12px;padding:12px 14px;min-width:0;display:flex;flex-direction:column}\n.av-bloco .rot{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--mudo);font-weight:700}\n.av-bloco .num{font-family:var(--disp);font-size:26px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin:4px 0 2px;line-height:1.15}\n.av-bloco .num small{font-size:12px;font-weight:600;color:var(--tinta2);margin-left:4px;letter-spacing:0}\n.av-bloco .cap{font-size:12px;color:var(--mudo);line-height:1.45}\n.av-bloco .uso{margin-top:6px}\n.av-horas{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:2px;align-items:end;height:46px;margin-top:10px}\n.av-horas .c{position:relative;height:100%;display:flex;align-items:flex-end;justify-content:center;cursor:default}\n.av-horas .o{position:absolute;bottom:0;left:8%;right:8%;background:var(--trilho);border-radius:3px 3px 0 0}\n.av-horas .h{position:relative;width:52%;background:var(--marca);border-radius:3px 3px 0 0;min-height:1px}\n.av-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}\n.av-tres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:8px}\n.av-tres div{display:flex;flex-direction:column;min-width:0}\n.av-tres b{font-family:var(--disp);font-size:24px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.15}\n.av-tres small{font-size:11.5px;color:var(--mudo);margin-top:2px}\n.av-erros-cab{font-size:11.5px;color:var(--tinta2);font-weight:600;margin-top:12px}\n.av-erros-cab small{color:var(--mudo);font-weight:500}\n.av-erros{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}\n.av-erro{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--borda);border-radius:999px;padding:3px 10px;font-size:12px;\n  background:var(--sup);color:var(--tinta2);cursor:help;font-variant-numeric:tabular-nums}\n.av-erro b{color:var(--tinta);font-weight:700}\n.av-erro .novo{font-style:normal;font-size:10.5px;font-weight:700;color:var(--atencao-tinta)}\n.av-alertas{display:flex;flex-direction:column;gap:6px;margin-top:12px}\n.av-alertas .linha{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.5}\n.av-alertas .linha .tag{flex:0 0 auto;margin-top:1px}\n/* a faixa ao vivo se arruma pelo próprio espaço (não pela tela) */\n@container (max-width:1060px){ .av-grade{grid-template-columns:repeat(3,minmax(0,1fr))} }\n@container (max-width:700px){ .av-grade{grid-template-columns:repeat(2,minmax(0,1fr))} .av-cab .av-status{margin-left:0} }\n@container (max-width:460px){ .av-grade{grid-template-columns:minmax(0,1fr)} }\n/* Cérebro: rede neural (o que observa → como pensa → o que entrega) */\n.rede{position:relative}\n.rede-svg{width:100%;max-width:1180px;height:auto;display:block;margin:0 auto}\n.rede-svg .cab{font:700 11px var(--corpo);letter-spacing:.09em;text-transform:uppercase;fill:var(--mudo)}\n.rede-svg .lig{fill:none;stroke:var(--trilho)}\n.rede-svg .fluxo{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:2 24;opacity:.9;animation:rede-fluir 2.6s linear infinite}\n.rede-svg .no{cursor:default}\n.rede-svg .no.c0{color:var(--s1)}\n.rede-svg .no.c1{color:var(--s7)}\n.rede-svg .no.c2{color:var(--s3)}\n.rede-svg .no .halo{fill:currentColor;opacity:.10}\n.rede-svg .no.c1 .halo{animation:rede-brilho 3.2s ease-in-out infinite}\n.rede-svg .no .nucleo{fill:var(--sup);stroke-width:2.2;transition:stroke-width .12s}\n.rede-svg .no:hover .nucleo{stroke-width:3.4}\n.rede-svg .nome{font:600 13px var(--corpo);fill:var(--tinta)}\n.rede-svg .valor{font:500 11.5px var(--corpo);fill:var(--tinta2)}\n@keyframes rede-fluir{to{stroke-dashoffset:-52}}\n@keyframes rede-brilho{0%,100%{opacity:.07}50%{opacity:.24}}\n.rede-lista{display:none}\n.rede-lista h5{font-family:var(--disp);font-size:13px;font-weight:700;margin-bottom:6px;display:flex;align-items:center;gap:7px}\n.rede-lista h5 i{width:10px;height:10px;border-radius:50%;display:inline-block}\n.rede-lista ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px}\n.rede-lista li{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;border-top:1px solid var(--borda);padding-top:5px}\n.rede-lista li span{color:var(--tinta2);text-align:right}\n@media (max-width:640px){ .rede-svg{display:none} .rede-lista{display:grid;gap:14px} }\n/* previsto × aconteceu (faixa prevista e o real) */\nsvg.graf .faixa-p{fill:var(--marca-suave);stroke:var(--marca);stroke-width:1}\nsvg.graf .previsto{stroke:var(--marca);stroke-width:2.2;stroke-linecap:round}\nsvg.graf .real.dentro{fill:var(--tinta);stroke:var(--sup);stroke-width:2}\nsvg.graf .real.fora{fill:var(--sup);stroke:var(--critico);stroke-width:2.6}\n.legenda i.lg-faixa{background:var(--marca-suave);border:1px solid var(--marca)}\n.legenda i.lg-prev{height:3px;border-radius:2px;background:var(--marca)}\n.legenda i.lg-dentro{border-radius:50%;background:var(--tinta)}\n.legenda i.lg-fora{border-radius:50%;background:transparent;border:2.5px solid var(--critico);width:11px;height:11px}\n/* Cérebro, Visão geral: aprendizados, linha do tempo, evolução */\n.sub-h{font-family:var(--disp);font-size:13px;font-weight:700;margin:16px 0 8px;color:var(--tinta)}\n.lista-simples{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.55;color:var(--tinta2)}\n.vit-frase{font-family:var(--disp);font-size:17px;font-weight:600;line-height:1.45;max-width:880px;color:var(--tinta)}\n.aprendi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.aprendi .item{border:1px solid var(--borda);border-radius:12px;padding:13px 14px;background:var(--sup2);display:flex;flex-direction:column;gap:8px;min-width:0}\n.aprendi .item > .tag{align-self:flex-start}\n.aprendi .item p{font-size:13.5px;line-height:1.5;color:var(--tinta);overflow-wrap:anywhere}\n.aprendi .item .rodape{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:var(--mudo);flex-wrap:wrap}\n.aprendi .forca{height:4px;border-radius:3px;background:var(--trilho);overflow:hidden}\n.aprendi .forca i{display:block;height:100%;background:var(--marca);border-radius:3px}\n.linha-tempo{list-style:none;margin:0;padding:0 0 0 14px;border-left:2px solid var(--trilho);display:flex;flex-direction:column;gap:12px}\n.linha-tempo li{position:relative;font-size:13px;line-height:1.5}\n.linha-tempo li::before{content:\"\";position:absolute;left:-20px;top:5px;width:10px;height:10px;border-radius:50%;background:var(--sup);border:2px solid var(--marca)}\n.linha-tempo li small{display:block;font-size:11.5px;color:var(--mudo);font-weight:600}\n/* Estratégia: ontem (o que o Cérebro acertou e errou) */\n.ontem-num{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:2px 0 10px}\n.ontem-num > div{background:var(--sup2);border:1px solid var(--borda);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px;min-width:0}\n.ontem-num small{font-size:10.5px;color:var(--mudo);text-transform:uppercase;letter-spacing:.07em;font-weight:700}\n.ontem-num b{font-family:var(--disp);font-size:24px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n.ontem-num span{font-size:12px;color:var(--tinta2)}\n.lista-check{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}\n.lista-check li{display:flex;align-items:flex-start;gap:9px;font-size:13px;line-height:1.5;padding-top:9px;border-top:1px solid var(--borda);overflow-wrap:anywhere}\n.lista-check li:first-child{border-top:0;padding-top:0}\n.lista-check li .tag{flex:0 0 auto;margin-top:1px}\n.semana-ontem{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}\n.dia-ontem{border:1px solid var(--borda);border-radius:12px;padding:10px;background:var(--sup2);display:flex;flex-direction:column;gap:5px;align-items:flex-start;min-width:0}\n.dia-ontem small{font-size:11.5px;color:var(--tinta2);font-weight:600;text-transform:capitalize}\n.dia-ontem span{font-size:11.5px;color:var(--mudo);font-variant-numeric:tabular-nums}\n.dia-ontem.hoje{border-color:var(--marca);box-shadow:0 0 0 1px var(--marca)}\na.link-ext{color:var(--tinta);text-decoration:underline;text-decoration-color:var(--eixo);text-underline-offset:2px}\na.link-ext:hover{text-decoration-color:var(--marca)}\n.dica .txt{white-space:normal;color:#d7e1e8}\n\n/* dica ao passar o mouse */\n.dica{position:fixed;z-index:10;pointer-events:none;background:#0b1219;color:#eef3f6;border:1px solid rgba(255,255,255,.12);\n  border-radius:10px;padding:9px 11px;font-size:12px;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:280px;\n  opacity:0;transition:opacity .1s}\n.dica.on{opacity:1}\n.dica b{display:block;font-weight:700;margin-bottom:3px}\n.dica .l{display:flex;justify-content:space-between;gap:16px;font-variant-numeric:tabular-nums}\n.dica .l span{color:#aab8c4;display:inline-flex;align-items:center;gap:6px}\n.dica .l i{width:8px;height:8px;border-radius:2px;display:inline-block}\n\n/* porteiro */\n.porta{grid-column:1 / -1;display:grid;place-items:center;background:var(--faixa);padding:16px;overflow-y:auto}\n.porta .caixa{width:100%;max-width:400px;background:rgba(8,13,18,.86);color:#eef3f6;border:1px solid rgba(255,255,255,.1);\n  border-radius:18px;padding:30px 28px;box-shadow:0 20px 60px rgba(0,0,0,.35);backdrop-filter:blur(8px)}\n.porta .logo{padding:0 0 18px}\n.porta h2{font-family:var(--disp);font-weight:800;font-size:20px;letter-spacing:-.01em}\n.porta p{font-size:13px;color:#a9b8c4;margin-top:6px}\n.porta form{display:flex;flex-direction:column;gap:10px;margin-top:18px}\n.porta input{font-size:16px;padding:12px 14px;border-radius:11px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);\n  color:#fff;letter-spacing:.12em}\n.porta input::placeholder{letter-spacing:0;color:#7f909e}\n.porta button{background:#22c3c1;color:#04211f;border:0;border-radius:11px;padding:12px;font-weight:700;font-size:14px}\n.porta button:hover{filter:brightness(1.08)}\n.porta button[disabled]{opacity:.6;cursor:wait}\n.porta .msg{min-height:20px;font-size:12.5px;color:#ffb199}\n.porta .pe{font-size:11.5px;color:#7f909e;margin-top:16px;line-height:1.5}\n.carregando{padding:80px 34px;color:var(--mudo);font-size:13px}\n\n/* celular e telas estreitas */\n/* Notebook pequeno e tablet deitado: a barra lateral vira uma coluna só de ícones (o nome aparece ao passar o mouse) */\n@media (min-width:901px) and (max-width:1180px){\n  .sa{grid-template-columns:68px minmax(0,1fr)}\n  .logo{padding:18px 0 22px;justify-content:center}\n  .logo > div{display:none}\n  .nav{padding:0 8px}\n  .nav a{justify-content:center;padding:11px 0}\n  .nav a span,.nav a .em-breve,.nav a.sub{display:none}\n  .nav a.ativa::before{left:-8px}\n  .lado .rodape{padding:12px 8px 14px}\n  .lado .rodape .relogio span,.lado .rodape button span{display:none}\n  .lado .rodape .relogio{justify-content:center}\n  .lado .rodape button{justify-content:center;padding:8px 0}\n  .miolo{padding:20px 24px 40px}\n  .faixa{padding:22px 24px 26px}\n}\n@media (max-width:900px){\n  .sa{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}\n  .lado{flex-direction:row;align-items:center;overflow-x:auto;overflow-y:hidden;border-right:0;border-bottom:1px solid rgba(255,255,255,.06)}\n  .lado .logo{padding:10px 12px}\n  .lado .logo div{display:none}\n  .nav{flex-direction:row;padding:0 4px;gap:0}\n  .nav a{padding:9px 10px;font-size:12.5px;white-space:nowrap;gap:7px}\n  .nav a.ativa::before{left:10px;right:10px;top:auto;bottom:0;width:auto;height:3px;border-radius:3px 3px 0 0}\n  .nav a .em-breve{display:none}\n  .nav a.sub{display:none}\n  .lado .rodape{margin:0 0 0 auto;flex-direction:row;padding:6px 10px;align-items:center}\n  .lado .rodape .relogio span,.lado .rodape button span{display:none}\n  .lado .rodape button{width:auto}\n  .faixa{padding:20px 16px 22px}\n  .faixa h1{font-size:22px}\n  .miolo{padding:16px 16px 40px}\n  .g-12,.g-21{grid-template-columns:minmax(0,1fr)}\n  .mostrador{grid-template-columns:minmax(0,1fr)}\n  .rosca{grid-template-columns:minmax(0,1fr);justify-items:center}\n  .rosca ul{width:100%}\n  .tile .val{font-size:22px}\n  .escolhas{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .item-plano{grid-template-columns:30px minmax(0,1fr)}\n  .item-plano .lado-d{grid-column:2;align-items:flex-start;text-align:left;flex-direction:row;flex-wrap:wrap}\n  .form{grid-template-columns:minmax(0,1fr)}\n  .abas.parceiros{flex-wrap:nowrap;overflow-x:auto}\n  .retratil > .cab{grid-template-columns:auto minmax(0,1fr);padding:12px 14px}\n  .retratil > .cab .dir{grid-column:1 / -1;justify-content:flex-start;gap:8px 14px;flex-wrap:wrap}\n  .mini{align-items:flex-start}\n  .cadeia .cab-c{flex-direction:column}\n  .cadeia .tags{justify-content:flex-start;max-width:none}\n  .camadas{grid-template-columns:minmax(0,1fr)}\n  .retratil > .conteudo{padding:14px 12px 14px}\n  .cal .sem,.cal .grade-cal{gap:4px}\n  .cal .d{min-height:50px;padding:4px 5px}\n  .cal .d .v{font-size:10.5px}\n  .filtros label{flex:1 1 140px;max-width:none}\n}\n@media (max-width:900px){ .aprendi{grid-template-columns:minmax(0,1fr)} .ontem-num b{font-size:21px} }\n\n/* ------------------------------------------------------------- Conversas (paginas/conversas.js): visual de WhatsApp Web, cores da Central */\n.wa{container-type:inline-size;height:clamp(480px,calc(100vh - 250px),940px)}\n.wa-grade{display:grid;grid-template-columns:minmax(290px,370px) minmax(0,1fr);height:100%;background:var(--sup);border:1px solid var(--borda);\n  border-radius:14px;box-shadow:var(--sombra);overflow:hidden}\n.wa svg{stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}\n.wa .tag svg{stroke-width:2.4}\n.wa mark{background:color-mix(in srgb,var(--atencao) 38%,transparent);color:inherit;border-radius:3px;padding:0 1px}\n/* lista */\n.wa-lista{display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--borda)}\n.wa-cab{padding:16px 16px 12px;display:flex;flex-direction:column;gap:10px;border-bottom:1px solid var(--borda)}\n.wa-cab-l1{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.wa-cab-l1 h2{font-family:var(--disp);font-size:18px;font-weight:800;letter-spacing:-.01em}\n.wa-resumo{font-size:12px;color:var(--mudo);margin-top:3px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.wa-vivo{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;color:var(--mudo);white-space:nowrap}\n.wa-vivo .pulso{position:relative;display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--marca)}\n.wa-vivo .pulso::after{content:\"\";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--marca);opacity:0;animation:av-pulso 1.6s ease-out infinite}\n.wa-vivo.parado .pulso{background:var(--mudo)}\n.wa-vivo.parado .pulso::after{animation:none}\n.wa-busca{display:flex;align-items:center;gap:8px;background:var(--sup2);border:1px solid var(--borda);border-radius:10px;padding:8px 11px;\n  transition:border-color .15s,box-shadow .15s}\n.wa-busca:focus-within{border-color:var(--marca);box-shadow:0 0 0 3px var(--marca-suave)}\n.wa-busca svg{width:16px;height:16px;color:var(--mudo);flex:0 0 auto}\n.wa-busca input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:var(--tinta);font:inherit;font-size:13px}\n.wa-busca input::placeholder{color:var(--mudo)}\n.wa-chips{display:flex;gap:6px;flex-wrap:wrap}\n.wa-chip{border:1px solid var(--borda);background:var(--sup2);color:var(--tinta2);border-radius:999px;padding:4px 11px;font:inherit;font-size:12px;\n  font-weight:600;cursor:pointer;display:inline-flex;gap:6px;align-items:center;transition:background .15s,border-color .15s,color .15s}\n.wa-chip:hover{color:var(--tinta);border-color:var(--eixo)}\n.wa-chip.on{background:var(--marca-suave);border-color:var(--marca);color:var(--tinta)}\n.wa-chip small{font-weight:700;color:var(--mudo);font-variant-numeric:tabular-nums}\n.wa-chip:focus-visible,.wa-voltar:focus-visible,.wa-fim:focus-visible{outline:2px solid var(--marca);outline-offset:2px}\n.wa-itens{flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain}\n.wa-item{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:11px 16px;border:0;border-bottom:1px solid var(--borda);\n  background:transparent;color:inherit;cursor:pointer;font:inherit;position:relative;transition:background .12s}\n.wa-item:hover{background:var(--sup2)}\n.wa-item.on{background:var(--marca-suave)}\n.wa-item.on::before{content:\"\";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:0 3px 3px 0;background:var(--marca)}\n.wa-item:focus-visible{outline:2px solid var(--marca);outline-offset:-2px}\n.wa-av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:0 0 auto;font-family:var(--disp);font-weight:700;font-size:15px;\n  color:var(--av);background:color-mix(in srgb,var(--av) 18%,var(--sup2));border:1px solid color-mix(in srgb,var(--av) 35%,transparent)}\n.wa-av svg{width:20px;height:20px}\n.wa-it-meio{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}\n.wa-it-l1,.wa-it-l2{display:flex;align-items:center;gap:8px;min-width:0}\n.wa-it-l1 b{flex:1;min-width:0;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.wa-it-l1 time{font-size:11.5px;color:var(--mudo);flex:0 0 auto;font-variant-numeric:tabular-nums}\n.wa-item.nova .wa-it-l1 time{color:var(--marca);font-weight:700}\n.wa-item.nova .wa-prev{color:var(--tinta2)}\n.wa-prev{flex:1;min-width:0;font-size:12.5px;color:var(--mudo);display:flex;align-items:center;gap:5px}\n.wa-prev span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.wa-prev svg{width:14px;height:14px;flex:0 0 auto}\n.wa-final{font-size:11px;color:var(--mudo);font-variant-numeric:tabular-nums;opacity:.85}\n.wa-novas{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--marca);color:var(--marca-tinta);font-size:11px;font-weight:700;\n  display:grid;place-items:center;flex:0 0 auto;font-variant-numeric:tabular-nums}\n.wa-item .tag{font-size:10.5px;padding:1px 7px 1px 5px;flex:0 0 auto}\n.wa-lista-vazia{padding:40px 22px;text-align:center;color:var(--mudo);font-size:13px;line-height:1.5}\n/* conversa */\n.wa-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative;background:var(--plano)}\n.wa-chat-topo{display:flex;align-items:center;gap:12px;padding:11px 18px;background:var(--sup);border-bottom:1px solid var(--borda);min-height:68px}\n.wa-chat-topo .quem{flex:1;min-width:0}\n.wa-chat-topo .quem b{display:block;font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.wa-chat-topo .quem small{display:block;font-size:12px;color:var(--mudo);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.wa-chat-tags{flex:0 0 auto}\n.wa-voltar{display:none;width:34px;height:34px;border-radius:50%;border:1px solid var(--borda);background:var(--sup2);color:var(--tinta2);\n  place-items:center;cursor:pointer;flex:0 0 auto}\n.wa-voltar svg{width:18px;height:18px}\n.wa-msgs{flex:1;overflow-y:auto;min-height:0;padding:16px 6% 14px;display:flex;flex-direction:column;overscroll-behavior:contain;\n  background-color:var(--plano);background-image:radial-gradient(color-mix(in srgb,var(--tinta) 7%,transparent) 1px,transparent 1.4px);background-size:22px 22px}\n.wa-dia{align-self:center;margin:14px 0 6px;position:sticky;top:0;z-index:1}\n.wa-dia span{display:inline-block;font-size:11.5px;font-weight:600;color:var(--tinta2);background:var(--sup);border:1px solid var(--borda);\n  border-radius:8px;padding:4px 11px;box-shadow:0 1px 2px rgba(0,0,0,.08)}\n.wa-b{position:relative;max-width:min(540px,76%);padding:7px 10px 6px;border-radius:10px;font-size:13.5px;line-height:1.45;margin-top:8px;\n  box-shadow:0 1px 1px rgba(0,0,0,.10);overflow-wrap:anywhere}\n.wa-b.seq{margin-top:2px}\n.wa-b.in{align-self:flex-start;background:var(--sup);border:1px solid var(--borda);border-top-left-radius:3px}\n.wa-b.out{align-self:flex-end;background:color-mix(in srgb,var(--marca) 20%,var(--sup));border:1px solid color-mix(in srgb,var(--marca) 32%,transparent);\n  border-top-right-radius:3px}\n.wa-b.in.seq{border-top-left-radius:10px}\n.wa-b.out.seq{border-top-right-radius:10px}\n.wa-b[data-dica]{cursor:help}\n.wa-txt{white-space:pre-wrap}\n.wa-vazia{color:var(--mudo)}\n.wa-h{float:right;margin:7px 0 -3px 14px;font-size:10.5px;color:var(--mudo);display:inline-flex;align-items:center;gap:3px;font-variant-numeric:tabular-nums;line-height:1}\n.wa-h svg{width:16px;height:16px;stroke-width:2.1}\n.wa-h .lida{color:var(--s1);display:inline-flex}\n.wa-h span{display:inline-flex}\n.wa-midia{display:inline-flex;align-items:center;gap:9px;color:var(--tinta2);font-weight:600}\n.wa-midia .ic{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--marca-suave);color:var(--marca);flex:0 0 auto}\n.wa-midia .ic svg{width:17px;height:17px}\n.wa-midia .i{display:inline-flex;color:var(--mudo)}\n.wa-midia .i svg{width:14px;height:14px;stroke-width:2.2}\n.wa-b.midia .wa-txt{margin-top:6px}\n.wa-botao,.wa-nossa{display:flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--mudo);margin-bottom:3px}\n.wa-botao svg,.wa-nossa svg{width:13px;height:13px}\n.wa-nossa{color:color-mix(in srgb,var(--marca) 65%,var(--tinta));margin-bottom:0}\n.wa-b .tag{margin-top:5px}\n.wa-fim{position:absolute;right:20px;bottom:64px;width:38px;height:38px;border-radius:50%;border:1px solid var(--borda);background:var(--sup);color:var(--tinta2);\n  box-shadow:var(--sombra);display:none;place-items:center;cursor:pointer;z-index:2}\n.wa-chat.longe .wa-fim{display:grid}\n.wa-fim svg{width:18px;height:18px}\n.wa-rodape{display:flex;align-items:center;gap:10px;padding:12px 18px;background:var(--sup);border-top:1px solid var(--borda);font-size:12.5px;color:var(--mudo)}\n.wa-rodape svg{width:16px;height:16px;flex:0 0 auto}\n.wa-rodape .i{margin-left:auto;display:inline-flex;cursor:help;padding:2px}\n.wa-vazio{margin:auto;max-width:420px;text-align:center;padding:30px;color:var(--mudo);font-size:13px;line-height:1.55;display:flex;flex-direction:column;\n  align-items:center;gap:10px}\n.wa-vazio .ic{width:66px;height:66px;border-radius:50%;display:grid;place-items:center;background:var(--marca-suave);color:var(--marca)}\n.wa-vazio .ic svg{width:30px;height:30px}\n.wa-vazio b{font-family:var(--disp);font-size:17px;color:var(--tinta)}\n.wa-carregando{margin:auto;color:var(--mudo);font-size:13px}\n@container (max-width:760px){\n  .wa-grade{grid-template-columns:minmax(0,1fr)}\n  .wa-lista{border-right:0}\n  .wa-chat{display:none}\n  .wa.com-conversa .wa-lista{display:none}\n  .wa.com-conversa .wa-chat{display:flex}\n  .wa-voltar{display:grid}\n  .wa-msgs{padding:12px 12px}\n  .wa-b{max-width:88%}\n  .wa-chat-topo{padding:10px 12px;gap:10px}\n  .wa-chat-tags .tag{font-size:10.5px}\n  .wa-rodape{padding:10px 12px;font-size:11.5px}\n}\n@media (max-width:900px){ .wa{height:calc(100vh - 210px);min-height:440px} }\n/* ---------------------------------------------------------------- Personas › Conversas (deduções da IA) */\n.cv-deds{align-items:start}\n.cv-ded p{font-size:14px;line-height:1.6;margin-top:10px}\n.cv-dl{margin-top:12px;display:grid;grid-template-columns:minmax(120px,170px) 1fr;gap:6px 14px;font-size:13px}\n.cv-dl dt{color:var(--mudo);font-weight:600}\n.cv-dl dd{color:var(--tinta2);line-height:1.5}\n.cv-teste,.cv-quem{margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--sup2);border:1px solid var(--borda)}\n.cv-teste>b,.cv-quem>b{font-family:var(--disp);font-size:13px}\n.cv-teste>small{display:block;color:var(--mudo);font-size:12px;margin-top:2px}\n.cv-teste ul,.cv-quem ul{list-style:none;margin-top:8px;display:grid;gap:8px}\n.cv-teste li,.cv-quem li{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;align-items:start;font-size:13px}\n.cv-teste li small,.cv-quem li small{grid-column:2;color:var(--mudo);font-size:12px;font-variant-numeric:tabular-nums}\n.cv-teste .tag,.cv-quem .tag{font-size:11px}\n.cv-nota{margin-top:10px;font-size:12.5px;color:var(--mudo);line-height:1.5}\n.cv-lista{list-style:none;display:grid;gap:10px}\n.cv-lista li{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;line-height:1.5}\n.cv-lista li>svg{width:16px;height:16px;flex:0 0 auto;margin-top:2px;color:var(--marca);stroke:currentColor;fill:none;stroke-width:2.2}\n.cv-lista li span{display:flex;flex-direction:column;gap:2px}\n.cv-lista li small{color:var(--mudo);font-size:12.5px}\n.cv-lista .tag{flex:0 0 auto}\n.tile .rot svg{width:13px;height:13px;vertical-align:-2px;color:var(--mudo);stroke:currentColor;fill:none;stroke-width:2.2}\n.tile[data-dica]{cursor:help}\n@container (max-width:560px){ .cv-dl{grid-template-columns:1fr;gap:2px} .cv-dl dd{margin-bottom:6px} }\n/* Conversas: a etiqueta da dedução na bolha e no topo */\n.wa-ded{display:inline-flex;align-items:center;gap:4px;margin:0 0 4px;padding:2px 8px 2px 6px;border-radius:999px;font-size:10.5px;font-weight:600;\n  background:var(--marca-suave);color:var(--marca);cursor:help;max-width:100%}\n.wa-ded svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.2;flex:0 0 auto}\n.wa-ded span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n/* ---------------------------------------------------------------- Ao vivo (paginas/aovivo.js): a tela de exibição */\n.sa.tv{grid-template-columns:minmax(0,1fr) !important;grid-template-rows:minmax(0,1fr) !important}\n.sa.tv .lado,.sa.tv .faixa{display:none}\n.sa.tv .miolo{max-width:none;padding:20px 26px 24px}\n.av2{display:flex;flex-direction:column;gap:16px;container-type:inline-size}\n.av2-card{background:var(--sup);border:1px solid var(--borda);border-radius:18px;box-shadow:var(--sombra);padding:20px 22px;min-width:0;position:relative}\n.av2.entra .av2-card{animation:av2-entra .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 80ms)}\n@keyframes av2-entra{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}\n.av2 .rot{font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--mudo);font-weight:700}\n.av2 .cap{font-size:12.5px;color:var(--mudo);line-height:1.45}\n.av2 .cap b{color:var(--tinta2)}\n.av2 .n{font-variant-numeric:tabular-nums}\n.av2 h3{font-family:var(--disp);font-weight:700;font-size:15px;letter-spacing:-.005em}\n.av2-tit{display:flex;justify-content:space-between;align-items:flex-start;gap:8px 16px;flex-wrap:wrap}\n.av2-sub{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:18px}\n/* topo: ao vivo, hora, situação e tela cheia */\n.av2-hero{background:radial-gradient(110% 150% at 0% 0%,var(--marca-suave),transparent 55%),var(--sup);overflow:hidden}\n.av2-cab{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;margin-bottom:16px}\n.av2-vivo{display:inline-flex;align-items:center;gap:8px;font-family:var(--disp);font-weight:700;font-size:13px;padding:4px 12px 4px 10px;\n  border-radius:999px;background:var(--marca-suave);color:var(--marca)}\n.av2-vivo i{position:relative;width:9px;height:9px;border-radius:50%;background:currentColor;flex:0 0 auto}\n.av2-vivo i::after{content:\"\";position:absolute;inset:-5px;border-radius:50%;border:2px solid currentColor;opacity:0;animation:av-pulso var(--batida,1.6s) ease-out infinite}\n.av2-vivo.parado{background:var(--sup2);color:var(--mudo)}\n.av2-vivo.parado i::after{animation:none}\n.av2-dir{margin-left:auto;display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.av2-hora{font-family:var(--disp);font-weight:800;font-size:22px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n.av2-tv{display:inline-flex;align-items:center;gap:7px;background:var(--sup2);border:1px solid var(--borda);border-radius:10px;padding:6px 11px;\n  font-size:12.5px;font-weight:600;color:var(--tinta2);transition:border-color .15s,color .15s}\n.av2-tv:hover{border-color:var(--marca);color:var(--tinta)}\n.av2-tv svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2}\n.av2-topo{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1.45fr) minmax(190px,.7fr);gap:24px;align-items:center}\n.av2-gigante,.av2-grande{position:relative;display:inline-block;font-family:var(--disp);font-weight:800;font-variant-numeric:tabular-nums;line-height:1}\n.av2-gigante{font-size:clamp(54px,6.6cqi,124px);letter-spacing:-.045em;margin:10px 0 12px}\n.av2-ritmo{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:13px;color:var(--tinta2)}\n.av2-ritmo b,.av2-ontem b{color:var(--tinta);font-variant-numeric:tabular-nums}\n.av2-ontem{font-size:12.5px;color:var(--mudo);margin-top:6px}\n.av2-quatro{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.av2-q{background:var(--sup2);border:1px solid var(--borda);border-radius:14px;padding:12px 14px;min-width:0}\n.av2-q[data-dica]{cursor:help}\n.av2-q b{display:block;font-family:var(--disp);font-weight:700;font-size:30px;letter-spacing:-.025em;line-height:1.15;margin-top:2px}\n.av2-q small{font-size:12px;color:var(--mudo)}\n.av2-trilho{height:6px;border-radius:999px;background:var(--trilho);margin-top:8px;overflow:hidden}\n.av2-trilho i{display:block;height:100%;border-radius:999px;background:var(--cor,var(--marca));transition:width 1.1s cubic-bezier(.2,.8,.2,1)}\n/* anel do limite da Meta */\n.av2-anel{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;cursor:help}\n.av2-anel .roda{position:relative;width:min(100%,172px)}\n.av2-anel svg{display:block;width:100%;height:auto}\n.av2-anel .fundo{fill:none;stroke:var(--trilho);stroke-width:11}\n.av2-anel .cheio{fill:none;stroke:var(--marca);stroke-width:11;stroke-linecap:round;transform:rotate(-90deg);transform-origin:60px 60px;\n  transition:stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)}\n.av2-anel .cheio.alto{stroke:var(--atencao)}\n.av2-anel .dentro{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.av2-anel .dentro b{font-family:var(--disp);font-weight:800;font-size:28px;letter-spacing:-.02em;line-height:1.1}\n.av2-anel .dentro small{font-size:11.5px;color:var(--mudo)}\n/* a divisão de hoje entre os anunciantes */\n.av2-div{margin-top:20px;padding-top:4px;border-top:1px solid var(--borda)}\n.av2-barra{display:flex;gap:2px;height:16px;border-radius:999px;overflow:hidden;background:var(--trilho);margin-top:10px}\n.av2-barra i{display:block;height:100%;background:var(--cor);transition:width 1.1s cubic-bezier(.2,.8,.2,1);cursor:help}\n.av2-barra i:first-child{border-radius:999px 0 0 999px}\n.av2-leg{display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px;margin-top:10px;font-size:13.5px;color:var(--tinta2)}\n.av2-leg span{display:inline-flex;align-items:center;gap:7px}\n.av2-leg i{width:10px;height:10px;border-radius:3px;background:var(--cor)}\n.av2-leg b{color:var(--tinta);font-family:var(--disp);font-size:15px}\n.av2-leg small{color:var(--mudo);font-size:12px}\n.av2-leg .cap{margin-left:auto}\n/* um cartão por anunciante */\n.av2-marcas{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:16px}\n.av2-marca{border-top:3px solid var(--cor);overflow:hidden;container-type:inline-size}\n@container (max-width:560px){ .av2-marca .av2-kpis{grid-template-columns:repeat(2,minmax(0,1fr))} }\n.av2-anel .cap{text-wrap:balance}\n.av2-marca::before{content:\"\";position:absolute;inset:0 0 auto 0;height:130px;pointer-events:none;\n  background:linear-gradient(180deg,color-mix(in srgb,var(--cor) 13%,transparent),transparent)}\n.av2-marca > *{position:relative}\n.av2-mcab{display:flex;align-items:center;gap:12px}\n.av2-mono{width:44px;height:44px;border-radius:13px;background:var(--cor);color:#fff;display:grid;place-items:center;font-family:var(--disp);font-weight:800;\n  font-size:15px;letter-spacing:.02em;flex:0 0 auto;box-shadow:0 6px 18px color-mix(in srgb,var(--cor) 35%,transparent)}\n.av2-mcab h3{font-weight:800;font-size:20px;letter-spacing:-.015em;line-height:1.2}\n.av2-mcab small{font-size:12px;color:var(--mudo)}\n.av2-parte{margin-left:auto;text-align:right;font-family:var(--disp);font-weight:800;font-size:26px;line-height:1.05;letter-spacing:-.02em;white-space:nowrap}\n.av2-parte small{display:block;font-family:var(--corpo);font-weight:500;font-size:11.5px;color:var(--mudo);letter-spacing:0}\n.av2-grande{font-size:clamp(44px,4.6cqi,84px);letter-spacing:-.04em;margin:18px 0 8px}\n.av2-funil{display:grid;gap:9px;margin-top:16px}\n.av2-funil .l{display:grid;grid-template-columns:76px minmax(0,1fr) 128px;gap:12px;align-items:center;font-size:12.5px}\n.av2-funil .l span{color:var(--tinta2)}\n.av2-funil .t{height:10px;border-radius:999px;background:var(--trilho);overflow:hidden}\n.av2-funil .t i{display:block;height:100%;border-radius:999px;background:var(--cor);transition:width 1.1s cubic-bezier(.2,.8,.2,1)}\n.av2-funil .l b{text-align:right;font-weight:700;white-space:nowrap}\n.av2-funil .l b small{color:var(--mudo);font-weight:500;margin-left:6px}\n.av2-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:16px}\n.av2-kpis div{background:var(--sup2);border:1px solid var(--borda);border-radius:12px;padding:10px 12px;min-width:0}\n.av2-kpis div[data-dica]{cursor:help}\n.av2-kpis b{display:block;font-family:var(--disp);font-weight:700;font-size:20px;letter-spacing:-.015em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.av2-kpis small{font-size:11.5px;color:var(--mudo)}\n.av2-spark{display:grid;gap:3px;align-items:end;height:68px;margin-top:8px}\n.av2-spark .c{height:100%;display:flex;align-items:flex-end;cursor:default}\n.av2-spark .c i{display:block;width:100%;background:var(--cor);opacity:.42;border-radius:4px 4px 0 0;min-height:2px;\n  transition:height 1.1s cubic-bezier(.2,.8,.2,1),opacity .2s}\n.av2-spark .c:hover i{opacity:.85}\n.av2-spark .c.hoje i{opacity:1;box-shadow:0 0 14px color-mix(in srgb,var(--cor) 60%,transparent);animation:av2-brilho 2.4s ease-in-out infinite}\n@keyframes av2-brilho{50%{filter:brightness(1.3)}}\n.av2-rod{display:flex;justify-content:space-between;gap:6px 14px;flex-wrap:wrap;margin-top:12px;font-size:12.5px;color:var(--tinta2)}\n.av2-rod b{color:var(--tinta)}\n.av2-marca .retratil{margin:14px 0 0}\n.av2-tpls{display:grid;gap:8px}\n.av2-tpls .tl{display:flex;justify-content:space-between;gap:4px 12px;flex-wrap:wrap;font-size:12.5px;color:var(--tinta2)}\n.av2-tpls code{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:12px;color:var(--tinta)}\n/* o número que subiu: +N flutuando ao lado */\n.av2-mais{position:absolute;left:100%;top:4px;margin-left:10px;font-family:var(--corpo);font-style:normal;font-size:13px;font-weight:700;letter-spacing:0;\n  line-height:1.5;color:var(--bom-tinta);background:var(--bom-fundo);border:1px solid var(--bom-borda);border-radius:999px;padding:1px 9px;white-space:nowrap;\n  pointer-events:none;animation:av2-mais 2.6s ease-out forwards}\n@keyframes av2-mais{0%{opacity:0;transform:translateY(8px)}15%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}\n/* ritmo por hora e saúde */\n.av2-baixo{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px}\n.av2-horas{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:6px;align-items:end;height:190px;margin-top:16px}\n.av2-horas .c{position:relative;height:100%;display:flex;align-items:flex-end;justify-content:center;cursor:default}\n.av2-horas .o{position:absolute;bottom:0;left:0;right:0;background:var(--trilho);border-radius:6px 6px 0 0;transition:height 1.1s cubic-bezier(.2,.8,.2,1)}\n.av2-horas .h{position:relative;width:56%;display:flex;flex-direction:column-reverse;border-radius:6px 6px 0 0;overflow:hidden;\n  transition:height 1.1s cubic-bezier(.2,.8,.2,1)}\n.av2-horas .h i{display:block;width:100%;flex:0 0 auto;background:var(--cor,var(--marca))}\n.av2-horas .c.agora .h{box-shadow:0 0 18px color-mix(in srgb,var(--marca) 55%,transparent);animation:av2-brilho 2s ease-in-out infinite}\n.av2-horas .c:hover .o{background:var(--eixo)}\n.av2-eixo{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:6px;margin-top:6px;font-size:11px;color:var(--mudo);text-align:center}\n.av2-eixo span{white-space:nowrap}\n.av2-eixo .agora{color:var(--marca);font-weight:700}\n.av2-fonte{font-size:12px;color:var(--mudo);line-height:1.5;max-width:1100px}\n.av2-esqueleto{display:grid;grid-template-columns:1.2fr 1.45fr .7fr;gap:24px}\n.av2-esqueleto i{height:150px;border-radius:14px;background:linear-gradient(90deg,var(--sup2),var(--trilho),var(--sup2));background-size:200% 100%;\n  animation:av2-brilho-fundo 1.4s linear infinite}\n@keyframes av2-brilho-fundo{to{background-position:-200% 0}}\n.sa.tv .av2-hora{font-size:30px}\n.av2-corpo{display:flex;flex-direction:column;gap:16px}\n/* Na TV (tela cheia, larga) tudo cabe numa tela: os anunciantes e, ao lado, o ritmo por hora e a saúde */\n.sa.tv .av2-marca .retratil,.sa.tv .av2-fonte{display:none}\n@container (min-width:1400px){\n  .sa.tv .av2-corpo{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);align-items:start}\n  .sa.tv .av2-baixo{grid-template-columns:minmax(0,1fr)}\n  .sa.tv .av2-horas{height:150px}\n  .sa.tv .av2-hero{padding-bottom:16px}\n  .sa.tv .av2-cab{margin-bottom:8px}\n}\n@container (max-width:1150px){ .av2-topo{gap:16px;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(150px,.6fr)} .av2-q b{font-size:26px}\n  .av2-baixo{grid-template-columns:minmax(0,1fr)} }\n@container (max-width:880px){ .av2-topo{grid-template-columns:minmax(0,1fr) minmax(0,1fr)} .av2-anel{grid-column:1/-1;flex-direction:row;justify-content:center;gap:18px}\n  .av2-anel .roda{width:130px} }\n@container (max-width:680px){ .av2-topo{grid-template-columns:minmax(0,1fr)}\n  .av2-horas{height:140px;gap:3px} .av2-eixo{gap:3px} .av2-dir{margin-left:0} .av2-funil .l{grid-template-columns:70px minmax(0,1fr) 108px;gap:8px}\n  .av2-leg .cap{margin-left:0} .av2-esqueleto{grid-template-columns:1fr} .av2-eixo .extra{visibility:hidden} .av2-parte{font-size:22px} }\n@media (prefers-reduced-motion:reduce){ *{transition:none !important;scroll-behavior:auto !important}\n  .rede-svg .fluxo,.rede-svg .halo,.aovivo .pulso::after,.wa-vivo .pulso::after{animation:none !important}\n  .av2 *,.av2 *::after,.av2.entra .av2-card{animation:none !important} }\n";
/* kit.js — o que todas as páginas da Central SuperAdds dividem: porteiro (senha), sessão de 30 min (contínua na Início),
   leitura dos dados cifrados, barra lateral, faixa, tema claro/escuro, gráficos e dica ao passar o
   mouse. O montar.py junta este arquivo, o kit.css e a página num arquivo só, dentro de uma função
   (as variáveis CFG e CSS vêm dele). A página chama SA.pagina({...}) e o resto acontece aqui. */

var SA = {};
(function () {
  var P = window.__SA_PREVIA || null;               // só a prévia local define isto
  if (P) { for (var k in P) { CFG[k] = P[k]; } }

  var enc = new TextEncoder();
  var estado = { sessao: null, expira: 0, chaves: null, relogio: null, def: null, dados: null };
  var raiz, sombra, dica;

  // ------------------------------------------------------------ utilidades
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function nf(casas) { return new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas }); }
  var fmt = {
    num: function (v, c) { return v == null || isNaN(v) ? "—" : nf(c || 0).format(v); },
    reais: function (v, c) { return v == null || isNaN(v) ? "—" : "R$ " + nf(c == null ? 2 : c).format(v); },
    pct: function (v, c) { return v == null || isNaN(v) ? "—" : nf(c == null ? 1 : c).format(v) + "%"; },
    compacto: function (v) {
      if (v == null || isNaN(v)) return "—";
      var a = Math.abs(v), um = function (x) { return nf(1).format(x).replace(/,0$/, ""); };
      if (a >= 1e9) return um(v / 1e9) + " bi";
      if (a >= 1e6) return um(v / 1e6) + " mi";
      if (a >= 1e4) return um(v / 1e3) + " mil";
      return nf(0).format(v);
    },
    reaisCompacto: function (v) { return v == null || isNaN(v) ? "—" : "R$ " + fmt.compacto(v); },
    data: function (iso) { if (!iso) return "—"; var p = String(iso).slice(0, 10).split("-"); return p[2] + "/" + p[1]; },
    dataLonga: function (iso) { if (!iso) return "—"; var p = String(iso).slice(0, 10).split("-"); return p[2] + "/" + p[1] + "/" + p[0]; },
    semana: function (iso) {
      var d = new Date(String(iso).slice(0, 10) + "T12:00:00");
      return ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][d.getDay()];
    }
  };

  var ICONES = {
    casa: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    carteira: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><path d="M16 15h2"/><path d="M6 6l9-3 1.5 3"/>',
    alvo: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    codigo: '<path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/><path d="M13.5 5l-3 14"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8"/><path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lua: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    cadeado: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    sair: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 16l-4-4 4-4"/><path d="M6 12h10"/>',
    alerta: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    seta: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    pulso: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    loja: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v2a3 3 0 0 1-5.3 1.9A3 3 0 0 1 12 14a3 3 0 0 1-2.7-1.1A3 3 0 0 1 4 11z"/><path d="M5.5 13.5V20h13v-6.5"/>',
    caixa: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5"/><path d="M12 12v9"/>',
    recibo: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    baixar: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    nuvem: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-.5 9.5z"/>',
    raio: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    xis: '<path d="M6 6l12 12M18 6L6 18"/>',
    abre: '<path d="M9 6l6 6-6 6"/>',
    volta: '<path d="M15 6l-6 6 6 6"/>',
    calendario: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pessoas: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.5"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/>',
    busca: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    telefone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    ia: '<path d="M11 3.5l1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    conversa: '<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M8.5 21h7M12 17v4"/><path d="M8 11h2l1.5-3 2 6 1.5-3h1"/>',
    tela: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    janela: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'
  };
  function icone(nome) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONES[nome] || "") + "</svg>"; }

  function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }

  function tema() { try { return localStorage.getItem("sa-tema") || "escuro"; } catch (e) { return "escuro"; } }
  function trocarTema() {
    var novo = raiz.classList.contains("claro") ? "escuro" : "claro";
    try { localStorage.setItem("sa-tema", novo); } catch (e) { /* sem armazenamento: vale só agora */ }
    raiz.classList.toggle("claro", novo === "claro");
    var b = sombra.querySelector("[data-tema]");
    if (b) {
      b.innerHTML = icone(novo === "claro" ? "lua" : "sol") + "<span>" + (novo === "claro" ? "Tema escuro" : "Tema claro") + "</span>";
      b.title = novo === "claro" ? "Tema escuro" : "Tema claro";
    }
    if (estado.def && estado.dados) desenhar();
  }

  // ------------------------------------------------------------ montagem na LP
  function montar() {
    if (!document.getElementById("sa-fontes")) {
      var lk = document.createElement("link");
      lk.id = "sa-fontes"; lk.rel = "stylesheet";
      lk.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";
      document.head.appendChild(lk);
    }
    var alvo = document.getElementById(CFG.alvo) || document.getElementById("central-superadds");
    if (!alvo) { alvo = document.createElement("div"); alvo.id = "central-superadds"; document.body.appendChild(alvo); }
    sombra = alvo.shadowRoot || alvo.attachShadow({ mode: "open" });
    sombra.innerHTML = "<style>" + CSS + "</style><div class=\"sa\"></div>";
    raiz = sombra.querySelector(".sa");
    raiz.classList.toggle("claro", tema() === "claro");
    try { document.documentElement.style.overflow = "hidden"; } catch (e) { /* a LP segue rolando */ }
    sombra.addEventListener("mousemove", moverDica);
    sombra.addEventListener("mouseleave", esconderDica, true);
    sombra.addEventListener("click", clique);
    sombra.addEventListener("change", mudou);
    sombra.addEventListener("input", digitou);
    document.addEventListener("visibilitychange", conferirRelogio);
    var largura = estreitoAgora(), espera;
    window.addEventListener("resize", function () {          // gráficos têm desenho próprio no celular
      clearTimeout(espera);
      espera = setTimeout(function () { if (estreitoAgora() !== largura) { largura = estreitoAgora(); if (estado.dados) desenhar(); } }, 200);
    });
  }

  // ------------------------------------------------------------ porteiro
  function porta(msg) {
    pararRelogio();
    estado.sessao = null; estado.chaves = null; estado.dados = null; estado.expira = 0;
    raiz.innerHTML =
      '<div class="porta"><div class="caixa">' +
      '<div class="logo"><span class="sig">' + icone("pulso") + '</span><div><b>Central SuperAdds</b><small>' + esc(CFG.titulo) + '</small></div></div>' +
      '<h2>Digite a senha</h2><p>' + esc(msg || "Os números desta página são só da equipe.") + '</p>' +
      '<form autocomplete="off"><input type="password" name="senha" placeholder="Senha" aria-label="Senha" autocomplete="current-password" required>' +
      '<div class="msg" role="status" aria-live="polite"></div><button type="submit">Entrar</button></form>' +
      '<div class="pe">' + (CFG.sessao_continua ? "Nesta página a senha não expira enquanto ela ficar aberta. Ao recarregar a página ela é pedida de novo."
                                                 : "A senha vale por 30 minutos. Ao recarregar a página ela é pedida de novo.") + "</div>" +
      "</div></div>";
    var f = raiz.querySelector("form");
    var campo = f.querySelector("input");
    setTimeout(function () { try { campo.focus(); } catch (e) { /* */ } }, 50);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      entrar(campo.value, f);
    });
  }

  function chamar(rota, corpo) {
    return fetch(CFG.porteiro + rota, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corpo) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; }); });
  }

  function entrar(senha, f) {
    var msg = f.querySelector(".msg"), bt = f.querySelector("button");
    bt.disabled = true; msg.textContent = "Conferindo…";
    chamar("/entrar", { senha: senha }).then(function (r) {
      bt.disabled = false;
      if (r.status === 200) { guardar(r.j); carregar(); return; }
      f.querySelector("input").value = "";
      var j = r.j || {};
      if (r.status === 401) {
        msg.textContent = "Senha incorreta." + (j.restam > 0 ? " Restam " + j.restam + (j.restam === 1 ? " tentativa." : " tentativas.") : "");
      } else if (r.status === 429) {
        msg.textContent = "Muitas tentativas erradas. Tente de novo em " + (j.espera_min || 15) + " min.";
      } else if (r.status === 423) {
        msg.textContent = "Acesso travado por excesso de tentativas. Tente de novo em " + (j.espera_min || 60) + " min.";
      } else if (r.status === 503) {
        msg.textContent = "O porteiro ainda não foi configurado na Cloudflare.";
      } else {
        msg.textContent = "O porteiro não respondeu. Tente de novo.";
      }
    }).catch(function () {
      bt.disabled = false;
      msg.textContent = "Sem conexão com o porteiro. Confira a internet e tente de novo.";
    });
  }

  function guardar(j) {
    if (j.sessao) estado.sessao = j.sessao;
    estado.expira = Number(j.expira) || 0;
    estado.chaves = j.chaves || {};
  }

  // Troca de página dentro da Central: a sessão vem no fim do endereço (#s=...) e sai dele na hora.
  // #aba=... abre a página já numa aba (itens da barra lateral como Comportamento, Rotina e Pessoas).
  function sessaoDoEndereco() {
    var h = location.hash || "", m = /(?:^#|&)s=([^&]+)/.exec(h), a = /(?:^#|&)aba=([a-z0-9_-]+)/.exec(h);
    if (a) estado.abaInicial = a[1];
    if (!m && !a) return null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = ""; }
    return m ? decodeURIComponent(m[1]) : null;
  }

  // ------------------------------------------------------------ relógio da sessão
  function restante() { return estado.expira - Date.now() / 1000; }
  // Páginas com sessao_continua no config.json (a Início): antes de a sessão acabar, o porteiro dá outra, e a senha não expira
  // com a página aberta. Se o porteiro não souber renovar (versão antiga), volta a contar os minutos como as outras.
  function conferirRelogio() {
    if (!estado.sessao) return;
    var s = restante();
    if (CFG.sessao_continua && estado.renova !== false && s > 0 && s < 300) renovar();
    if (s <= 0) { porta("Sua sessão de 30 minutos terminou. Digite a senha de novo."); return; }
    var el = sombra.querySelector("[data-relogio]");
    if (el) el.textContent = CFG.sessao_continua && estado.renova !== false ? "Sessão aberta" : "Sessão: " + Math.max(1, Math.ceil(s / 60)) + " min";
  }
  function renovar() {
    if (estado.renovando || Date.now() - (estado.renovadoEm || 0) < 60000) return;
    estado.renovando = true;
    chamar("/sessao", { sessao: estado.sessao, renovar: true }).then(function (r) {
      estado.renovando = false;
      if (r.status !== 200) return;
      if (r.j.sessao) { guardar(r.j); estado.renovadoEm = Date.now(); estado.renova = true; } else estado.renova = false;
      conferirRelogio();
    }).catch(function () { estado.renovando = false; });
  }
  function pararRelogio() { if (estado.relogio) { clearInterval(estado.relogio); estado.relogio = null; } }

  // ------------------------------------------------------------ dados
  function baixar(i) {
    if (i >= CFG.dados.length) return Promise.reject(new Error("dados"));
    return fetch(CFG.dados[i], { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .catch(function () { return baixar(i + 1); });
  }

  function abrir(pacote, chave) {
    return crypto.subtle.importKey("raw", b64(chave), "AES-GCM", false, ["decrypt"]).then(function (k) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(pacote.iv), additionalData: enc.encode(pacote.kid) }, k, b64(pacote.dados));
    }).then(function (bruto) {
      var fluxo = new Blob([bruto]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Response(fluxo).text();
    }).then(JSON.parse);
  }

  function chaveDe(pacote) {
    var c = estado.chaves && estado.chaves[CFG.pagina];
    return c && c[pacote.kid];
  }

  // Arquivo extra da página (ex.: recibos/2026-10-28.json), cifrado com a mesma chave; só é baixado quando pedido
  function lerCopia(caminho) {
    var fontes = CFG.dados.map(function (u) { return u.replace(/[^\/]*$/, "") + caminho; });
    var tenta = function (i) {
      if (i >= fontes.length) return Promise.reject(new Error("sem cópia"));
      return fetch(fontes[i], { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .catch(function () { return tenta(i + 1); });
    };
    return tenta(0).then(function (pacote) {
      var chave = chaveDe(pacote);
      if (!chave) throw new Error("chave");
      return abrir(pacote, chave);
    });
  }

  function carregar(tentou) {
    raiz.innerHTML = '<div class="porta"><div class="caixa"><div class="logo"><span class="sig">' + icone("pulso") +
      '</span><div><b>Central SuperAdds</b><small>Abrindo ' + esc(CFG.titulo) + '…</small></div></div></div></div>';
    pararRelogio();
    estado.relogio = setInterval(conferirRelogio, 10000);
    baixar(0).then(function (pacote) {
      var chave = chaveDe(pacote);
      if (!chave) {
        if (tentou) throw new Error("chave");
        // Publicação nova chegando: busca as chaves de novo uma vez
        return new Promise(function (ok) { setTimeout(ok, 4000); })
          .then(function () { return chamar("/sessao", { sessao: estado.sessao }); })
          .then(function (r) { if (r.status !== 200) throw new Error("sessao"); guardar(r.j); return carregar(true); });
      }
      return abrir(pacote, chave).then(function (d) {
        estado.dados = d; estado.atualizado = pacote.atualizado;
        desenhar();
      });
    }).catch(function (e) {
      if (e && e.message === "sessao") { porta("Sua sessão terminou. Digite a senha de novo."); return; }
      try { console.error(e); if (P && P.registro) fetch(P.registro, { method: "POST", body: String(e && e.stack || e) }); } catch (x) { /* */ }
      raiz.innerHTML = '<div class="porta"><div class="caixa"><h2>Não deu para abrir os dados</h2><p>' +
        (e && e.message === "chave" ? "Os dados acabaram de ser atualizados. Recarregue a página em 1 minuto."
                                    : "Confira a internet e recarregue a página.") + "</p></div></div>";
    });
  }

  // ------------------------------------------------------------ casca: barra lateral + faixa
  function link(p) {
    var ativa = p.id === CFG.pagina;
    if (!p.url) return '<a aria-disabled="true">' + icone(p.icone) + "<span>" + esc(p.nome) + '</span><span class="em-breve">em breve</span></a>' +
      (p.abas || []).map(function (a) { return '<a class="sub" aria-disabled="true"><span>' + esc(a.nome) + "</span></a>"; }).join("");
    return '<a href="' + esc(p.url) + '" data-central="1" title="' + esc(p.nome) + '" aria-label="' + esc(p.nome) + '"' +
      (ativa ? ' class="ativa" aria-current="page"' : "") + ">" +
      icone(p.icone) + "<span>" + esc(p.nome) + "</span></a>" +
      (p.abas || []).map(function (a) {
        var on = ativa && estado.abaAtual === a.id;
        return '<a class="sub' + (on ? " ativa" : "") + '" href="' + esc(p.url) + "#aba=" + esc(a.id) + '" data-central="1" data-pagina="' + esc(p.id) +
          '" data-aba="' + esc(a.id) + '"' + (on ? ' aria-current="page"' : "") + "><span>" + esc(a.nome) + "</span></a>";
      }).join("");
  }

  function desenhar(manter) {
    var def = estado.def, d = estado.dados;
    var antes = manter && raiz.querySelector(".corpo") ? raiz.querySelector(".corpo").scrollTop : 0;
    var ativo = sombra.activeElement, foco = null;          // a busca continua com o cursor depois de redesenhar
    if (ativo && ativo.getAttribute && ativo.getAttribute("data-digitar")) {
      foco = { acao: ativo.getAttribute("data-digitar"), ini: ativo.selectionStart, fim: ativo.selectionEnd };
    }
    var r = def.render(d, api);
    var f = r.faixa || {};
    estado.abaAtual = r.aba || null;
    var claro = raiz.classList.contains("claro");
    raiz.innerHTML =
      '<aside class="lado"><div class="logo"><span class="sig">' + icone("pulso") + '</span><div><b>SuperAdds</b><small>Central</small></div></div>' +
      '<nav class="nav" aria-label="Páginas">' + CFG.paginas.map(link).join("") + "</nav>" +
      '<div class="rodape"><div class="linha relogio"><i></i><span data-relogio></span></div>' +
      '<button type="button" data-tema title="' + (claro ? "Tema escuro" : "Tema claro") + '">' + icone(claro ? "lua" : "sol") + "<span>" +
      (claro ? "Tema escuro" : "Tema claro") + "</span></button>" +
      '<button type="button" data-sair title="Bloquear">' + icone("cadeado") + "<span>Bloquear</span></button></div></aside>" +
      '<main class="corpo"><header class="faixa">' +
      (f.trilha ? '<div class="trilha">' + esc(f.trilha) + "</div>" : "") +
      "<h1>" + esc(f.titulo || CFG.titulo) + "</h1>" + (f.sub ? '<div class="sub">' + f.sub + "</div>" : "") +
      (f.pilulas && f.pilulas.length ? '<div class="meta">' + f.pilulas.map(function (p) { return '<span class="pilula">' + p + "</span>"; }).join("") + "</div>" : "") +
      '</header><div class="miolo">' + r.html + "</div></main>" +
      '<div class="dica" role="tooltip"></div>';
    dica = raiz.querySelector(".dica");
    if (antes) raiz.querySelector(".corpo").scrollTop = antes;
    if (foco) {
      var campo = raiz.querySelector('[data-digitar="' + foco.acao + '"]');
      if (campo) { campo.focus(); try { campo.setSelectionRange(foco.ini, foco.fim); } catch (e) { /* */ } }
    }
    conferirRelogio();
    if (def.depois) def.depois(raiz, d, api);
  }

  // Filtros (select) e busca: a página muda o estado em def.acao e a tela se redesenha
  function mudou(ev) {
    var el = ev.target;
    var acao = el && el.getAttribute && el.getAttribute("data-mudar");
    if (!acao || !estado.def || !estado.def.acao) return;
    if (estado.def.acao(acao, el.value, api, el) !== false) desenhar(true);
  }
  var esperaDigitar;
  function digitou(ev) {
    var el = ev.target;
    var acao = el && el.getAttribute && el.getAttribute("data-digitar");
    if (!acao || !estado.def || !estado.def.acao) return;
    clearTimeout(esperaDigitar);
    esperaDigitar = setTimeout(function () {
      if (estado.def.acao(acao, el.value, api, el) !== false) desenhar(true);
    }, 250);
  }

  // Bloco que abre e fecha sem redesenhar a página; o estado fica guardado neste navegador
  function abertos() {
    if (!estado.abertos) {
      try { estado.abertos = JSON.parse(localStorage.getItem("sa-" + CFG.pagina + "-abertos") || "{}"); } catch (e) { estado.abertos = {}; }
    }
    return estado.abertos;
  }
  function aberto(id, padrao) { var a = abertos(); return id in a ? a[id] : Boolean(padrao); }
  function alternar(bt) {
    var bloco = bt.closest(".retratil"), id = bt.getAttribute("data-retratil");
    var on = !bloco.classList.contains("aberto");
    bloco.classList.toggle("aberto", on);
    bt.setAttribute("aria-expanded", String(on));
    abertos()[id] = on;
    try { localStorage.setItem("sa-" + CFG.pagina + "-abertos", JSON.stringify(estado.abertos)); } catch (e) { /* só nesta visita */ }
  }

  function clique(ev) {
    var rt = ev.target.closest && ev.target.closest("[data-retratil]");
    if (rt) { ev.preventDefault(); alternar(rt); return; }
    var a = ev.target.closest && ev.target.closest("a[data-central]");
    if (a && estado.sessao) {
      ev.preventDefault();
      var u = a.getAttribute("href").split("#")[0], aba = a.getAttribute("data-aba");
      if (aba && a.getAttribute("data-pagina") === CFG.pagina) {          // mesma página: só troca a aba
        if (estado.def.acao && estado.def.acao("aba", aba, api, a) !== false) desenhar();
        return;
      }
      if (a.classList.contains("ativa")) return;
      location.href = u + "#s=" + encodeURIComponent(estado.sessao) + (aba ? "&aba=" + encodeURIComponent(aba) : "");
      return;
    }
    if (ev.target.closest && ev.target.closest("[data-tema]")) { trocarTema(); return; }
    if (ev.target.closest && ev.target.closest("[data-sair]")) { porta("Página bloqueada. Digite a senha para voltar."); return; }
    var ac = ev.target.closest && ev.target.closest("[data-acao]");
    if (ac && estado.def && estado.def.acao) {          // troca de aba/visão: a página muda o estado e redesenha
      ev.preventDefault();
      if (estado.def.acao(ac.getAttribute("data-acao"), ac.getAttribute("data-valor"), api, ac) !== false) desenhar(true);
      return;
    }
    var alvo = ev.target.closest && ev.target.closest("[data-dica]");
    if (alvo) mostrarDica(alvo, ev);          // toque no celular
  }

  // ------------------------------------------------------------ dica ao passar o mouse
  function mostrarDica(alvo, ev) {
    if (!dica) return;
    dica.innerHTML = alvo.getAttribute("data-dica");
    dica.classList.add("on");
    var w = dica.offsetWidth, h = dica.offsetHeight;
    var x = ev.clientX + 14, y = ev.clientY + 14;
    if (x + w > window.innerWidth - 8) x = ev.clientX - w - 14;
    if (y + h > window.innerHeight - 8) y = ev.clientY - h - 14;
    dica.style.left = Math.max(8, x) + "px"; dica.style.top = Math.max(8, y) + "px";
  }
  function moverDica(ev) {
    var alvo = ev.target.closest && ev.target.closest("[data-dica]");
    if (alvo) mostrarDica(alvo, ev); else esconderDica();
  }
  function esconderDica() { if (dica) dica.classList.remove("on"); }

  function linhaDica(rot, val, cor) {
    return '<div class="l"><span>' + (cor ? '<i style="background:' + cor + '"></i>' : "") + esc(rot) + "</span><b>" + esc(val) + "</b></div>";
  }

  // ------------------------------------------------------------ gráficos
  function cor(n) { return "var(--s" + n + ")"; }
  function estreitoAgora() { return (window.innerWidth || 1000) < 700; }

  // Mostrador em arco (270°) com marcas, como o da referência. pct e marco de 0 a 100.
  function arco(opt) {
    var cx = 120, cy = 118, r = 92, ini = -135, vao = 270;
    function pt(rr, a) { var t = a * Math.PI / 180; return [cx + rr * Math.sin(t), cy - rr * Math.cos(t)]; }
    function caminho(rr, a0, a1) {
      var p0 = pt(rr, a0), p1 = pt(rr, a1);
      return "M" + p0[0].toFixed(2) + " " + p0[1].toFixed(2) + " A" + rr + " " + rr + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + p1[0].toFixed(2) + " " + p1[1].toFixed(2);
    }
    var pct = Math.max(0, Math.min(100, opt.pct || 0));
    var s = '<svg class="graf" viewBox="0 0 240 210" role="img" aria-label="' + esc(opt.rotulo) + '">';
    for (var i = 0; i <= 40; i++) {
      var a = ini + vao * i / 40, maior = i % 10 === 0;
      var p0 = pt(r + 10, a), p1 = pt(r + (maior ? 19 : 15), a);
      s += '<line x1="' + p0[0].toFixed(1) + '" y1="' + p0[1].toFixed(1) + '" x2="' + p1[0].toFixed(1) + '" y2="' + p1[1].toFixed(1) +
           '" stroke="var(--eixo)" stroke-width="' + (maior ? 1.6 : 1) + '"/>';
      if (maior) {
        var pl = pt(r + 30, a);
        s += '<text x="' + pl[0].toFixed(1) + '" y="' + (pl[1] + 3.5).toFixed(1) + '" text-anchor="middle">' + (i * 2.5) + "%</text>";
      }
    }
    s += '<path d="' + caminho(r, ini, ini + vao) + '" fill="none" stroke="var(--trilho)" stroke-width="12" stroke-linecap="round"/>';
    if (pct > 0) {
      s += '<path d="' + caminho(r, ini, ini + vao * pct / 100) + '" fill="none" stroke="' + (opt.cor || "var(--marca)") +
           '" stroke-width="12" stroke-linecap="round" data-dica="' + esc(opt.dica || "") + '"/>';
    }
    if (opt.marco != null) {
      var am = ini + vao * Math.max(0, Math.min(100, opt.marco)) / 100, m0 = pt(r - 14, am), m1 = pt(r + 8, am);
      s += '<line x1="' + m0[0].toFixed(1) + '" y1="' + m0[1].toFixed(1) + '" x2="' + m1[0].toFixed(1) + '" y2="' + m1[1].toFixed(1) +
           '" stroke="var(--tinta)" stroke-width="2.5" stroke-linecap="round" data-dica="' + esc(opt.dicaMarco || "") + '"/>';
    }
    s += '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" style="font:800 30px var(--disp);fill:var(--tinta)">' + esc(opt.centro) + "</text>";
    s += '<text x="' + cx + '" y="' + (cy + 20) + '" text-anchor="middle" style="font:500 12px var(--corpo);fill:var(--tinta2)">' + esc(opt.sob) + "</text>";
    return s + "</svg>";
  }

  // Rosca: até 4 fatias, com fresta de 2px entre elas e o total no meio.
  function rosca(fatias, centro, sob, formato) {
    var total = fatias.reduce(function (a, f) { return a + Math.max(0, f.valor); }, 0) || 1;
    var cx = 90, cy = 90, r = 68, e = 22, fresta = 2 / r * 180 / Math.PI;
    function pt(rr, a) { var t = a * Math.PI / 180; return [cx + rr * Math.sin(t), cy - rr * Math.cos(t)]; }
    var s = '<svg class="graf" viewBox="0 0 180 180" role="img" aria-label="' + esc(centro + " " + sob) + '">';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--trilho)" stroke-width="' + e + '"/>';
    var a = 0, visiveis = fatias.filter(function (f) { return f.valor > 0; });
    visiveis.forEach(function (f) {
      var vao = 360 * f.valor / total, a0 = a + (visiveis.length > 1 ? fresta / 2 : 0), a1 = a + vao - (visiveis.length > 1 ? fresta / 2 : 0);
      a += vao;
      if (a1 <= a0) a1 = a0 + 0.6;
      var dica = "<b>" + esc(f.nome) + "</b>" + linhaDica("Valor", formato(f.valor)) + linhaDica("Parte", fmt.pct(100 * f.valor / total));
      if (vao >= 359.9) {
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + f.cor + '" stroke-width="' + e + '" data-dica="' + esc(dica) + '"/>';
        return;
      }
      var p0 = pt(r, a0), p1 = pt(r, a1);
      s += '<path d="M' + p0[0].toFixed(2) + " " + p0[1].toFixed(2) + " A" + r + " " + r + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " +
           p1[0].toFixed(2) + " " + p1[1].toFixed(2) + '" fill="none" stroke="' + f.cor + '" stroke-width="' + e + '" data-dica="' + esc(dica) + '"/>';
    });
    s += '<text x="90" y="88" text-anchor="middle" style="font:800 19px var(--disp);fill:var(--tinta)">' + esc(centro) + "</text>";
    s += '<text x="90" y="106" text-anchor="middle" style="font:500 11px var(--corpo);fill:var(--mudo)">' + esc(sob) + "</text>";
    return s + "</svg>";
  }

  function passo(max) {
    if (max <= 0) return 1;
    var bruto = max / 4, mag = Math.pow(10, Math.floor(Math.log10(bruto))), n = bruto / mag;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
  }

  // Colunas (empilhadas ou não) com um eixo só, topo arredondado de 4px e fresta de 2px entre as partes.
  function colunas(opt) {
    // opt.meia: o gráfico fica em meio cartão (desenha mais estreito para o texto não encolher)
    var estreito = estreitoAgora(), W = estreito ? 400 : opt.meia ? 480 : 860, H = opt.altura || (estreito ? 220 : 250), esq = estreito || opt.meia ? 44 : 54, dir = 8, topo = 12, base = 30;
    var n = opt.rotulos.length, larg = (W - esq - dir) / Math.max(1, n);
    var totais = opt.rotulos.map(function (_, i) {
      return opt.series.reduce(function (a, s) { return a + (opt.empilhar ? Math.max(0, s.valores[i] || 0) : 0); }, 0) ||
             Math.max.apply(null, opt.series.map(function (s) { return s.valores[i] || 0; }));
    });
    var p = passo(Math.max.apply(null, totais.concat([0]))), max = Math.max(p, Math.ceil(Math.max.apply(null, totais.concat([0])) / p) * p);
    var y = function (v) { return topo + (H - topo - base) * (1 - v / max); };
    var s = '<svg class="graf" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opt.rotulo || "") + '">';
    for (var v = 0; v <= max + 1e-9; v += p) {
      s += '<line class="' + (v === 0 ? "base" : "grade-l") + '" x1="' + esq + '" x2="' + (W - dir) + '" y1="' + y(v).toFixed(1) + '" y2="' + y(v).toFixed(1) + '"/>';
      s += '<text x="' + (esq - 8) + '" y="' + (y(v) + 4).toFixed(1) + '" text-anchor="end">' + esc((opt.eixo || fmt.compacto)(v)) + "</text>";
    }
    var bw = Math.max(3, Math.min(34, larg * 0.62)), cada = Math.max(1, Math.ceil(n / (estreito || opt.meia ? 6 : opt.maxRotulos || 12)));
    if (opt.agrupar) bw = Math.max(6, Math.min(56, larg * 0.78));
    opt.rotulos.forEach(function (rot, i) {
      var x = esq + larg * i + (larg - bw) / 2, acum = 0, partes = "";
      var vis = opt.series.map(function (sr, k) { return { k: k, v: Math.max(0, sr.valores[i] || 0) }; }).filter(function (q) { return q.v > 0; });
      if (opt.agrupar) {                                    // lado a lado, com fresta de 2px entre as séries
        var ns = opt.series.length, bi = (bw - 2 * (ns - 1)) / ns;
        vis.forEach(function (q) {
          var xi = x + q.k * (bi + 2), y1 = y(q.v), h = y(0) - y1, rr = Math.min(4, h, bi / 2);
          if (h <= 0) return;
          partes += '<path d="M' + xi.toFixed(1) + " " + y(0).toFixed(1) + " V" + (y1 + rr).toFixed(1) + " Q" + xi.toFixed(1) + " " + y1.toFixed(1) + " " +
            (xi + rr).toFixed(1) + " " + y1.toFixed(1) + " H" + (xi + bi - rr).toFixed(1) + " Q" + (xi + bi).toFixed(1) + " " + y1.toFixed(1) + " " +
            (xi + bi).toFixed(1) + " " + (y1 + rr).toFixed(1) + " V" + y(0).toFixed(1) + ' Z" fill="' + opt.series[q.k].cor + '"/>';
        });
        vis = [];
      }
      vis.forEach(function (q, j) {
        var sr = opt.series[q.k], y0 = y(acum), y1 = y(acum + q.v), h = y0 - y1 - (j > 0 ? 2 : 0);
        acum += q.v;
        if (h <= 0) return;
        var ultimo = j === vis.length - 1, rr = ultimo ? Math.min(4, h, bw / 2) : 0;
        partes += '<path d="M' + x.toFixed(1) + " " + (y1 + h).toFixed(1) + " V" + (y1 + rr).toFixed(1) +
          (rr ? " Q" + x.toFixed(1) + " " + y1.toFixed(1) + " " + (x + rr).toFixed(1) + " " + y1.toFixed(1) : "") +
          " H" + (x + bw - rr).toFixed(1) +
          (rr ? " Q" + (x + bw).toFixed(1) + " " + y1.toFixed(1) + " " + (x + bw).toFixed(1) + " " + (y1 + rr).toFixed(1) : "") +
          " V" + (y1 + h).toFixed(1) + ' Z" fill="' + sr.cor + '"/>';
      });
      s += '<g class="col"><rect class="realce" x="' + (esq + larg * i).toFixed(1) + '" y="' + topo + '" width="' + larg.toFixed(1) + '" height="' + (H - topo - base) + '"/>' +
           partes + '<rect class="alvo" x="' + (esq + larg * i).toFixed(1) + '" y="' + topo + '" width="' + larg.toFixed(1) + '" height="' + (H - topo - base) +
           '" data-dica="' + esc(opt.dica ? opt.dica(i) : rot) + '"/></g>';
      if (i % cada === 0) {
        s += '<text x="' + (esq + larg * i + larg / 2).toFixed(1) + '" y="' + (H - base + 18) + '" text-anchor="middle">' + esc(rot) + "</text>";
      }
    });
    return s + "</svg>";
  }

  // Barras horizontais com rótulo e valor escritos (sem depender da cor).
  function barras(itens, formato) {
    var max = Math.max.apply(null, itens.map(function (i) { return i.valor; }).concat([1e-9]));
    return '<div class="barras">' + itens.map(function (it) {
      return '<div class="barra" data-dica="' + esc("<b>" + esc(it.nome) + "</b>" + linhaDica("Valor", formato(it.valor)) + (it.dica || "")) + '">' +
        '<div class="linha"><span>' + esc(it.nome) + "</span><b>" + esc(formato(it.valor)) + (it.nota ? "<small>" + esc(it.nota) + "</small>" : "") + "</b></div>" +
        '<div class="t"><i style="width:' + Math.max(0.5, 100 * it.valor / max).toFixed(2) + "%;background:" + (it.cor || "var(--marca)") + '"></i></div></div>';
    }).join("") + "</div>";
  }

  // Rede neural (Cérebro): o que ele observa → como ele pensa → o que ele entrega. Cada nó mostra o número real; a espessura
  // da ligação é a ordem de grandeza do dado que passa por ela; os pulsos andam pelas ligações (param com movimento reduzido).
  // No celular vira uma lista em três blocos (o desenho ficaria pequeno demais para ler).
  function rede(r) {
    var W = 940, H = 540, X = [190, 470, 750], cols = [[], [], []], pos = {};
    var titulos = r.titulos || ["O que ele observa", "Como ele pensa", "O que ele entrega"], cores = ["var(--s1)", "var(--s7)", "var(--s3)"];
    (r.nos || []).forEach(function (n) { cols[n.col].push(n); });
    cols.forEach(function (c, i) {
      var passo = (H - 82) / c.length;                   // embaixo sobra lugar para o nome e o número do último nó do meio
      c.forEach(function (n, j) { pos[n.id] = { x: X[i], y: Math.round(52 + passo * (j + 0.5)), n: n, col: i }; });
    });
    var valor = function (n) {
      return n.valor == null ? "—" : String(n.unidade || "").indexOf("%") === 0 ? fmt.pct(n.valor) : fmt.compacto(n.valor);
    };
    var maxPeso = Math.max.apply(null, (r.ligacoes || []).map(function (l) { return l.peso || 0; }).concat([1]));
    var s = '<svg class="rede-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc("Rede: " + titulos.map(function (t, i) {
      return t + ": " + cols[i].map(function (n) { return n.nome + " " + valor(n); }).join(", ");
    }).join(". ")) + '">';
    titulos.forEach(function (t, i) { s += '<text class="cab" x="' + X[i] + '" y="20" text-anchor="middle">' + esc(t) + "</text>"; });
    (r.ligacoes || []).forEach(function (l, i) {
      var a = pos[l.de], b = pos[l.para];
      if (!a || !b) return;
      var x1 = a.x + 18, x2 = b.x - 18, mx = (x1 + x2) / 2;
      var d = "M" + x1 + " " + a.y + " C" + mx + " " + a.y + " " + mx + " " + b.y + " " + x2 + " " + b.y;
      s += '<path class="lig" d="' + d + '" stroke-width="' + (0.8 + 2.4 * (l.peso || 0) / maxPeso).toFixed(2) + '"/>' +
           '<path class="fluxo" d="' + d + '" style="stroke:' + cores[a.col] + ";animation-delay:-" + ((i * 0.41) % 2.6).toFixed(2) + 's"/>';
    });
    Object.keys(pos).forEach(function (k) {
      var p = pos[k], n = p.n, v = valor(n);
      var dica = "<b>" + esc(n.nome) + "</b>" + linhaDica(n.unidade || "", v) + (n.dica ? '<div class="txt">' + esc(n.dica) + "</div>" : "");
      var tx = p.col === 0 ? p.x - 28 : p.col === 2 ? p.x + 28 : p.x, ty = p.col === 1 ? p.y + 33 : p.y - 2;
      var anc = p.col === 0 ? "end" : p.col === 2 ? "start" : "middle";
      s += '<g class="no c' + p.col + '" data-dica="' + esc(dica) + '"><circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="25"/>' +
           '<circle class="nucleo" cx="' + p.x + '" cy="' + p.y + '" r="15" style="stroke:' + cores[p.col] + '"/>' +
           '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.5" style="fill:' + cores[p.col] + '"/>' +
           '<text class="nome" x="' + tx + '" y="' + ty + '" text-anchor="' + anc + '">' + esc(n.nome) + "</text>" +
           '<text class="valor" x="' + tx + '" y="' + (ty + 15) + '" text-anchor="' + anc + '">' + esc(v + " " + (String(n.unidade || "").indexOf("%") === 0 ? n.unidade.slice(1).trim() : n.unidade || "")) + "</text></g>";
    });
    s += "</svg>";
    var lista = '<div class="rede-lista">' + titulos.map(function (t, i) {
      return '<div><h5><i style="background:' + cores[i] + '"></i>' + esc(t) + "</h5><ul>" + cols[i].map(function (n) {
        return "<li><b>" + esc(n.nome) + "</b><span>" + esc(valor(n) + " " + (String(n.unidade || "").indexOf("%") === 0 ? n.unidade.slice(1).trim() : n.unidade || "")) + "</span></li>";
      }).join("") + "</ul></div>";
    }).join("") + "</div>";
    return '<div class="rede">' + s + lista + "</div>";
  }

  // Previsto × aconteceu, dia a dia: a faixa prevista (barra) e o real (círculo cheio = dentro da faixa; anel = fora).
  function faixas(dias, opt) {
    opt = opt || {};
    var estreito = estreitoAgora(), W = estreito ? 400 : 860, H = estreito ? 220 : 240, esq = 44, dir = 10, topo = 12, base = 30;
    var vals = [];
    dias.forEach(function (d) { [d.de, d.ate, d.leitura].forEach(function (v) { if (v != null) vals.push(v); }); });
    if (!vals.length) return "";
    var lo = Math.floor((Math.min.apply(null, vals) - 2) / 5) * 5, hi = Math.ceil((Math.max.apply(null, vals) + 2) / 5) * 5;
    var y = function (v) { return topo + (H - topo - base) * (hi - v) / (hi - lo); };
    var n = dias.length, larg = (W - esq - dir) / Math.max(1, n), bw = Math.max(6, Math.min(22, larg * 0.45));
    var cada = Math.max(1, Math.ceil(n / (estreito ? 6 : 14)));
    var s = '<svg class="graf faixas" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opt.rotulo || "Previsto × aconteceu") + '">';
    for (var v = lo; v <= hi + 1e-9; v += 5) {
      s += '<line class="grade-l" x1="' + esq + '" x2="' + (W - dir) + '" y1="' + y(v).toFixed(1) + '" y2="' + y(v).toFixed(1) + '"/>' +
           '<text x="' + (esq - 8) + '" y="' + (y(v) + 4).toFixed(1) + '" text-anchor="end">' + v + "%</text>";
    }
    dias.forEach(function (d, i) {
      var cx = esq + larg * i + larg / 2, g = '<g class="col"><rect class="realce" x="' + (esq + larg * i).toFixed(1) + '" y="' + topo + '" width="' + larg.toFixed(1) +
        '" height="' + (H - topo - base) + '"/>';
      if (d.de != null && d.ate != null) {
        g += '<rect class="faixa-p" x="' + (cx - bw / 2).toFixed(1) + '" y="' + y(d.ate).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' +
             Math.max(2, y(d.de) - y(d.ate)).toFixed(1) + '" rx="4"/>';
      }
      if (d.previsto != null) {
        g += '<line class="previsto" x1="' + (cx - bw / 2 - 3).toFixed(1) + '" x2="' + (cx + bw / 2 + 3).toFixed(1) + '" y1="' + y(d.previsto).toFixed(1) +
             '" y2="' + y(d.previsto).toFixed(1) + '"/>';
      }
      if (d.leitura != null) {
        g += d.dentro ? '<circle class="real dentro" cx="' + cx.toFixed(1) + '" cy="' + y(d.leitura).toFixed(1) + '" r="5.5"/>'
                      : '<circle class="real fora" cx="' + cx.toFixed(1) + '" cy="' + y(d.leitura).toFixed(1) + '" r="5.5"/>';
      }
      var dica = "<b>" + esc(fmt.dataLonga(d.dia) + (d.dia_semana ? " · " + d.dia_semana : "")) + "</b>" + linhaDica("Previsto", fmt.pct(d.previsto)) +
        linhaDica("Faixa", fmt.pct(d.de) + " a " + fmt.pct(d.ate)) + linhaDica("Aconteceu", fmt.pct(d.leitura)) +
        linhaDica("Resultado", d.dentro ? "dentro da faixa" : "fora da faixa") + (d.acerto != null ? linhaDica("Horários certos", fmt.pct(d.acerto, 0)) : "");
      g += '<rect class="alvo" x="' + (esq + larg * i).toFixed(1) + '" y="' + topo + '" width="' + larg.toFixed(1) + '" height="' + (H - topo - base) +
           '" data-dica="' + esc(dica) + '"/></g>';
      s += g;
      if (i % cada === 0 || i === n - 1) {
        s += '<text x="' + cx.toFixed(1) + '" y="' + (H - base + 18) + '" text-anchor="middle">' + esc(String(d.dia).slice(8, 10) + "/" + String(d.dia).slice(5, 7)) + "</text>";
      }
    });
    return s + "</svg>" + '<div class="legenda" style="margin-top:8px"><span><i class="lg-faixa"></i>Faixa prevista antes do disparo</span>' +
      '<span><i class="lg-prev"></i>Previsto</span><span><i class="lg-dentro"></i>Aconteceu, dentro da faixa</span><span><i class="lg-fora"></i>Aconteceu, fora da faixa</span></div>';
  }

  function tile(rot, val, nota, barra) {
    return '<div class="tile"' + (barra ? ' style="--barra:' + barra + '"' : "") + '><div class="rot">' + esc(rot) + '</div><div class="val">' + val +
      "</div>" + (nota ? '<div class="nota">' + nota + "</div>" : "") + "</div>";
  }

  function aviso(texto, tipo) {
    return '<div class="aviso' + (tipo === "info" ? " info" : "") + '">' + icone(tipo === "info" ? "info" : "alerta") + "<div>" + texto + "</div></div>";
  }

  function secao(titulo, nota) { return '<div class="secao"><h2>' + esc(titulo) + "</h2>" + (nota ? "<span>" + esc(nota) + "</span>" : "") + "</div>"; }

  // Abas numa linha (role tab); cada uma chama def.acao(acao, id).
  function abas(lista, atual, acao, classe) {
    return '<div class="abas' + (classe ? " " + classe : "") + '" role="tablist">' + lista.map(function (a) {
      var sel = a.id === atual;
      return '<button type="button" role="tab" aria-selected="' + sel + '" class="' + (sel ? "on" : "") + '" data-acao="' + esc(acao) +
        '" data-valor="' + esc(a.id) + '">' + (a.cor ? '<i style="background:' + a.cor + '"></i>' : "") + esc(a.nome) +
        (a.nota ? "<small>" + esc(a.nota) + "</small>" : "") + "</button>";
    }).join("") + "</div>";
  }

  // Tabela: colunas [{t: título, k: chave ou função, f: formato, esq: true}], linhas = objetos.
  function tabela(colunas, linhas, opt) {
    opt = opt || {};
    var val = function (c, l) { return typeof c.k === "function" ? c.k(l) : l[c.k]; };
    return '<div class="tabela-caixa"' + (opt.altura ? ' style="max-height:' + opt.altura + 'px"' : "") + '><table class="t"' +
      (opt.min ? ' style="min-width:' + opt.min + 'px"' : "") + "><thead><tr>" +
      colunas.map(function (c) { return "<th" + (c.esq ? ' style="text-align:left"' : "") + ">" + esc(c.t) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      (linhas.length ? linhas.map(function (l) {
        return "<tr>" + colunas.map(function (c) {
          var v = val(c, l);
          return "<td" + (c.esq ? ' style="text-align:left;white-space:normal"' : "") + ">" + (c.html ? v : esc(c.f ? c.f(v) : v == null ? "—" : v)) + "</td>";
        }).join("") + "</tr>";
      }).join("") : '<tr><td colspan="' + colunas.length + '" style="text-align:left;color:var(--mudo)">' + esc(opt.vazio || "Sem dados no período.") + "</td></tr>") +
      "</tbody>" + (opt.rodape ? "<tfoot><tr>" + opt.rodape.map(function (x) { return "<td>" + esc(x == null ? "" : x) + "</td>"; }).join("") + "</tr></tfoot>" : "") +
      "</table></div>";
  }

  // Bloco retrátil: {id, titulo, sub, direita (html), corpo (html), aberto (padrão), leve (dentro de cartão)}
  function retratil(o) {
    var on = aberto(o.id, o.aberto);
    return '<section class="retratil' + (o.leve ? " leve" : "") + (on ? " aberto" : "") + '">' +
      '<button type="button" class="cab" data-retratil="' + esc(o.id) + '" aria-expanded="' + on + '">' +
      '<span class="seta">' + icone("abre") + "</span><span class=\"tit\">" + (o.icone ? '<span class="ic">' + icone(o.icone) + "</span>" : "") +
      (o.antes || "") + "<span><b>" + esc(o.titulo) + "</b>" +
      (o.sub ? "<small>" + o.sub + "</small>" : "") + "</span></span>" +
      (o.direita ? '<span class="dir">' + o.direita + "</span>" : "") + "</button>" +
      '<div class="conteudo">' + o.corpo + "</div></section>";
  }

  // Número pequeno para o cabeçalho de um bloco retrátil
  function mini(rot, val) { return '<span class="mini"><b>' + esc(val) + "</b><small>" + esc(rot) + "</small></span>"; }

  // Etiqueta de situação: sempre com ícone e texto (a cor nunca vem sozinha). tipo: bom | atencao | critico | neutro
  function tag(texto, tipo) {
    var ic = { bom: "check", atencao: "relogio", critico: "xis" }[tipo] || "info";
    return '<span class="tag ' + (tipo || "neutro") + '">' + icone(ic) + esc(texto) + "</span>";
  }

  // Uso de um limite (Cloudflare): rótulo, usado / limite e a barra
  function uso(rot, usado, limite, formato, nota) {
    var pct = limite ? Math.min(100, 100 * (usado || 0) / limite) : 0;
    return '<div class="uso"><div class="linha"><span>' + esc(rot) + (nota ? "<small> · " + esc(nota) + "</small>" : "") + "</span><b>" +
      esc(usado == null ? "—" : formato(usado)) + (limite ? "<small> / " + esc(formato(limite)) + "</small>" : "") + "</b></div>" +
      (limite && usado != null ? '<div class="t" role="img" aria-label="' + esc(fmt.pct(pct, 1) + " do limite") + '"><i style="width:' + Math.max(pct > 0 ? 0.8 : 0, pct).toFixed(2) + '%"></i></div>' +
        '<small class="pct">' + esc(fmt.pct(pct, pct < 1 ? 2 : 1)) + " do limite</small>" : "") + "</div>";
  }

  // Filtros numa linha: lista [{id, nome, opcoes:[{v, n}]}], valores {id: v}; cada select chama def.acao("filtro:" + id, valor)
  function filtros(lista, valores, extra) {
    return '<div class="filtros">' + lista.map(function (f) {
      var atual = valores[f.id] || "";
      return "<label>" + esc(f.nome) + '<select data-mudar="filtro:' + esc(f.id) + '"><option value="">Todos</option>' +
        f.opcoes.map(function (o) {
          return '<option value="' + esc(o.v) + '"' + (atual !== "" && String(o.v) === String(atual) ? " selected" : "") + ">" + esc(o.n == null ? o.v : o.n) + "</option>";
        }).join("") + "</select></label>";
    }).join("") + (extra || "") + "</div>";
  }

  // Calendário de um mês: {mes: "AAAA-MM", meses: [...] (com dado), dias: {iso: {valor, dica, int (0-1)}}, sel, acao, acaoMes}
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  function calendario(o) {
    var p = o.mes.split("-"), ano = Number(p[0]), m = Number(p[1]) - 1;
    var i = o.meses.indexOf(o.mes), ant = i > 0 ? o.meses[i - 1] : null, prox = i >= 0 && i < o.meses.length - 1 ? o.meses[i + 1] : null;
    var primeiro = new Date(ano, m, 1).getDay(), total = new Date(ano, m + 1, 0).getDate();
    var s = '<div class="cal"><div class="cab-cal"><b>' + MESES[m].charAt(0).toUpperCase() + MESES[m].slice(1) + " de " + ano + '</b><span class="navs">' +
      '<button type="button" aria-label="Mês anterior"' + (ant ? ' data-acao="' + esc(o.acaoMes) + '" data-valor="' + ant + '"' : " disabled") + ">" + icone("volta") + "</button>" +
      '<button type="button" aria-label="Próximo mês"' + (prox ? ' data-acao="' + esc(o.acaoMes) + '" data-valor="' + prox + '"' : " disabled") + ">" + icone("abre") + "</button></span></div>" +
      '<div class="sem">' + ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"].map(function (d) { return "<span>" + d + "</span>"; }).join("") + "</div>" +
      '<div class="grade-cal">';
    for (var k = 0; k < primeiro; k++) s += '<span class="d vazio"></span>';
    for (var dia = 1; dia <= total; dia++) {
      var iso = o.mes + "-" + (dia < 10 ? "0" : "") + dia, x = o.dias[iso];
      if (!x) { s += '<span class="d sem-dado"><span class="n">' + dia + "</span></span>"; continue; }
      s += '<button type="button" class="d' + (o.sel === iso ? " on" : "") + '" style="--int:' + Math.max(0, Math.min(1, x.int || 0)).toFixed(3) + '" data-acao="' +
        esc(o.acao) + '" data-valor="' + iso + '"' + (x.dica ? ' data-dica="' + esc(x.dica) + '"' : "") + ' aria-label="' + esc(dia + " de " + MESES[m] + ": " + x.valor) + '">' +
        '<span class="n">' + dia + '</span><span class="v">' + esc(x.valor) + "</span></button>";
    }
    return s + "</div></div>";
  }

  // Chamada ao vivo no porteiro (página Desenvolvedor), com a sessão.
  function chamarDev(rota, corpo) {
    var op = { method: corpo === undefined ? "GET" : "POST", headers: { authorization: "Bearer " + (estado.sessao || "") } };
    if (corpo !== undefined) { op.headers["content-type"] = "application/json"; op.body = JSON.stringify(corpo); }
    return fetch(CFG.porteiro + rota, op).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401) { porta("Sua sessão terminou. Digite a senha de novo."); throw new Error("sessao"); }
        return { status: r.status, j: j };
      });
    });
  }

  function baixarArquivo(nome, texto, tipo) {
    var url = URL.createObjectURL(new Blob([texto], { type: tipo || "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url; a.download = nome; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }

  function lembrar(chave, valor) {
    var k = "sa-" + CFG.pagina + "-" + chave;
    try { if (valor === undefined) return localStorage.getItem(k); localStorage.setItem(k, valor); } catch (e) { /* só nesta visita */ }
    return valor;
  }

  var api = { esc: esc, fmt: fmt, icone: icone, cor: cor, arco: arco, rosca: rosca, colunas: colunas, barras: barras, tile: tile, rede: rede, faixas: faixas,
              aviso: aviso, secao: secao, linhaDica: linhaDica, cfg: function () { return CFG; },
              url: function (id) { var p = CFG.paginas.filter(function (x) { return x.id === id; })[0]; return p && p.url; },
              abas: abas, tabela: tabela, chamarDev: chamarDev, lerCopia: lerCopia, baixarArquivo: baixarArquivo, lembrar: lembrar,
              retratil: retratil, aberto: aberto, mini: mini, tag: tag, uso: uso, filtros: filtros, calendario: calendario,
              redesenhar: function () { desenhar(true); }, previa: function () { return Boolean(P); },
              abaInicial: function () { var a = estado.abaInicial; estado.abaInicial = null; return a; },
              atualizado: function () { return estado.atualizado; } };

  // ------------------------------------------------------------ entrada
  SA.pagina = function (def) {
    if (window["__sa_" + CFG.pagina]) return;
    window["__sa_" + CFG.pagina] = true;
    estado.def = def;
    var iniciar = function () {
      montar();
      var s = sessaoDoEndereco();
      if (!s) { porta(); return; }
      chamar("/sessao", { sessao: s }).then(function (r) {
        if (r.status === 200) { estado.sessao = s; guardar(r.j); carregar(); }
        else porta("Sua sessão terminou. Digite a senha de novo.");
      }).catch(function () { porta(); });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
  };
  SA.api = api;
})();

/* ia.js — Cérebro SuperAdds: a página só da IA.
   O raciocínio de hoje em cadeias ("dia · loja · horário · quem · produto, porque... porque..."), as sugestões de mudança,
   os padrões e as hipóteses testadas, o mercado (com o dado como juiz), o que dá e o que não dá para prever, os dias
   parecidos com hoje, a auditoria do Claude e o diário de cada decisão da IA.
   Dados: central/ia.json (cerebro.py, na rotina das 2h; a auditoria do Claude entra pelo /cerebro no VS Code). */

var SA_IA = { alvo: "lida", hf: {}, aba: null };

var IA_FORCA = { confirmado: "confirmado", medido: "medido", "em teste": "em teste", contexto: "contexto", refutado: "não se repetiu" };
var IA_REV = { aprovada: ["Aprovada pelo revisor", "bom"], rebaixada: ["Rebaixada pelo revisor", "atencao"], reprovada: ["Reprovada", "critico"],
               "sem revisão": ["Sem revisão", "neutro"] };
var IA_CONF = { alta: ["Confiança alta", "bom"], "média": ["Confiança média", "atencao"], baixa: ["Confiança baixa", "neutro"] };
var IA_HIP = { vivo: ["Viva", "bom"], "em teste": ["Em teste", "atencao"], descartado: ["Descartada", "critico"] };
var IA_PAD = { confirmado: ["Confirmado", "bom"], "em teste": ["Em teste", "atencao"], "não se repetiu": ["Não se repetiu", "critico"] };
var IA_FONTE = { descoberta: "achada nos dados", analista: "analista (Groq)", claude: "auditoria do Claude" };
var IA_TIPO = { horario: "Horário", loja: "Loja", template: "Template", mensagem: "Mensagem", teste: "Teste A/B" };
var IA_PAPEL = { analista: "Analista", revisor: "Revisor", "notícias: triagem": "Notícias · triagem", "notícias: visão do mercado": "Notícias · visão",
                 "estratégia do dia": "Estratégia do dia", "personas": "Personas" };

function iaCap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }

var IA_ACAO = { manter: ["Manter", "bom"], testar: ["Teste A/B", "atencao"], trocar: ["Trocar", "bom"] };
var IA_TESTE = { "aguardando o disparador": ["Aguardando o disparador", "atencao"], rodando: ["Rodando", "bom"], "desafiante venceu": ["Desafiante venceu", "bom"],
                 "campeão venceu": ["Campeão venceu", "neutro"], empate: ["Empate", "neutro"] };
var IA_ATIVOS = ["aguardando o disparador", "rodando"];

// As ordens por horário, com os horários de mesma ordem juntos (o consignado tem um teste só, o dia todo)
function iaGrupos(ordens) {
  var g = [];
  (ordens || []).forEach(function (o) {
    var k = [o.produto, o.produto === "Consórcio imobiliário" ? o.janela : "", o.acao, o.teste || "",
             o.templates.map(function (t) { return t.template + ":" + t.peso; }).join("|")].join("#");
    var x = g.filter(function (y) { return y._k === k; })[0];
    if (x) x.janelas.push(o.janela); else g.push(Object.assign({}, o, { _k: k, janelas: [o.janela] }));
  });
  g.forEach(function (x) { x.quando = x.janelas.length === 4 ? "todos os horários" : x.janelas.length > 1 ? x.janelas.join(" e ") : x.janela + " (" + x.horario + ")"; });
  return g;
}

function iaOrdemTxt(ui, o) {
  var esc = ui.esc;
  if (o.templates.length === 1) return "<b>" + esc(o.templates[0].template) + "</b> em 100%";
  return o.templates.map(function (t) { return t.peso + "% <b>" + esc(t.template) + "</b>" + (t.papel === "desafiante" ? " <small>(desafiante)</small>" : ""); }).join(" + ");
}

function iaHojeTxt(ui, o) {
  var h = o.hoje || [];
  return h.length ? h.slice(0, 2).map(function (x) { return ui.fmt.pct(x.pct, 0) + " " + ui.esc(x.template); }).join(" · ") : "sem envio desse produto";
}

function iaTempos(ui, d) {
  var esc = ui.esc, f = ui.fmt, dec = d.decisao || {}, pl = dec.placar || {}, o = (pl.dias || []).slice(-1)[0], pa = dec.plano_amanha || {},
      of = dec.oficial_hoje || {}, ja = dec.jeito_atual || {}, pv = pa.previsao || {};
  var li = function (x) { return "<li>" + x + "</li>"; };
  // Já fizemos (ontem)
  var ontem = '<div class="cartao tempo"><div class="cab-t"><span class="rot">Já fizemos</span><b>Ontem · ' + esc(o ? f.dataLonga(o.dia) + " (" + o.dia_semana + ")" : "—") + "</b></div>";
  if (o) {
    ontem += '<div class="grande">' + esc(f.pct(o.leitura)) + "<small>de leitura</small></div>" +
      '<div class="cap">' + esc(f.num(o.envios) + " envios · " + f.num(o.lidas) + " lidas" + (o.fechado ? "" : " · a leitura fecha às 7h")) + "</div><ul>" +
      li("Eu previa <b>" + esc(f.pct(o.previsto)) + "</b> (de " + esc(f.pct(o.faixa[0]) + " a " + f.pct(o.faixa[1])) + ") " +
         ui.tag(o.dentro ? "Dentro da faixa" : "Fora da faixa", o.dentro ? "bom" : "critico") +
         (o.fonte === "reconstruída" ? '<br><small class="cap">previsão reconstruída: o Cérebro ainda não existia nesse dia; refeita só com os dias de antes</small>' : "")) +
      li("Por horário: <b>" + o.acertos + " de " + o.avaliadas + "</b> previsões certas") +
      li(o.mudancas_pedidas ? "O plano pediu <b>" + o.mudancas_pedidas + " mudança(s)</b> de template; o disparador fez <b>" + o.mudancas_feitas + "</b> " +
         ui.tag(o.mudancas_feitas === o.mudancas_pedidas ? "Plano seguido" : o.mudancas_feitas ? "Plano seguido em parte" : "Plano não seguido",
                o.mudancas_feitas === o.mudancas_pedidas ? "bom" : "atencao") : "O plano não pediu mudança de template") + "</ul>";
  } else ontem += '<p class="cap">Ainda sem dia com envio para conferir.</p>';
  ontem += "</div>";

  // Estamos fazendo (hoje)
  var t0 = (ja.templates || [])[0] || {}, t1 = (ja.templates || [])[1];
  var hoje = '<div class="cartao tempo"><div class="cab-t"><span class="rot">Estamos fazendo</span><b>Hoje · ' + esc(f.dataLonga(dec.hoje) || "—") + "</b></div>" +
    '<div class="grande">' + esc(f.pct(t0.pct, 0)) + '<small>com o mesmo template</small></div><div class="cap">' + esc((t0.template || "—") + (t1 ? " · " + f.pct(t1.pct, 0) + " " + t1.template : "")) + "</div><ul>" +
    li("O disparador manda cerca de <b>" + esc(f.num(ja.ritmo_hora)) + " por hora</b>, das " + esc(((ja.por_hora || [])[0] || {}).hora + "h às " + ((ja.por_hora || []).slice(-1)[0] || {}).hora + "h") +
       " <small class=\"cap\">(o jeito de " + esc(f.data(ja.dia)) + ", o último dia com dado)</small>");
  if (of.antigo) {
    hoje += li("O plano em vigor (" + esc(of.motor || "—") + ") destaca <b>" + esc((of.destaque || []).join(" e ") || "—") + "</b> em " + of.lojas_destaque + " lojas e pede " +
      (of.pedidos || []).length + " teste(s) em lojas soltas, um template diferente em cada");
  } else if (of.ordens) {
    var mud = of.ordens.filter(function (x) { return x.muda; }).length;
    hoje += li("O plano em vigor (" + esc(of.motor || "Cérebro") + ") pede <b>" + mud + " mudança(s)</b> de template por horário");
  }
  var naoFez = o && o.mudancas_pedidas && o.mudancas_feitas < o.mudancas_pedidas;
  hoje += li("Bate com o plano? " + (naoFez ? ui.tag("Ainda não", "atencao") + " os testes pedidos não saíram: o disparador segue com o template de sempre" :
                                         ui.tag("Sim", "bom") + " nada pendente do plano de ontem")) + "</ul></div>";

  // Vamos fazer (amanhã)
  var gs = iaGrupos(pa.ordens);
  var amanha = '<div class="cartao tempo amanha"><div class="cab-t"><span class="rot">Vamos fazer</span><b>Amanhã · ' + esc(f.dataLonga(pa.dia) + " (" + (pa.dia_semana || "") + ")") + "</b></div>" +
    '<div class="grande">' + esc(f.pct(pv.leitura)) + '<small>de leitura esperada</small></div><div class="cap">' +
    esc(pv.faixa ? "faixa de " + f.pct(pv.faixa[0]) + " a " + f.pct(pv.faixa[1]) + " · ~" + f.num(pv.lidas) + " lidas em ~" + f.num(pv.envios) + " envios · ~" + f.num(pv.interesse) + " interesses" : "sem previsão") +
    "</div><ul>" + gs.map(function (g) {
      var a = IA_ACAO[g.acao] || [g.acao, "neutro"];
      return li(ui.tag(a[0], a[1]) + " <b>" + esc(g.produto_nome + " · " + g.quando) + "</b><br>" + iaOrdemTxt(ui, g));
    }).join("") + "</ul>" +
    ((pa.calendario || {}).feriado ? ui.aviso("Amanhã é feriado (" + esc(pa.calendario.feriado) + "): o resultado vale, mas não entra nas conclusões de dia da semana.", "info") : "") + "</div>";
  return '<div class="grade g3 tempos" style="margin-bottom:16px">' + ontem + hoje + amanha + "</div>";
}

function iaOrdens(ui, d) {
  var esc = ui.esc, f = ui.fmt, dec = d.decisao || {}, pa = dec.plano_amanha || {}, gs = iaGrupos(pa.ordens);
  var porque = function (g) {
    if (g.acao === "manter") return "lê " + (g.previsao === "acima" ? "acima" : "perto") + " da média (" + (g.contra_media > 0 ? "+" : "") + f.num(g.contra_media, 1) + " pts): não se mexe no que funciona";
    if (g.acao === "trocar") return "o desafiante venceu o teste deste horário";
    if (g.produto !== "Consórcio imobiliário") return "pouco volume: um teste só, o dia todo, para juntar base mais rápido";
    return "lê " + (g.previsao === "abaixo" ? "abaixo da" : "na") + " média (" + (g.contra_media > 0 ? "+" : "") + f.num(g.contra_media, 1) + " pts): o teste " + g.teste + " procura um template melhor";
  };
  var corpo = ui.tabela([
    { t: "Produto · horário", k: function (g) { return "<b>" + esc(g.produto_nome) + "</b> · " + esc(g.quando); }, esq: true, html: true },
    { t: "O disparador hoje", k: function (g) { return iaHojeTxt(ui, g); }, esq: true, html: true },
    { t: "Amanhã", k: function (g) { var a = IA_ACAO[g.acao] || [g.acao, "neutro"]; return ui.tag(a[0], a[1]) + '<div style="margin-top:4px">' + iaOrdemTxt(ui, g) + "</div>"; }, esq: true, html: true },
    { t: "Muda?", k: function (g) { return g.muda ? ui.tag("Muda", "atencao") : ui.tag("Igual", "neutro"); }, html: true },
    { t: "Leitura esperada", k: function (g) { return g.produto === "Consórcio imobiliário" ? f.pct(g.leitura_esperada) : "—"; } },
    { t: "Por quê", k: porque, esq: true }
  ], gs, { min: 1000, vazio: "Sem ordens nesta rodada." });

  var testes = (dec.testes || []).filter(function (t) { return IA_ATIVOS.indexOf(t.status) >= 0; });
  if (testes.length) {
    corpo += ui.secao("Testes A/B", "critério escrito antes; com 1.000 entregues de cada lado (ou 300+ e 95% de certeza), o que ler mais fica") +
      '<div class="grade g3">' + testes.map(function (t) {
        var futuro = t.planejado_em > dec.dados_ate && !t.desafiante_n, st = futuro ? ["Começa " + f.data(t.planejado_em), "neutro"] : IA_TESTE[t.status] || [t.status, "neutro"];
        var onde = t.janelas.length === 4 ? "todos os horários" : t.janelas.join(" e ");
        var n = function (v) { return f.num(v); }, uso = function () { return ui.uso.apply(null, arguments).replace(/do limite/g, "do alvo"); };
        var frase = t.status === "rodando"
          ? "O desafiante lê " + f.pct(t.desafiante_leitura) + " contra " + f.pct(t.campeao_leitura) + " do campeão · certeza de ser melhor: " + f.pct(t.p_melhor, 0) + "."
          : futuro ? "No ritmo de ~" + n(t.entregues_dia) + " entregues por dia nesse horário, a resposta sai em ~" + (t.dias_para_resposta || "?") + " dia(s), se o disparador seguir a ordem."
          : "O desafiante ainda não saiu: aguardando o disparador desde " + f.data(t.planejado_em) + ".";
        return '<div class="cartao"><div class="topo"><div><h3>' + esc(t.id + " · " + (t.produto === "Consórcio imobiliário" ? "consórcio" : "consignado CLT") + " · " + onde) + "</h3>" +
          '<div class="cap">' + esc(t.campeao + " × " + t.desafiante + (t.formato ? " (" + t.formato + ")" : "")) + "</div></div>" + ui.tag(st[0], st[1]) + "</div>" +
          uso("Campeão · entregues", t.campeao_n || 0, 1000, n, t.campeao_leitura != null ? "lê " + f.pct(t.campeao_leitura) : "") +
          uso("Desafiante · entregues", t.desafiante_n || 0, 1000, n, t.desafiante_leitura != null ? "lê " + f.pct(t.desafiante_leitura) : "") +
          '<p class="cap" style="margin-top:8px;font-size:12.5px">' + esc(frase) + "</p></div>";
      }).join("") + "</div>";
  }
  var pv = dec.para_voce || [];
  if (pv.length) {
    corpo += ui.secao("Decisões que dependem de você", "o motor não muda isso sozinho") +
      '<div class="lista-ia">' + pv.map(function (x) { return "<div><h5>" + esc(x.titulo) + "</h5><p>" + esc(x.texto) + "</p></div>"; }).join("") + "</div>";
  }
  var nota = '<p class="cap" style="margin-top:12px;font-size:12px">As ordens também ficam em arquivo (SharePoint › SuperAdds › estrategia › cerebro › ordens), ' +
    "um por dia, no formato que o disparador poderá ler sozinho: horário, produto e o peso de cada template. O envio nunca para e o total do dia não muda.</p>";
  return ui.retratil({ id: "ia-ordens", aberto: true, titulo: "As ordens de amanhã, horário a horário", icone: "seta",
    sub: esc("o que o disparador faz hoje × o que eu faria amanhã, os testes A/B e o que depende de você"),
    direita: ui.mini("mudam", String(gs.filter(function (g) { return g.muda; }).length)) + ui.mini("testes", String(testes.length)), corpo: corpo + nota });
}

function iaPlacar(ui, d) {
  var esc = ui.esc, f = ui.fmt, dec = d.decisao || {}, pl = dec.placar || {}, ds = dec.disputa || {};
  var corpo = '<div class="grade g4" style="margin-bottom:14px">' +
    ui.tile("Leitura do dia na faixa", esc(pl.dias_avaliados ? pl.dentro + " de " + pl.dias_avaliados : "—") + "<small>dias</small>", "a faixa cobre 8 de cada 10 erros dos dias de antes", "var(--s1)") +
    ui.tile("Por horário", esc(f.pct(pl.pct_horarios, 0)), esc(pl.acertos + " de " + pl.avaliadas + " previsões certas (acima ou abaixo da média do dia)"), "var(--s3)") +
    ui.tile("Erro médio do dia", esc(pl.erro_medio != null ? f.num(pl.erro_medio, 1) : "—") + "<small>pontos</small>", "entre a leitura prevista e a real", "var(--s4)") +
    ui.tile("Mudanças feitas", esc((pl.mudancas_feitas || 0) + " de " + (pl.mudancas_pedidas || 0)), "o que os planos pediram e o disparador fez", "var(--s7)") + "</div>";
  corpo += ui.tabela([
    { t: "Dia", k: function (x) { return f.dataLonga(x.dia) + " · " + x.dia_semana; }, esq: true },
    { t: "Previsto", k: function (x) { return f.pct(x.previsto) + " (" + f.pct(x.faixa[0], 0) + "–" + f.pct(x.faixa[1], 0) + ")"; } },
    { t: "Aconteceu", k: function (x) { return f.pct(x.leitura) + (x.fechado ? "" : " (aberta)"); } },
    { t: "Na faixa?", k: function (x) { return x.dentro ? ui.tag("Dentro", "bom") : ui.tag("Fora", "critico"); }, html: true },
    { t: "Por horário", k: function (x) { return x.avaliadas ? x.acertos + " de " + x.avaliadas : "—"; } },
    { t: "Mudanças feitas", k: function (x) { return x.mudancas_pedidas ? x.mudancas_feitas + " de " + x.mudancas_pedidas : "—"; } },
    { t: "Previsão", k: function (x) { return x.fonte === "guardada" ? "guardada antes do dia" : "reconstruída"; } }
  ], (pl.dias || []).slice().reverse(), { min: 860, vazio: "Ainda sem dias para conferir." });
  var pr = ds.previsores || {};
  corpo += ui.secao("Disputa de previsores", ds.regra || "") + ui.tabela([
    { t: "Previsor", k: "nome", esq: true },
    { t: "Acerto", k: "pct", f: function (v) { return f.pct(v); } },
    { t: "Previsões", k: "previsoes", f: function (v) { return f.num(v); } },
    { t: "Erro médio", k: "erro", f: function (v) { return v == null ? "—" : f.num(v, 1) + " pts"; } },
    { t: "Situação", k: function (x) { return x.situacao === "campeão" ? ui.tag("Campeão", "bom") : ui.tag("Desafiante", "neutro"); }, html: true }
  ], Object.keys(pr).map(function (k) { return pr[k]; }), { min: 1 }) +
    '<p class="cap" style="margin-top:10px;font-size:12.5px">Os 14 dias antes de hoje, cada um previsto só com os dias de antes dele. Prever por loja não acerta mais que por horário: ' +
    "as ordens são por horário, em todas as lojas, e a loja entra só pelos clientes no caixa.</p>";
  return ui.retratil({ id: "ia-placar", aberto: false, titulo: "Placar: o que eu previ e pedi × o que aconteceu", icone: "recibo",
    sub: esc("os últimos dias, a previsão (guardada antes do dia ou reconstruída) contra o real, e se o disparador fez o que o plano pediu"),
    direita: ui.mini("na faixa", pl.dias_avaliados ? pl.dentro + "/" + pl.dias_avaliados : "—") + ui.mini("por horário", f.pct(pl.pct_horarios, 0)), corpo: corpo });
}

// Etiqueta de evidência (E12): passando o mouse, o texto e a força dela
function iaChip(ui, d, id) {
  var e = (d.evidencias || {})[id];
  if (!e) return "";
  var forca = IA_FORCA[e.forca] || e.forca;
  var dica = "<b>" + ui.esc(id + " · " + forca) + '</b><div class="txt">' + ui.esc(e.texto) + "</div>";
  return '<span class="ev" data-dica="' + ui.esc(dica) + '">' + ui.esc(id) + "<small>" + ui.esc(forca) + "</small></span>";
}

function iaCadeia(ui, d, c) {
  var esc = ui.esc, rv = c.revisao || {}, conf = IA_CONF[c.confianca], rev = IA_REV[rv.veredito], q = [];
  q.push("<span>" + ui.icone("calendario") + esc(c.dia_semana || "—") + "</span>");
  if (c.janela) q.push("<span>" + ui.icone("relogio") + esc(c.janela + (c.horario ? " (" + c.horario + ")" : "")) + "</span>");
  if (c.loja) q.push("<span>" + ui.icone("loja") + esc(c.loja === "todas" ? "todas as lojas" : c.loja) + "</span>");
  if (c.produto) q.push("<span>" + ui.icone("alvo") + esc(c.produto) + (c.template ? " · " + esc(c.template) : "") + "</span>");
  var tags = (conf ? ui.tag(conf[0], conf[1]) : "") + (rev ? ui.tag(rev[0], rev[1]) : "") + (c.fonte === "calculada" ? ui.tag("Raciocínio calculado", "neutro") : "");
  var elos = (c.elos || []).map(function (e) {
    var cls = e.forca === "contexto" ? "ctx" : e.forca === "em teste" ? "fraco" : "";
    return "<li" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(e.texto) + iaChip(ui, d, e.evidencia) + "</li>";
  }).join("");
  var pv = c.previsao || {}, pe = [];
  if (c.quem) pe.push("Quem: <b>" + esc(c.quem) + "</b>");
  if (pv.valor != null) pe.push("Previsão: <b>" + esc((pv.metrica || "leitura") + " " + (pv.direcao || "acima") + " de " + ui.fmt.pct(pv.valor, 1)) + "</b>");
  if (c.como_medir) pe.push("Como medir: " + esc(c.como_medir));
  var quemRev = rv.por === "código" ? "Conferência do código" : "Revisor" + (d.modelos && d.modelos.revisor ? " (" + d.modelos.revisor + ")" : "");
  return '<div class="cadeia"><div class="cab-c"><div style="min-width:0"><div class="quando">' + q.join("") + "</div><h4>" + esc(c.conclusao || "(sem conclusão válida)") + "</h4></div>" +
    '<div class="tags">' + tags + "</div></div>" + (elos ? '<ul class="elos">' + elos + "</ul>" : "") +
    (pe.length ? '<div class="pe">' + pe.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" : "") +
    (rv.motivo ? '<div class="revisao">' + ui.icone("info") + "<span><b>" + esc(quemRev) + ":</b> " + esc(rv.motivo) +
      (rv.risco && rv.risco !== "nenhum" ? " · risco: " + esc(rv.risco) : "") + "</span></div>" : "") + "</div>";
}

function iaTopo(ui, d) {
  var esc = ui.esc, f = ui.fmt, r = d.regime || {}, l = r.leitura || {}, cal = d.calendario || {}, pv = (d.previsibilidade || {}).lida || {}, m = d.mercado || {};
  var marcos = (cal.marcos || []).filter(function (x) { return x.tipo !== "adiantamento" && x.tipo !== "salário"; }).slice(0, 2)
    .map(function (x) { return x.texto.split(":")[0] + " em " + x.em_dias + " dia(s)"; });
  var visao = (m.visao || []).map(function (v) { return v.produto + ": " + v.vies; });
  return '<div class="grade g4" style="margin-bottom:16px">' +
    ui.tile("Campanha", esc(r.rotulo || "—"), esc(l.frase || "ainda sem dias fechados suficientes"), "var(--s1)") +
    ui.tile("Calendário", esc(iaCap(cal.fase_mes) + " do mês"), esc("salário CLT até " + f.data(cal.proximo_salario) + " (em " + cal.dias_ate_salario + " dia(s))" +
      (marcos.length ? " · " + marcos.join(" · ") : "")), "var(--s3)") +
    ui.tile("Mercado", esc(m.total != null ? f.num((m.itens || []).length) + " de " + f.num(m.total) : "—") + "<small>manchetes</small>",
      esc(m.driver || (visao.length ? visao.join(" · ") : "sem leitura do mercado nesta rodada")), "var(--s7)") +
    ui.tile("Prever envio a envio", esc(pv.auc != null ? "AUC " + f.num(pv.auc, 2) : "—"), esc(pv.veredito || "pouca base"), "var(--s4)") + "</div>";
}

function iaRaciocinio(ui, d) {
  var esc = ui.esc, cad = d.cadeias || [], rep = d.reprovadas || [], corpo = "";
  if (d.resumo) {
    corpo += '<div class="cartao" style="box-shadow:none;background:var(--sup2);margin-bottom:14px"><div class="topo"><div><h3>' + (d.alvo ? "Amanhã, hoje e ontem" : "Leitura do dia") +
      '</h3><div class="cap">' + esc("escrito pelo analista (" + ((d.modelos || {}).analista || "IA") + ") só com as evidências numeradas") + "</div></div></div>" +
      '<p style="font-size:15px;line-height:1.55">' + esc(d.resumo) + "</p>" +
      (d.comentario_revisor ? '<p class="cap" style="margin-top:8px;font-size:12.5px"><b>O revisor sobre o conjunto:</b> ' + esc(d.comentario_revisor) + "</p>" : "") + "</div>";
  }
  if (/calculado/.test(d.motor || "")) {
    corpo += ui.aviso("Hoje vale o <b>raciocínio calculado</b>" + esc((d.motor || "").replace(/^raciocínio calculado/, "")) +
      ": as cadeias abaixo vêm direto dos números, sem texto da IA.", "info");
  }
  corpo += '<div class="cadeias">' + (cad.length ? cad.map(function (c) { return iaCadeia(ui, d, c); }).join("")
    : '<div class="cartao"><p class="cap">Nenhuma cadeia passou na conferência hoje.</p></div>') + "</div>";
  if (rep.length) {
    corpo += '<div style="margin-top:14px">' + ui.retratil({ id: "ia-reprovadas", leve: true, titulo: "Reprovadas (" + rep.length + ")",
      sub: "o que a conferência do código ou o revisor barrou, e por quê", corpo: '<div class="cadeias">' + rep.map(function (c) { return iaCadeia(ui, d, c); }).join("") + "</div>" }) + "</div>";
  }
  return ui.retratil({ id: "ia-raciocinio", aberto: true, titulo: d.alvo ? "Por quê: o raciocínio de cada ordem de amanhã" : "Raciocínio de hoje", icone: "ia",
    sub: esc("dia · horário · quem · produto · a ordem, e o porquê de cada elo. Passe o mouse no E1, E2… para ver a evidência"),
    direita: ui.mini("cadeias", String(cad.length)) + ui.mini("reprovadas", String(rep.length)), corpo: corpo });
}

function iaSugestoes(ui, d) {
  var esc = ui.esc, s = d.sugestoes || [], aud = (d.auditoria || {}).mudancas_sugeridas || [];
  var item = function (x, rotulo, doClaude) {
    var sit = doClaude ? ui.tag("Auditoria do Claude", "neutro") : x.situacao === "pronta" ? ui.tag("Base confirmada", "bom") : ui.tag("Fantasma: observar antes", "atencao");
    var rv = x.revisao && IA_REV[x.revisao.veredito] ? ui.tag(IA_REV[x.revisao.veredito][0], IA_REV[x.revisao.veredito][1]) : "";
    return '<div class="item-plano"><span class="n">' + esc(rotulo) + "</span><div><h4>" + esc(x.titulo) + "</h4>" +
      '<p class="porque" style="margin-top:6px"><b>O que fazer:</b> ' + esc(x.acao) + "</p>" +
      '<p class="porque" style="margin-top:4px"><b>Por quê:</b> ' + esc(x.porque) + (x.evidencias || []).map(function (e) { return iaChip(ui, d, e); }).join("") + "</p>" +
      (x.revisao && x.revisao.motivo ? '<p class="cap" style="font-size:12px;margin-top:6px">Revisor: ' + esc(x.revisao.motivo) + "</p>" : "") +
      '</div><div class="lado-d">' + (x.tipo ? ui.tag(IA_TIPO[x.tipo] || x.tipo, "neutro") : "") + sit + rv + "</div></div>";
  };
  var corpo = ui.aviso("<b>Fantasma primeiro:</b> nenhuma sugestão muda o disparo sozinha. As de <b>base confirmada</b> estão prontas para um teste; as <b>fantasmas</b> ficam em " +
    "observação até as hipóteses delas se confirmarem nos próximos dias. O envio nunca para: o que muda é o template, a mensagem e onde a equipe olha.", "info") +
    '<div class="plano">' + (s.length ? s.map(function (x) { return item(x, x.id, false); }).join("") : '<div class="cartao"><p class="cap">Nenhuma sugestão passou na conferência hoje.</p></div>') +
    aud.map(function (x, i) { return item(x, "C" + (i + 1), true); }).join("") + "</div>";
  return ui.retratil({ id: "ia-sugestoes", aberto: true, titulo: "Sugestões de mudança", icone: "seta",
    sub: esc("como orquestrar os disparos: template, mensagem, testes A/B nos horários fracos"),
    direita: ui.mini("do analista", String(s.length)) + ui.mini("do Claude", String(aud.length)), corpo: corpo });
}

function iaCalor(ui, d) {
  var esc = ui.esc, f = ui.fmt, c = d.calor || {};
  if (!c.linhas || !c.linhas.length) return "";
  var todas = [];
  c.linhas.forEach(function (l) { l.celulas.forEach(function (x) { if (x) todas.push(x.leitura); }); });
  var lo = Math.min.apply(null, todas), hi = Math.max.apply(null, todas);
  var tab = '<div class="tabela-caixa"><table class="t compacta"><thead><tr><th style="text-align:left">Dia \\ horário</th>' +
    c.janelas.map(function (j) { return "<th>" + esc(j.nome) + "<br><small>" + esc(j.horario) + "</small></th>"; }).join("") + "</tr></thead><tbody>" +
    c.linhas.map(function (l) {
      return '<tr><td style="text-align:left">' + esc(l.dia_semana) + "</td>" + l.celulas.map(function (x, k) {
        if (!x) return '<td style="color:var(--mudo)">—</td>';
        var dif = x.leitura - c.media;
        return '<td class="calor" style="--int:' + (hi > lo ? (x.leitura - lo) / (hi - lo) : 0.5).toFixed(3) + '" data-dica="' +
          esc("<b>" + esc(l.dia_semana + " · " + c.janelas[k].nome) + "</b>" + ui.linhaDica("Leitura", f.pct(x.leitura)) +
              ui.linhaDica("Contra a média", (dif > 0 ? "+" : "") + f.num(dif, 1) + " pts") + ui.linhaDica("Entregues", f.num(x.n))) + '">' + esc(f.pct(x.leitura, 0)) + "</td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody></table></div>";
  return '<div class="cartao" style="margin-top:14px"><div class="topo"><div><h3>Mapa da semana: leitura por dia e horário</h3><div class="cap">' +
    esc("últimos 28 dias fechados · média " + f.pct(c.media) + " · quanto mais forte o azul, mais leitura · só grupos com 30+ entregues") + "</div></div></div>" + tab + "</div>";
}

function iaPadroes(ui, d) {
  var esc = ui.esc, f = ui.fmt, P = (d.padroes || {})[SA_IA.alvo] || { padroes: [] };
  var pts = function (v) { return v == null ? "—" : (v > 0 ? "+" : "") + f.num(v, 1) + " pts"; };
  var info = P.descoberta ? "Achados de " + f.dataLonga(P.descoberta.de) + " a " + f.dataLonga(P.descoberta.ate) + " e conferidos de " + f.dataLonga(P.holdout.de) +
    " a " + f.dataLonga(P.holdout.ate) + ", dias que não foram usados para achar (holdout). " + f.num(P.testados) + " grupos testados; só aparecem os que passam na " +
    "correção para muitos testes de uma vez (Benjamini-Hochberg, " + f.num(100 * (P.fdr || 0.1)) + "%) e têm " + f.num(P.min_n) + "+ entregues." : (P.nota || "Pouca base.");
  var corpo = ui.abas([{ id: "lida", nome: "Leitura" }, { id: "interesse", nome: "Interesse (respondeu)" }], SA_IA.alvo, "ia-alvo") +
    '<p class="cap" style="font-size:12.5px;margin-bottom:12px;max-width:980px">' + esc(info) + "</p>" +
    ui.tabela([
      { t: "Grupo", k: function (x) { return iaCap(x.texto); }, esq: true },
      { t: "O grupo", k: "taxa", f: function (v) { return f.pct(v); } },
      { t: "O resto", k: "resto", f: function (v) { return f.pct(v); } },
      { t: "Diferença", k: "diferenca", f: pts },
      { t: "Entregues", k: "n", f: function (v) { return f.num(v); } },
      { t: "Nos dias de conferência", k: function (x) { var h = x.holdout || {}; return h.diferenca == null ? "sem base" : pts(h.diferenca) + " (" + f.num(h.n) + ")"; } },
      { t: "Situação", k: function (x) { var t = IA_PAD[x.status] || [x.status, "neutro"]; return ui.tag(t[0], t[1]); }, html: true }
    ], P.padroes || [], { min: 900, altura: 440, vazio: "Nenhum grupo passou na correção para muitos testes." });

  // Hipóteses registradas (pré-registro): julgadas só com os dias depois do registro
  var hs = (d.hipoteses || []).filter(function (h) {
    return (!SA_IA.hf.status || h.status === SA_IA.hf.status) && (!SA_IA.hf.fonte || h.fonte === SA_IA.hf.fonte) && (!SA_IA.hf.alvo || h.alvo === SA_IA.hf.alvo);
  });
  var opc = function (lista, nomes) { return lista.map(function (v) { return { v: v, n: nomes[v] ? (nomes[v][0] || nomes[v]) : v }; }); };
  var cont = { vivo: 0, "em teste": 0, descartado: 0 };
  (d.hipoteses || []).forEach(function (h) { cont[h.status] = (cont[h.status] || 0) + 1; });
  corpo += '<div class="secao" style="margin-top:22px"><h2>Hipóteses registradas</h2><span>cada uma entra com data e critério; só os dias DEPOIS do registro a julgam</span></div>' +
    ui.filtros([{ id: "status", nome: "Situação", opcoes: opc(["vivo", "em teste", "descartado"], IA_HIP) },
                { id: "fonte", nome: "Quem propôs", opcoes: opc(["descoberta", "analista", "claude"], IA_FONTE) },
                { id: "alvo", nome: "Mede", opcoes: [{ v: "lida", n: "leitura" }, { v: "interesse", n: "interesse" }] }], SA_IA.hf) +
    ui.tabela([
      { t: "", k: "id" },
      { t: "Hipótese", k: function (h) { return esc(iaCap(h.texto)) + '<div class="cap" style="font-size:11.5px;margin-top:2px">' + esc(h.criterio || "") + "</div>"; }, esq: true, html: true },
      { t: "Registrada", k: function (h) { return f.data(h.criada_em) + " · " + (IA_FONTE[h.fonte] || h.fonte); } },
      { t: "Quando registrada", k: function (h) { var n = h.na_criacao; return n ? f.pct(n.taxa) + " contra " + f.pct(n.resto) : "—"; } },
      { t: "Depois do registro", k: function (h) { var x = h.futuro || {}; return x.n ? f.pct(x.taxa) + " contra " + f.pct(x.resto) + " (" + f.num(x.n) + ")" : "ainda sem dias"; } },
      { t: "Situação", k: function (h) { var t = IA_HIP[h.status] || [h.status, "neutro"]; return ui.tag(t[0], t[1]) + '<div class="cap" style="font-size:11.5px;margin-top:4px;white-space:normal">' + esc(h.motivo || "") + "</div>"; }, html: true }
    ], hs, { min: 980, altura: 460, vazio: "Nenhuma hipótese com estes filtros." });
  corpo += iaCalor(ui, d);
  return ui.retratil({ id: "ia-padroes", aberto: false, titulo: "Padrões e hipóteses", icone: "pulso",
    sub: esc("o que os dados mostram, conferido em dias que não foram usados para achar"),
    direita: ui.mini("vivas", String(cont.vivo || 0)) + ui.mini("em teste", String(cont["em teste"] || 0)) + ui.mini("descartadas", String(cont.descartado || 0)), corpo: corpo });
}

function iaMercado(ui, d) {
  var esc = ui.esc, f = ui.fmt, m = d.mercado || {}, cl = (d.auditoria || {}).mercado || [];
  var vies = { "favorável": ["Favorável", "bom"], "desfavorável": ["Desfavorável", "atencao"], neutro: ["Neutro", "neutro"] };
  var dado = { "o dado confirma": ["O dado confirma", "bom"], "o dado contradiz": ["O dado contradiz", "critico"], "o dado ainda não mostra": ["O dado ainda não mostra", "neutro"],
               "pouca base": ["Pouca base para conferir", "neutro"] };
  var corpo = ui.aviso("<b>A IA não manda sozinha: o dado é o juiz.</b> A IA só classifica manchetes reais (não pode inventar notícia). Uma visão do mercado só vale como " +
    "confirmada se a leitura ou o interesse do produto se mexeram no mesmo sentido nos últimos dias.", "info");
  if ((m.visao || []).length) {
    corpo += '<div class="lista-ia" style="margin-bottom:16px">' + m.visao.map(function (v) {
      var a = vies[v.vies] || [v.vies, "neutro"], b = dado[v.dado] || [v.dado || "—", "neutro"];
      return "<div><h5><span>" + esc(v.produto === "geral" ? "Consumo em geral" : v.produto) + '</span><span style="display:flex;gap:6px;flex-wrap:wrap">' + ui.tag(a[0], a[1]) + ui.tag(b[0], b[1]) + "</span></h5>" +
        "<p>" + esc(v.motivo) + (v.dado_txt ? " <b>Nos dados:</b> " + esc(v.dado_txt) + "." : "") + "</p></div>";
    }).join("") + "</div>";
  }
  var efeito = { "mais procura": ["Mais procura", "bom"], "menos procura": ["Menos procura", "atencao"], neutro: ["Neutro", "neutro"] };
  var linhas = (m.itens || []).concat(cl.map(function (x) { return { titulo: x.titulo, link: x.url, fonte: x.fonte + " (Claude)", data: x.data, produto: x.produto, efeito: x.efeito }; }));
  corpo += ui.tabela([
    { t: "Data", k: function (n) { return f.data(n.data); } },
    { t: "Manchete", k: function (n) { return n.link ? '<a class="link-ext" href="' + esc(n.link) + '" target="_blank" rel="noopener">' + esc(n.titulo) + "</a>" : esc(n.titulo); }, esq: true, html: true },
    { t: "Fonte", k: "fonte", esq: true },
    { t: "Produto", k: function (n) { return n.produto === "geral" ? "geral" : n.produto || "—"; }, esq: true },
    { t: "Efeito", k: function (n) { var e = efeito[n.efeito]; return e ? ui.tag(e[0], e[1]) : "—"; }, html: true },
    { t: "Por quê", k: function (n) { return n.porque || ""; }, esq: true }
  ], linhas, { min: 980, altura: 420, vazio: "Sem manchetes nesta rodada." });
  return ui.retratil({ id: "ia-mercado", aberto: false, titulo: "Mercado", icone: "nuvem",
    sub: esc((m.consultado_em ? "Google Notícias, últimos 7 dias, consultado em " + f.dataLonga(m.consultado_em) + " " + m.consultado_em.slice(11, 16) : "sem consulta nesta rodada") +
             (m.driver ? " · " + m.driver : "")),
    direita: ui.mini("relevantes", f.num((m.itens || []).length)) + ui.mini("lidas", f.num(m.total || 0)), corpo: corpo });
}

function iaPrever(ui, d) {
  var esc = ui.esc, f = ui.fmt, pv = d.previsibilidade || {};
  var cartao = function (p, cor) {
    if (!p) return "";
    var dias = p.dias || [];
    return '<div class="cartao"><div class="topo"><div><h3>' + esc(iaCap(p.nome)) + "</h3><div class=\"cap\">" + esc(p.veredito || "") + "</div></div></div>" +
      '<div class="grade g3" style="gap:10px;margin-bottom:12px">' +
      ui.tile("AUC (0,5 = acaso)", esc(p.auc != null ? f.num(p.auc, 2) : "—"), esc(p.faixa ? "95%: " + f.num(p.faixa[0], 2) + " a " + f.num(p.faixa[1], 2) : ""), cor) +
      ui.tile("Só quando e onde", esc(p.auc_so_momento != null ? f.num(p.auc_so_momento, 2) : "—"), "hora, dia, loja e template", cor) +
      ui.tile("20% mais apostados", esc(f.pct(p.topo20)), esc("contra " + f.pct(p.resto80) + " do resto"), cor) + "</div>" +
      (dias.length ? ui.colunas({ rotulos: dias.map(function (x) { return f.data(x.dia); }), meia: true, altura: 190, rotulo: "AUC por dia testado",
        series: [{ nome: "AUC", cor: cor, valores: dias.map(function (x) { return x.auc == null ? 0 : x.auc * 100; }) }],
        eixo: function (v) { return f.num(v / 100, 1); },
        dica: function (i) { var x = dias[i]; return "<b>" + esc(f.dataLonga(x.dia) + " · " + x.dia_semana) + "</b>" + ui.linhaDica("AUC", x.auc == null ? "sem casos" : f.num(x.auc, 2)) +
          ui.linhaDica("Entregues testados", f.num(x.entregues)) + ui.linhaDica("Treinado com", x.treino_dias + " dias antes"); } }) +
        '<div class="legenda"><span>Cada coluna: o modelo treinado só com os dias de antes, testado naquele dia. 0,5 = cara ou coroa.</span></div>' : "") +
      ((p.pesos || []).length ? '<h3 style="font-size:13px;margin:14px 0 8px">O que mais pesa (queda da AUC sem a informação)</h3>' +
        ui.barras(p.pesos.slice(0, 6).map(function (x) { return { nome: x.nome, valor: Math.max(0, x.peso), cor: cor }; }), function (v) { return f.num(v, 2) + " pts"; }) : "") + "</div>";
  };
  var fora = ((pv.lida || {}).fora || []).map(function (x) { return "<b>" + esc(x.nome) + "</b>: " + esc(x.motivo); }).join("<br>");
  var corpo = ui.aviso("<b>Sem previsão envio a envio não quer dizer sem estratégia.</b> Como no quant2h (AUC ≈ 0,52, sem vantagem por operação), aqui o ganho vem dos " +
    "<b>grupos</b> (horário, loja, forma de pagamento) e da disciplina de testar e medir, não de adivinhar quem vai ler. O modelo é testado dia a dia, só com o passado (walk-forward)." +
    (fora ? "<br><br><b>Fora do modelo (vazamento):</b><br>" + fora : ""), "info") +
    '<div class="grade g2">' + cartao(pv.lida, "var(--s1)") + cartao(pv.interesse, "var(--s3)") + "</div>";
  return ui.retratil({ id: "ia-prever", aberto: false, titulo: "Dá para prever?", icone: "alvo",
    sub: esc("o teste honesto: um modelo de árvores aprende com os dias de antes e tenta acertar o dia seguinte"),
    direita: ui.mini("AUC leitura", (pv.lida || {}).auc != null ? f.num(pv.lida.auc, 2) : "—"), corpo: corpo });
}

function iaMemoria(ui, d) {
  var esc = ui.esc, f = ui.fmt, m = d.memoria || {}, a = (d.assertividade || []).filter(function (x) { return x.assertividade != null; });
  var corpo = '<div class="grade g2"><div class="cartao"><div class="topo"><div><h3>Dias parecidos com ' + (d.alvo ? "amanhã" : "hoje") + '</h3><div class="cap">' +
    esc("dia da semana, dia do mês, mistura de pagamento e produto e volume") + "</div></div></div>" +
    (m.vizinhos && m.vizinhos.length ? ui.tabela([
      { t: "Dia", k: function (v) { return f.dataLonga(v.dia) + " · " + v.dia_semana; }, esq: true },
      { t: "Leitura", k: "leitura", f: function (v) { return f.pct(v); } },
      { t: "Interesse", k: "interesse", f: function (v) { return f.pct(v, 2); } },
      { t: "Envios", k: "envios", f: function (v) { return f.num(v); } }
    ], m.vizinhos, { min: 1 }) + '<p class="cap" style="margin-top:10px;font-size:12.5px">' + esc("A memória espera leitura de " + f.pct(m.espera) + (d.alvo ? " amanhã." : " hoje.") +
      (m.erro_memoria != null ? " Testada dia a dia, ela erra em média " + f.num(m.erro_memoria, 1) + " pontos; a média dos 7 dias anteriores erra " + f.num(m.erro_simples, 1) +
        (m.erro_memoria < m.erro_simples ? ": por enquanto a memória ganha." : ": por enquanto o jeito simples ganha.") : "")) + "</p>"
      : '<p class="cap">' + esc(m.nota || "Pouca base.") + "</p>") + "</div>" +
    '<div class="cartao"><div class="topo"><div><h3>Assertividade dos planos de estratégia</h3><div class="cap">previsões certas ÷ avaliadas, por dia (recibos)</div></div></div>' +
    (a.length ? ui.colunas({ rotulos: a.map(function (x) { return f.data(x.dia); }), meia: true, altura: 200, rotulo: "Assertividade por dia",
      series: [{ nome: "Assertividade", cor: "var(--s1)", valores: a.map(function (x) { return x.assertividade; }) }], eixo: function (v) { return f.num(v) + "%"; },
      dica: function (i) { var x = a[i]; return "<b>" + esc(f.dataLonga(x.dia)) + "</b>" + ui.linhaDica("Assertividade", f.pct(x.assertividade, 0)) +
        ui.linhaDica("Previsões", f.num(x.previsoes)) + (x.reconstruido ? ui.linhaDica("Plano", "reconstruído") : ""); } }) +
      '<div class="legenda"><span>Perto de 50% é o mesmo que cara ou coroa. O Cérebro entra nos planos a partir de hoje: compare daqui para a frente.</span></div>'
      : '<p class="cap">Ainda sem recibos com previsões avaliadas.</p>') + "</div></div>";
  return ui.retratil({ id: "ia-memoria", aberto: false, titulo: "Memória e acerto", icone: "calendario",
    sub: esc("os dias mais parecidos com hoje e quanto os planos têm acertado"), corpo: corpo });
}

function iaAuditoria(ui, d) {
  var esc = ui.esc, f = ui.fmt, a = d.auditoria, c = d.calibragem || {};
  var calib = '<dl class="kv"><dt>Grupo mínimo</dt><dd>' + esc(f.num(c.min_n_padrao)) + " entregues</dd><dt>Correção (muitos testes)</dt><dd>" + esc(f.num(100 * (c.fdr || 0))) +
    "%</dd><dt>Dias de conferência</dt><dd>" + esc(String(c.dias_holdout)) + "</dd><dt>Lista negra</dt><dd>" +
    ((c.lista_negra || []).map(function (b) { return "<b>" + esc(b.dim + (b.valor ? " = " + b.valor : "")) + "</b>: " + esc(b.motivo || ""); }).join("<br>") || "—") +
    "</dd><dt>Pedidos ao analista</dt><dd>" + ((c.foco || []).map(esc).join("<br>") || "—") + "</dd>" +
    (c.atualizado_em ? "<dt>Ajustada em</dt><dd>" + esc(f.dataLonga(c.atualizado_em) + " " + c.atualizado_em.slice(11, 16) + (c.por ? " · " + c.por : "")) + "</dd>" : "") + "</dl>";
  var como = "<b>Como rodar a auditoria:</b> no VS Code, com o Claude aberto na pasta <b>SUPERADDS\\central</b>, digite <b>/cerebro</b>. Ele lê o dossiê desta rodada, audita como " +
    "pesquisador, grava a auditoria e você publica com o seu ok. Não precisa ficar ligado: é quando você quiser.";
  var corpo;
  if (!a) {
    corpo = ui.aviso("Ainda não há auditoria do Claude. " + como, "info") + '<div class="cartao" style="margin-top:14px"><div class="topo"><div><h3>Calibragem atual</h3>' +
      '<div class="cap">o que o auditor pode ajustar, sempre dentro de limites</div></div></div>' + calib + "</div>";
  } else {
    corpo = '<div class="cartao" style="box-shadow:none;background:var(--sup2);margin-bottom:14px"><div class="topo"><div><h3>Resumo da auditoria</h3><div class="cap">' +
      esc((a.modelo || "Claude") + " · " + f.dataLonga(a.feito_em) + " " + String(a.feito_em || "").slice(11, 16) + " · sobre a rodada de " + f.dataLonga(a.rodada)) + "</div></div></div>" +
      '<p style="font-size:14.5px;line-height:1.6">' + esc(a.resumo || "") + "</p></div>";
    var blocos = [];
    if ((a.vieses || []).length) blocos.push('<div class="cartao"><div class="topo"><div><h3>Vieses e cuidados</h3></div></div><div class="lista-ia">' +
      a.vieses.map(function (v) { return "<div><h5>" + esc(v.titulo) + "</h5><p>" + esc(v.explicacao) + "</p></div>"; }).join("") + "</div></div>");
    if ((a.vereditos || []).length || a.hipoteses_novas) blocos.push('<div class="cartao"><div class="topo"><div><h3>Hipóteses julgadas</h3><div class="cap">' +
      esc((a.hipoteses_novas || 0) + " hipótese(s) nova(s) registrada(s) pela auditoria") + "</div></div></div>" +
      ui.tabela([{ t: "", k: "id" }, { t: "Hipótese", k: "texto", esq: true }, { t: "Veredito", k: "veredito" }, { t: "Por quê", k: "porque", esq: true }], a.vereditos || [],
        { vazio: "Nenhum veredito nesta auditoria." }) + "</div>");
    if ((a.perguntas || []).length) blocos.push('<div class="cartao"><div class="topo"><div><h3>Perguntas em aberto</h3><div class="cap">o que os dados ainda não respondem</div></div></div>' +
      '<div class="ia"><ul>' + a.perguntas.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></div>");
    blocos.push('<div class="cartao"><div class="topo"><div><h3>Calibragem</h3><div class="cap">o que o auditor ajustou, sempre dentro de limites</div></div></div>' + calib + "</div>");
    corpo += '<div class="grade g2">' + blocos.join("") + "</div>" + '<p class="cap" style="margin-top:12px;font-size:12px">' + como + "</p>";
  }
  return ui.retratil({ id: "ia-auditoria", aberto: !a ? false : true, titulo: "Auditoria do Claude", icone: "check",
    sub: esc(a ? "o cientista: audita vieses, julga hipóteses e recalibra · " + f.dataLonga(a.feito_em) : "o cientista, à mão, quando você pedir (/cerebro no VS Code)"),
    direita: a ? ui.mini("vereditos", String((a.vereditos || []).length)) : "", corpo: corpo });
}

function iaDiario(ui, d) {
  var esc = ui.esc, f = ui.fmt, ds = d.decisoes || [];
  var corpo = '<p class="cap" style="font-size:12.5px;margin-bottom:10px;max-width:980px">' + esc("Toda pergunta a uma IA passa por uma porta só: temperatura 0 (a mesma pergunta dá a " +
    "mesma resposta), resposta em JSON conferida pelo código e um registro de cada decisão neste PC (o pedido completo fica lá; aqui, o resumo). Só vão números somados: nenhum dado de pessoa.") + "</p>" +
    ui.tabela([
      { t: "Quando", k: function (x) { return f.data(x.quando) + " " + String(x.quando || "").slice(11, 16); } },
      { t: "Papel", k: function (x) { return IA_PAPEL[x.papel] || x.papel; }, esq: true },
      { t: "Modelo", k: "modelo", esq: true },
      { t: "Tempo", k: function (x) { return x.ms == null ? "—" : f.num(x.ms / 1000, 1) + " s"; } },
      { t: "Tokens", k: function (x) { return x.tokens == null ? "—" : f.num(x.tokens); } },
      { t: "Resultado", k: function (x) { return x.ok ? ui.tag("Respondeu", "bom") : ui.tag("Falhou", "critico") + '<div class="cap" style="font-size:11px;white-space:normal">' + esc(x.erro || "") + "</div>"; }, html: true },
      { t: "Resposta (início)", k: function (x) { return x.resposta ? x.resposta.slice(0, 160) + (x.resposta.length > 160 ? "…" : "") : "—"; }, esq: true }
    ], ds, { min: 1000, altura: 420, vazio: "Nenhuma decisão registrada nos últimos 7 dias." });
  var ok = ds.filter(function (x) { return x.ok; }).length;
  return ui.retratil({ id: "ia-diario", aberto: false, titulo: "Diário de decisões da IA", icone: "recibo",
    sub: esc("cada chamada dos últimos 7 dias: quem, qual modelo, quanto tempo e se deu certo"),
    direita: ui.mini("chamadas", f.num(ds.length)) + ui.mini("falharam", f.num(ds.length - ok)), corpo: corpo });
}

function iaComo(ui) {
  var corpo = '<div class="camadas">' +
    "<div><h5>1. Contas (sem IA)</h5><ul><li>Clima da campanha: os 3 últimos dias fechados contra os 7 de antes.</li><li>Calendário: 5º dia útil (salário CLT), 13º, " +
    "Black Friday, feriados de SP.</li><li>Teste honesto de previsão, padrões com conferência em dias novos e correção para muitos testes.</li>" +
    "<li>Dias parecidos com hoje e quem recebe em cada loja e horário.</li></ul></div>" +
    "<div><h5>2. Agentes de IA (Groq)</h5><ul><li><b>Notícias:</b> manchetes reais, classificadas; o dado confirma ou não.</li><li><b>Analista:</b> monta as cadeias " +
    "de raciocínio só com evidências numeradas.</li><li><b>Revisor:</b> outro modelo, cético: aprova, rebaixa ou reprova.</li><li>O código confere tudo: número " +
    "sem fonte cai; a confiança vem da força das evidências.</li></ul></div>" +
    "<div><h5>3. Cientista (Claude, à mão)</h5><ul><li>Lê o dossiê, procura vieses, julga hipóteses e propõe novas, já com critério.</li><li>Recalibra dentro de " +
    "limites (grupo mínimo, correção, lista negra).</li><li>Humano no loop: roda quando você pede, e publicar depende do seu ok.</li></ul></div></div>" +
    '<div class="ia" style="margin-top:16px"><p><b>Os princípios</b> (do quant2h): estudar antes de construir; nada de confiar em resultado dentro da amostra; ' +
    "honestidade acima de tudo (o que não funciona aparece aqui também); fantasma primeiro (nenhuma mudança vale antes de provar); e o envio nunca para: " +
    "o que muda é template, mensagem e teste.</p></div>";
  return ui.retratil({ id: "ia-como", aberto: false, titulo: "Como o Cérebro pensa", icone: "info", sub: "as três camadas e as regras que nenhuma IA passa por cima", corpo: corpo });
}

// Estratégias por perfil (fantasma até o futuro confirmar o grupo) e quem a Meta entrega menos
var IA_PERFIL = { "pronta para o disparador": ["Pronta para o disparador", "bom"], "fantasma (em validação)": ["Fantasma: em validação", "atencao"] };

function iaPerfis(ui, d) {
  var esc = ui.esc, f = ui.fmt, ps = (d.decisao || {}).perfis || [], ent = (d.entrega || {}).padroes || [];
  if (!ps.length && !ent.length) return "";
  var corpo = "";
  if (ps.length) {
    corpo += '<p class="cap" style="font-size:12.5px;margin-bottom:10px">Além do horário: ideias por perfil de quem comprou (idade do cadastro, forma de pagamento, ' +
      "valor da compra). Cada uma nasce de uma hipótese registrada e só fica pronta quando os dias depois do registro confirmam o grupo. Valem quando o " +
      "disparador souber escolher o template pelo perfil.</p>" +
      ui.tabela([
        { t: "Situação", k: function (s) { var t = IA_PERFIL[s.situacao] || [s.situacao, "neutro"]; return ui.tag(t[0], t[1]); }, html: true },
        { t: "A ideia", k: function (s) { return esc(s.texto); }, esq: true, html: true },
        { t: "Base depois do registro", k: function (s) { return esc(f.num(s.base) + " de " + f.num(s.base_minima)); }, html: true },
        { t: "Hipótese", k: "hipotese" }
      ], ps, { min: 760 });
  }
  if (ent.length) {
    var conf = ent.filter(function (p) { return p.status === "confirmado"; }).slice(0, 8);
    corpo += '<h4 class="sub-h">Entrega: onde a Meta entrega menos (ou mais)</h4>' +
      '<p class="cap" style="font-size:12.5px;margin-bottom:8px">Sobre todos os envios. A entrega não se escolhe (o envio nunca para), mas mostra onde a Meta segura ' +
      "a mensagem para não cansar o cliente e onde o número não tem WhatsApp.</p>" +
      (conf.length ? ui.barras(conf.map(function (p) {
        return { nome: iaCap(p.texto), valor: p.taxa, cor: p.direcao === "acima" ? ui.cor(3) : ui.cor(2), nota: "resto " + f.pct(p.resto) + " · " + f.num(p.n) + " envios" };
      }), function (x) { return f.pct(x); }) : '<p class="cap">Nenhum grupo de entrega confirmado ainda.</p>');
  }
  return ui.retratil({ id: "ia-perfis", aberto: false, titulo: "Estratégias além do horário", icone: "pessoas",
                       sub: ps.length + " ideia(s) por perfil · " + ent.filter(function (p) { return p.status === "confirmado"; }).length + " padrão(ões) de entrega confirmados", corpo: corpo });
}

// ------------------------------------------------------------------ Visão geral (a aba comercial: para a equipe e a diretoria)
var IA_TIPO_APR = { quando: "Quando", quem: "Quem", onde: "Onde", mensagem: "Mensagem", entrega: "Entrega", resultado: "Resultado",
                    "previsão": "Previsão", "não funciona": "Não funciona", conversa: "Conversas" };
var IA_MARCO = { "início": "Início", volume: "Volume", plano: "Plano", "previsão": "Previsão", acerto: "Acerto", teste: "Teste A/B",
                 "hipótese": "Hipótese", aprendizado: "Aprendizado", ajuste: "Ajuste", "revisão": "Revisão" };

function iaVisao(ui, d) {
  var v = d.vitrine, esc = ui.esc, f = ui.fmt;
  if (!v) return ui.aviso("A visão geral aparece depois da primeira rodada com o banco do Cérebro.", "info");
  var n = v.numeros, dec = d.decisao || {}, pa = dec.plano_amanha || {}, pv = pa.previsao || {};
  var dd = function (iso) { return iso ? String(iso).slice(8, 10) + "/" + String(iso).slice(5, 7) : "—"; };
  var h = '<div class="cartao" style="margin-bottom:14px"><p class="vit-frase">Todo dia, de madrugada, o Cérebro estuda cada mensagem enviada, cruza com quem ' +
    "comprou, quando e onde, confere o que ele mesmo previu no dia anterior e decide o plano de amanhã. O que se confirma fica guardado; o que " +
    "deixa de valer sai. Nada muda no disparo sem o dado provar.</p></div>";
  h += '<div class="grade g5" style="margin-bottom:14px">' +
    ui.tile("Mensagens estudadas", esc(f.num(n.envios)), esc(f.num(n.lidas) + " lidas em " + n.dias + " dias (" + dd(n.de) + " a " + dd(n.ate) + ")"), "var(--s1)") +
    ui.tile("Aprendizados guardados", esc(f.num(n.aprendizados)), "o que se confirmou nos dias seguintes", "var(--s3)") +
    ui.tile("Acerto dos horários", esc(f.pct(n.acerto_horarios, 0)), esc(n.acertos + " de " + n.avaliadas + " previsões, nos últimos " + n.dias_avaliados + " dias"), "var(--s7)") +
    ui.tile("Leitura dentro da faixa", esc(n.dias_na_faixa + " de " + n.dias_avaliados), "dias em que a leitura caiu onde ele previu", "var(--s4)") +
    ui.tile("Testes A/B", esc(String(n.testes_ativos)), esc("em andamento, de " + n.testes + " planejados"), "var(--s2)") + "</div>";

  // O que o Cérebro pensa: a rede
  h += '<div class="cartao" style="margin-bottom:14px"><div class="topo"><div><h3>O que o Cérebro pensa</h3><div class="cap">de onde vem o dado, por onde ele passa ' +
    "e o que sai no fim. Passe o mouse num ponto para ver o número.</div></div></div>" + ui.rede(v.rede) + "</div>";

  // O que ele já aprendeu
  var apr = v.aprendizados || [];
  h += '<div class="cartao" style="margin-bottom:14px"><div class="topo"><div><h3>O que ele já aprendeu</h3><div class="cap">só entra o que se repetiu em dias que ' +
    "ele não usou para descobrir; cada um segue sendo conferido</div></div></div>" +
    (apr.length ? '<div class="aprendi">' + apr.map(function (a) {
      return '<div class="item">' + ui.tag(IA_TIPO_APR[a.tipo] || iaCap(a.tipo), "neutro") + "<p>" + esc(a.texto) + "</p>" +
        '<div class="forca" role="img" aria-label="' + esc("força " + f.num(a.forca)) + '"><i style="width:' + Math.max(4, Math.min(100, a.forca || 0)) + '%"></i></div>' +
        '<div class="rodape"><span>desde ' + esc(dd(a.desde)) + " · " + esc(a.origem) + "</span><span>confirmado em " + esc(a.confirmacoes + " de " + a.rodadas) +
        " rodada(s)</span></div></div>";
    }).join("") + "</div>" : '<p class="cap" style="font-size:13px">Ainda nenhum: um padrão vira aprendizado depois de se confirmar em 3 rodadas seguidas.</p>') +
    ((v.nao_funciona || []).length ? '<h4 class="sub-h">O que ele testou e não funciona</h4><ul class="lista-check">' + v.nao_funciona.map(function (a) {
      return "<li>" + ui.tag("Não funciona", "neutro") + "<span>" + esc(a.texto) + "</span></li>";
    }).join("") + "</ul>" : "") +
    ((v.sairam || []).length ? '<h4 class="sub-h">Deixou de valer</h4><ul class="lista-check">' + v.sairam.map(function (a) {
      return "<li>" + ui.tag("Saiu " + dd(a.fim_em), "atencao") + "<span>" + esc(a.texto) + " <small class=\"cap\">(" + esc(a.motivo || "") + ")</small></span></li>";
    }).join("") + "</ul>" : "") + "</div>";

  // O que ele concretizou: a curva de acerto, o que mudou por causa do que aprendeu e a linha do tempo
  var ev = v.evolucao || [], aj = (v.ajustes || []).filter(function (a) { return a.status === "em teste"; });
  var mudou = ev.length ? '<ul class="lista-check">' + ev.map(function (e) {
      var med = e.medido_depois != null ? " <small class=\"cap\">(" + esc(e.medida || "") + ": " + esc(f.num(e.medido_antes, 1)) + " antes → " + esc(f.num(e.medido_depois, 1)) + " depois)</small>" : "";
      return "<li>" + ui.tag(dd(e.dia), "bom") + "<span>" + esc(e.texto) + med + "</span></li>";
    }).join("") + "</ul>"
    : '<p class="cap" style="font-size:13px">Ainda nenhuma mudança no disparo: os testes A/B esperam o disparador e os ajustes da previsão estão em teste. ' +
      "Assim que um teste decidir ou um ajuste provar que acerta mais, ele aparece aqui com o antes e o depois.</p>";
  if (aj.length) {
    mudou += '<h4 class="sub-h">Em teste agora</h4><ul class="lista-check">' + aj.map(function (a) {
      return "<li>" + ui.tag("Em teste", "atencao") + "<span>A previsão " + esc(a.texto) + " <small class=\"cap\">(" + esc(a.motivo || "") + ")</small></span></li>";
    }).join("") + "</ul>";
  }
  h += '<div class="grade g-21" style="margin-bottom:14px"><div class="cartao"><div class="topo"><div><h3>O que ele previu × o que aconteceu</h3>' +
    '<div class="cap">a leitura de cada dia contra a faixa que ele previu antes do disparo</div></div></div>' +
    ui.faixas(v.curva || [], { rotulo: "Leitura prevista e real por dia" }) +
    '<h4 class="sub-h" style="margin-top:16px">O que mudou por causa do que ele aprendeu</h4>' + mudou + "</div>" +
    '<div class="cartao"><div class="topo"><div><h3>A linha do tempo</h3><div class="cap">o que ele já concretizou</div></div></div><ul class="linha-tempo">' +
    (v.marcos || []).map(function (m) { return "<li><small>" + esc(dd(m.dia) + " · " + (IA_MARCO[m.tipo] || m.tipo)) + "</small>" + esc(m.texto) + "</li>"; }).join("") +
    "</ul></div></div>";

  // Amanhã ele vai… (as ordens agrupadas), o resultado da campanha e o que depende da equipe
  var gs = iaGrupos(pa.ordens), perfis = dec.perfis || [];
  var amanha = '<div class="cartao tempo amanha"><div class="cab-t"><span class="rot">Amanhã ele vai</span><b>' + esc(f.dataLonga(pa.dia) + " (" + (pa.dia_semana || "") + ")") +
    "</b></div>" + '<div class="grande">' + esc(f.pct(pv.leitura)) + '<small>de leitura esperada</small></div><div class="cap">' +
    esc(pv.faixa ? "entre " + f.pct(pv.faixa[0]) + " e " + f.pct(pv.faixa[1]) + " · cerca de " + f.num(pv.lidas) + " leituras" : "sem previsão") + "</div><ul>" +
    gs.map(function (g) {
      return "<li><b>" + esc(iaCap(g.produto_nome) + ", " + g.quando) + "</b>: " + (g.acao === "testar" ? "metade dos envios testa um template novo " +
        '<small class="cap">(' + esc(g.teste || "") + ")</small>" : g.acao === "trocar" ? "trocar para o " + esc(g.templates[0].template) : "manter o template que mais lê") + "</li>";
    }).join("") +
    (perfis.length ? "<li><b>Por perfil</b>: " + esc(perfis.length + " ideia(s) em validação, como: " + perfis[0].texto.replace(/^Para /, "para ")) + "</li>" : "") + "</ul></div>";
  var c = v.campanha;
  var camp = '<div class="cartao"><div class="topo"><div><h3>Resultado da campanha</h3><div class="cap">a planilha DRE do Porto Bank' +
    (c ? ", até " + esc(f.dataLonga(c.ate)) : "") + "</div></div></div>" +
    (c ? '<div class="grade g2" style="gap:10px">' +
      ui.tile("Budget consumido", esc(f.pct(c.pct_budget)), esc(f.reais(c.receita, 0) + " de " + f.reais(c.budget, 0)), "var(--s1)") +
      ui.tile("Leituras", esc(f.num(c.lidas)), esc(f.num(c.enviadas) + " mensagens · " + f.num(c.cliques) + " cliques"), "var(--s3)") +
      ui.tile("Custo Meta por leitura", esc(f.reais(c.custo_por_leitura, 2)), esc("custo Meta de " + f.reais(c.custo_meta, 0) + ", com impostos"), "var(--s7)") +
      ui.tile("Contratos fechados", esc(f.num(c.contratos_n != null ? c.contratos_n : c.dias_com_contrato)),
              esc(Object.keys(c.contratos_por_produto || {}).map(function (k) { return c.contratos_por_produto[k] + " de " + k; }).join(" · ") +
                  " · " + f.reais(c.receita_contrato, 0) + " de comissão"), "var(--s4)") + "</div>" +
      ((c.contratos || []).length ? '<ul class="lista-check" style="margin-top:10px">' + c.contratos.map(function (x) {
        return "<li>" + ui.tag(iaCap(x.produto || "sem produto"), "neutro") + "<span>" + esc(f.dataLonga(x.dia) + ": " + x.contratos + (x.contratos > 1 ? " contratos" : " contrato") +
          ", " + f.reais(x.receita, 0) + (x.template ? " · template " + x.template : "")) + "</span></li>";
      }).join("") + "</ul>" : "") +
      '<p class="cap" style="margin-top:10px">Contrato fechado ainda é raro: serve de contexto, não de decisão. O produto vem da coluna Observações da planilha.</p>'
      : '<p class="cap">A planilha ainda não chegou ao banco.</p>') + "</div>";
  var eq = v.equipe || {}, pv2 = dec.para_voce || [];
  var equipe = '<div class="cartao"><div class="topo"><div><h3>O que depende da equipe</h3><div class="cap">sem isso, o que ele aprende não vira resultado</div></div>' +
    (eq.mudancas_pedidas ? ui.tag(eq.mudancas_feitas + " de " + eq.mudancas_pedidas + " mudanças feitas", eq.mudancas_feitas >= eq.mudancas_pedidas ? "bom" : "atencao") : "") +
    '</div><ul class="lista-check">' + pv2.map(function (p) { return "<li>" + ui.tag("Decidir", "atencao") + "<span><b>" + esc(p.titulo) + "</b>: " + esc(p.texto) + "</span></li>"; }).join("") +
    "</ul></div>";
  h += '<div class="grade g3" style="margin-bottom:14px">' + amanha + camp + equipe + "</div>";

  // A resenha da semana (Claude)
  var r = v.resenha;
  if (r) {
    var bloco = function (t, xs) { return xs && xs.length ? '<h4 class="sub-h">' + esc(t) + '</h4><ul class="lista-simples">' + xs.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; };
    h += '<div class="cartao" style="margin-bottom:14px"><div class="topo"><div><h3>A resenha da semana</h3><div class="cap">o Claude lê o banco inteiro e escreve para a diretoria · ' +
      esc(f.dataLonga(r.feita_em)) + "</div></div>" + ui.tag("Claude", "neutro") + "</div>" + (r.resumo ? '<p class="vit-frase" style="font-size:15px">' + esc(r.resumo) + "</p>" : "") +
      '<div class="grade g2" style="margin-top:6px">' + "<div>" + bloco("O que aprendemos", r.aprendemos) + bloco("O que mudou", r.mudou) + "</div>" +
      "<div>" + bloco("Próximos passos", r.proximos_passos) + bloco("Riscos", r.riscos) + bloco("Pode ser acaso", r.ruido) + "</div></div></div>";
  }
  return h;
}

SA.pagina({
  acao: function (a, v, ui) {
    if (a === "aba") { SA_IA.aba = v; ui.lembrar("aba", v); return; }
    if (a === "ia-alvo") { SA_IA.alvo = v; return; }
    if (a.indexOf("filtro:") === 0) { SA_IA.hf[a.slice(7)] = v; return; }
  },
  render: function (d, ui) {
    var esc = ui.esc, f = ui.fmt, a = d.auditoria;
    var pedida = ui.abaInicial();                    // veio pela barra lateral (Visão geral ou Por dentro)
    if (pedida) SA_IA.aba = pedida;
    if (!SA_IA.aba) SA_IA.aba = ui.lembrar("aba") || "visao";
    var abas = [{ id: "visao", nome: "Visão geral" }, { id: "por-dentro", nome: "Por dentro" }];
    if (SA_IA.aba === "visao") {
      var dv = new Date((d.alvo || d.dia) + "T12:00:00"), atev = (d.decisao || {}).dados_ate;
      return {
        aba: "visao",
        faixa: {
          trilha: "Cérebro SuperAdds · Visão geral",
          titulo: "O que o Cérebro pensa",
          sub: "O que ele observa, o que já aprendeu e o que vai fazer amanhã (" + esc(dv.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })) + ")" +
               (atev ? " · com os dados até " + esc(f.dataLonga(atev)) : ""),
          pilulas: [esc(f.num(((d.vitrine || {}).numeros || {}).envios) + " mensagens estudadas"), esc(f.num(((d.vitrine || {}).numeros || {}).aprendizados) + " aprendizados"),
                    "Rodada de " + esc(f.dataLonga(d.gerado_em) + " " + String(d.gerado_em || "").slice(11, 16))]
        },
        html: ui.abas(abas, SA_IA.aba, "aba", "parceiros") + iaVisao(ui, d)
      };
    }
    var h = ui.abas(abas, SA_IA.aba, "aba", "parceiros") +
            (d.decisao ? iaTempos(ui, d) + iaOrdens(ui, d) + '<div style="margin-top:14px">' + iaRaciocinio(ui, d) + "</div>" +
             '<div style="margin-top:14px">' + iaPlacar(ui, d) + "</div>" + '<div style="margin-top:14px">' + iaPerfis(ui, d) + "</div>" +
             '<div style="margin-top:14px">' + iaTopo(ui, d) + "</div>"
                        : iaTopo(ui, d) + iaRaciocinio(ui, d)) + '<div style="margin-top:14px">' + iaSugestoes(ui, d) + "</div>" +
      '<div style="margin-top:14px">' + iaPadroes(ui, d) + "</div>" + '<div style="margin-top:14px">' + iaMercado(ui, d) + "</div>" +
      '<div style="margin-top:14px">' + iaPrever(ui, d) + "</div>" + '<div style="margin-top:14px">' + iaMemoria(ui, d) + "</div>" +
      '<div style="margin-top:14px">' + iaAuditoria(ui, d) + "</div>" + '<div style="margin-top:14px">' + iaDiario(ui, d) + "</div>" +
      '<div style="margin-top:14px">' + iaComo(ui) + "</div>";
    var dia = new Date((d.alvo || d.dia) + "T12:00:00"), ate = (d.decisao || {}).dados_ate;
    return {
      aba: "por-dentro",
      faixa: {
        trilha: "Cérebro SuperAdds · Por dentro",
        titulo: d.alvo ? "O que vamos fazer amanhã" : "O raciocínio de hoje",
        sub: esc(dia.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })) + (ate ? " · com os dados até " + esc(f.dataLonga(ate)) : "") +
             " · o que já fizemos, o que estamos fazendo e o que vamos fazer, com o dado como juiz",
        pilulas: [esc(/calculado/.test(d.motor || "") ? "Raciocínio calculado" : /^Claude/.test(d.motor || "") ? "Claude: analista + revisor" : "Groq: analista + revisor"),
                  esc((d.regime || {}).rotulo || ""),
                  a ? "Auditoria do Claude de " + esc(f.dataLonga(a.feito_em)) : "Sem auditoria do Claude ainda",
                  "Rodada de " + esc(f.dataLonga(d.gerado_em) + " " + String(d.gerado_em || "").slice(11, 16))]
      },
      html: h
    };
  }
});

})();

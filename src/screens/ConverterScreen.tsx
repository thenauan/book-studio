import React, { useEffect, useRef, useState } from 'react';
// ===== Tela: converter =====
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { CheckCircle2, FolderOpen, Headphones, Trash2, Play, Pause, RotateCcw, X } from 'lucide-react';
import { LuUpload } from 'react-icons/lu';
import { transicaoConteudo } from '../navigation/transitions';
import { getGenericBookCover, getGenericCoverColor } from '../lib/covers';
import { EbookCardItem } from '../components/cards/EbookCardItem';
import { ConvertingEbookCardItem } from '../components/cards/ConvertingEbookCardItem';
import { actionOf, ACCEPT_ATTR } from '../studio/studio';
import { useApp } from '../app/AppContext';
import { StudioGlow } from '../components/StudioGlow';

// Luz do Estúdio: um bloco grande, centralizado em volta da área de carregar arquivos (e não colado no título), com
// as bordas e os cantos se deformando. Sem itens, quase quadrado em volta do ícone e dos textos; com itens, menor, em
// volta da linha de adicionar. A posição e o tamanho mudam com uma transição suave.
const GLOW_FOLGA_CHEIA = 460; // quanto o bloco passa do conteúdo da área de arrastar (somado ao maior lado)
const GLOW_FOLGA_FAIXA = { x: 420, y: 190 };
export function ConverterScreen() {
  const { accentColor, resolvedTheme, t, showToast, playingSnippet, toggleSnippet, phase, setPhase, files, setFiles, fileInputRef, coverColorsMap, outputFolder, fileTypeOption, selectedVoice, setSelectedVoice, setShowCancelModal, cancelModalAnchor, setCancelModalAnchor, setEditingCoverFileId, coverFileInputRef, handleOpenMetadataModal, activeSettingSelector, setActiveSettingSelector, handleFileUpload, handleRetryFile, handleContinueWithoutTranslation, handleContinueWithoutText, handleRetryAllFailed, availableVoices, pauseStudio } = useApp();
  // Sem e-books: a área de arrastar ocupa todo o conteúdo, alinhando a base com a do menu lateral (16 px da borda)
  // Com a lista recém-esvaziada, a área de arrastar e a luz cheia só voltam depois que o último card sai (useAppState)
  const showDropzone = phase === 0;
  const [dropHover, setDropHover] = useState(false);
  // Enquanto a luz "cospe" cards na lista, o texto de adicionar some rapidinho (cardMotion.ts)
  const [cuspindo, setCuspindo] = useState(false);
  useEffect(() => {
    const fn = (e: Event) => setCuspindo(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener('cuspindo', fn);
    return () => window.removeEventListener('cuspindo', fn);
  }, []);
  useEffect(() => setDropHover(false), [showDropzone]); // a área trocou de lugar: o mouse não está mais sobre ela
  const dropBgRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const bandRowRef = useRef<HTMLButtonElement>(null);
  // Caixa da luz, medida em volta do conteúdo marcado com [data-glow-centro]
  const [glowBox, setGlowBox] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  useEffect(() => {
    const measure = () => {
      const root = rootRef.current, alvo = root?.querySelector('[data-glow-centro]');
      if (!root || !alvo) return;
      const r = root.getBoundingClientRect(), c = alvo.getBoundingClientRect();
      const maxW = r.width + 56; // pode passar 28 px de cada lado do conteúdo (o mesmo recuo de antes)
      const cx = c.left + c.width / 2 - r.left, cy = c.top + c.height / 2 - r.top;
      let width: number, height: number;
      if (showDropzone) {
        // Na proporção da tela: no computador, mais largo que alto
        height = Math.min(window.innerHeight - 40, Math.max(c.height + 320, 520));
        width = Math.min(maxW, Math.max(c.width + GLOW_FOLGA_CHEIA, height * (window.innerWidth / window.innerHeight)));
      }
      else { width = Math.min(maxW, c.width + GLOW_FOLGA_FAIXA.x); height = c.height + GLOW_FOLGA_FAIXA.y; }
      const left = Math.max(-28, Math.min(r.width + 28 - width, cx - width / 2));
      const box = { top: Math.round(cy - height / 2), left: Math.round(left), width: Math.round(width), height: Math.round(height) };
      setGlowBox(b => (b && b.top === box.top && b.left === box.left && b.width === box.width && b.height === box.height) ? b : box);
    };
    measure();
    const t1 = setTimeout(measure, 120), t2 = setTimeout(measure, 450); // depois das entradas com mola
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', measure); };
  }, [showDropzone, files.length > 0]);
  return (
    <motion.div
      key="screen-converter"
      variants={transicaoConteudo}
      initial="escondido"
      animate="visivel"
      exit="saindo"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          const evt = { target: { files: e.dataTransfer.files } } as any;
          handleFileUpload(evt);
        }
      }}
      ref={rootRef}
      className={`w-full flex flex-col relative isolate ${showDropzone ? 'min-h-[calc(100dvh-var(--app-header-top)-76px)] -mb-8' : ''}`}
    >
      {/* Fundo das cores do ícone em movimento, em volta da área de carregar arquivos */}
      <div aria-hidden="true" ref={dropBgRef} className="absolute -z-10 pointer-events-none transition-[top,left,width] duration-[350ms] ease-[cubic-bezier(0.25,0.8,0.25,1)]"
        style={glowBox ? { top: glowBox.top, left: glowBox.left, width: glowBox.width } : { top: 0, left: 0, width: 0 }}>
        <StudioGlow altura={glowBox?.height || 0} alturaCheia={glowBox?.height || 0} tema={`${resolvedTheme}-${accentColor}`}
          className={`block w-full transition-opacity duration-300 ${dropHover ? 'opacity-100' : 'opacity-85'}`} />
      </div>
      {/* Título Principal */}
      <div className="mb-12 max-md:mb-6">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[var(--text-main)]">
          {t.converter}
        </h1>
      </div>

      {/* FASE 0: DROPZONE INICIAL VAZIA */}
      {showDropzone && (
        <motion.div
          key="dropzone-empty"
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -12 }}
          transition={{ type: "spring", stiffness: 500, damping: 35, mass: 0.55 }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files) {
              const evt = { target: { files: e.dataTransfer.files } } as any;
              handleFileUpload(evt);
            }
          }}
          className="relative flex-1 min-h-[280px] p-12 md:p-16 flex flex-col items-center justify-center text-center cursor-pointer group"
          onClick={() => fileInputRef.current?.click()}
          onMouseEnter={() => setDropHover(true)}
          onMouseLeave={() => setDropHover(false)}
        >
          {/* A área não cresce: o ícone e o texto é que dão zoom ao passar o mouse (como nos cards da Ajuda) */}
          <div data-glow-centro className="flex flex-col items-center transition-transform duration-500 ease-out group-hover:scale-[1.06]">
            <div className="text-winblue flex items-center justify-center mb-5 transition-transform duration-500 ease-out group-hover:scale-[1.15]">
              <LuUpload size={48} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[var(--text-main)] mb-2.5">
              {t.dragDropText}
            </h3>
            <p className="text-sm text-[var(--text-main)]/75 max-w-md leading-relaxed mb-4">
              {t.dropzoneHint}
            </p>
            <span className="text-xs font-semibold tracking-wide text-winblue">
              {t.dropzoneFormats}
            </span>
          </div>
        </motion.div>
      )}

      {/* Com livros: a área de arrastar encolhe para uma linha, dentro do brilho do topo */}
      {!showDropzone && (
        <motion.button
          key="dropzone-band"
          ref={bandRowRef}
          data-glow-origin
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 38, delay: 0.04 }}
          onClick={() => fileInputRef.current?.click()}
          onMouseEnter={() => setDropHover(true)}
          onMouseLeave={() => setDropHover(false)}
          className="relative z-10 self-center max-w-full min-h-9 px-6 py-1 mt-6 mb-20 max-md:mb-10 rounded-full cursor-pointer group"
        >
          <span data-glow-centro className={`flex items-center justify-center gap-3 group-hover:scale-[1.06] ${cuspindo ? 'opacity-0 blur-[4px] scale-[0.94] transition-[opacity,filter,transform] duration-[120ms] ease-in' : 'transition-[opacity,filter,transform] duration-[160ms,160ms,500ms] ease-out'}`}>
            <span className="text-winblue shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.15]">
              <LuUpload size={22} />
            </span>
            <span className="text-base font-bold text-[var(--text-main)]">{t.dragDropText}</span>
          </span>
        </motion.button>
      )}

      <LayoutGroup id="converter-cards">
      {/* FASE 1: LISTA DE LIVROS CARREGADOS & METADADOS */}
      {phase === 1 && (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 w-full">
            <AnimatePresence mode="popLayout">
              {files.map((file, index) => {
                const coverUrl = file.customCover || file.cover || getGenericBookCover(file.title || 'Desconhecido', file.author || 'Desconhecido', file.coverColor);
                const accentColor = file.coverColor || coverColorsMap[file.id] || getGenericCoverColor(undefined, file.filename || file.title || 'Desconhecido');

                return (
                  <EbookCardItem
                    key={file.id}
                    file={file}
                    accentColor={accentColor}
                    resolvedTheme={resolvedTheme}
                    fileTypeOption={fileTypeOption}
                    availableVoices={availableVoices}
                    selectedVoice={selectedVoice}
                    setSelectedVoice={setSelectedVoice}
                    onUpdateFile={(updated) => {
                      setFiles(prev => prev.map(f => f.id === file.id ? { ...f, ...updated } : f));
                    }}
                    onRemoveFile={() => {
                      setFiles(prev => {
                        const next = prev.filter(f => f.id !== file.id);
                        return next;
                      });
                    }}
                    onOpenMetadataModal={() => handleOpenMetadataModal(file)}
                    onEditCover={() => {
                      setEditingCoverFileId(file.id);
                      coverFileInputRef.current?.click();
                    }}
                    activeSettingSelector={activeSettingSelector}
                    setActiveSettingSelector={setActiveSettingSelector}
                    showToast={showToast}
                    enterDelay={Math.min(index, 6) * 0.035}
                  />
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* FASE 2: PROCESSAMENTO E BARRAS DE PROGRESSO (MANTENDO O DESTAQUE INDIVIDUAL REDUZIDO) */}
      {phase === 2 && (() => {
        const convertingFiles = files.filter(f => f.status !== 'idle');
        const pendingFiles = files.filter(f => f.status === 'idle');

        return (
          <div className="space-y-10 w-full">
            {/* Seção 1: A converter (aparece acima de Convertendo) */}
            {pendingFiles.length > 0 && (
              <section className="w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[var(--text-main)]">
                    A converter
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 w-full">
                  <AnimatePresence mode="popLayout">
                    {pendingFiles.map((file, index) => {
                      const coverUrl = file.customCover || file.cover || getGenericBookCover(file.title || 'Desconhecido', file.author || 'Desconhecido', file.coverColor);
                      const accentColor = file.coverColor || coverColorsMap[file.id] || getGenericCoverColor(undefined, file.filename || file.title || 'Desconhecido');

                      return (
                        <EbookCardItem
                          key={file.id}
                          file={file}
                          accentColor={accentColor}
                          resolvedTheme={resolvedTheme}
                          fileTypeOption={fileTypeOption}
                          availableVoices={availableVoices}
                          selectedVoice={selectedVoice}
                          setSelectedVoice={setSelectedVoice}
                          onUpdateFile={(updated) => {
                            setFiles(prev => prev.map(f => f.id === file.id ? { ...f, ...updated } : f));
                          }}
                          onRemoveFile={() => {
                            setFiles(prev => {
                              const next = prev.filter(f => f.id !== file.id);
                              return next;
                            });
                          }}
                          onOpenMetadataModal={() => handleOpenMetadataModal(file)}
                          onEditCover={() => {
                            setEditingCoverFileId(file.id);
                            coverFileInputRef.current?.click();
                          }}
                          activeSettingSelector={activeSettingSelector}
                          setActiveSettingSelector={setActiveSettingSelector}
                          showToast={showToast}
                          enterDelay={Math.min(index, 6) * 0.035}
                        />
                      );
                    })}
                  </AnimatePresence>
                </div>
              </section>
            )}

            {/* Seção 2: Convertendo */}
            {convertingFiles.length > 0 && (
              <section className="w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[var(--text-main)]">
                    Convertendo
                  </h3>

                  <div className="flex items-center gap-2">
                  {/* Algum livro falhou: tentar todos de novo (mesmo visual do "Tentar novamente" do card) */}
                  <AnimatePresence initial={false}>
                    {convertingFiles.some(f => f.status === 'error') && (
                      <motion.button
                        key="retry-all"
                        type="button"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        onClick={(e) => { e.stopPropagation(); handleRetryAllFailed(); }}
                        className="h-8 px-3.5 rounded-full bg-card/75 backdrop-blur-3xl text-[var(--text-main)] hover:text-white hover:bg-[var(--hover-fill)] flex items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer shadow-sm [&_svg]:text-inherit"
                        title="Tentar de novo todos os que falharam"
                      >
                        <RotateCcw size={13} />
                        <span>Tentar todos novamente</span>
                      </motion.button>
                    )}
                  </AnimatePresence>
                  <motion.button data-popup-trigger
                    animate={cancelModalAnchor ? { scale: 1.22, opacity: 0, pointerEvents: 'none' } : { scale: 1, opacity: 1, pointerEvents: 'auto' }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCancelModalAnchor(e.currentTarget);
                      setShowCancelModal(true);
                    }}
                    className="h-8 pl-3.5 pr-3 rounded-full bg-card/75 backdrop-blur-3xl shadow-sm hover:bg-red-500/20 text-red-500 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 [&_svg]:text-inherit"
                    title="Cancelar todas as conversões"
                  >
                    <span>Cancelar todos</span>
                    <X size={13} />
                  </motion.button>
                  </div>
                </div>

                <div className="space-y-4 w-full">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {convertingFiles.map((file) => {
                      const coverUrl = file.customCover || file.cover || getGenericBookCover(file.title || 'Desconhecido', file.author || 'Desconhecido', file.coverColor);
                      const accentColor = file.coverColor || coverColorsMap[file.id] || getGenericCoverColor(undefined, file.filename || file.title || 'Desconhecido');

                      return (
                        <ConvertingEbookCardItem
                          key={file.id}
                          file={file}
                          accentColor={accentColor}
                          resolvedTheme={resolvedTheme}
                          onRetry={handleRetryFile}
                          onSkipTranslation={handleContinueWithoutTranslation}
                          onSkipText={handleContinueWithoutText}
                          onCancel={(triggerEl) => {
                            if (file.status === 'error') {
                              setFiles(prev => prev.filter(f => f.id !== file.id));
                              showToast(`"${file.title}" removido.`);
                            } else if (actionOf(file) !== 'audiobook') {
                              // Ações do BookStudio: pausa só este card (o que já foi feito fica guardado)
                              pauseStudio(file.id);
                            } else {
                              setCancelModalAnchor(triggerEl);
                              setShowCancelModal(true);
                            }
                          }}
                        />
                      );
                    })}
                  </AnimatePresence>
                </div>
              </section>
            )}
          </div>
        );
      })()}

      </LayoutGroup>

      {/* FASE 3: CONCLUSÃO E RESULTADOS */}
      {phase === 3 && (
        <div className="p-8 rounded-3xl bg-card/75 backdrop-blur-3xl shadow-2xl w-full space-y-6 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center shadow-lg">
            <CheckCircle2 size={36} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[var(--text-main)]">{t.completedSuccess}</h3>
            <p className="text-xs text-[var(--text-muted)] mt-1">Os arquivos gerados já foram salvos na sua pasta de destino configurada.</p>
          </div>

          <div className="space-y-3 text-left">
            {files.map((file) => (
              <div key={file.id} className="p-4 rounded-2xl bg-black/5 dark:bg-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-winblue/15 text-winblue flex items-center justify-center shrink-0">
                    <Headphones size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[var(--text-main)] truncate">{file.title}</h4>
                    <p className="text-xs text-[var(--text-muted)] truncate">{file.durationEst} • {file.audioSizeEst}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {file.generatedPaths && file.generatedPaths.length > 0 && (
                    <button data-hover-grow
                      onClick={() => toggleSnippet(file.generatedPaths![0])}
                      className="h-8 px-3.5 rounded-full bg-card/75 backdrop-blur-3xl shadow-sm text-xs font-semibold text-[var(--text-main)] hover:bg-[var(--hover-fill)] flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {playingSnippet?.path === file.generatedPaths[0] ? (
                        <>
                          <Pause size={13} className="text-winblue" />
                          <span>{t.stopSnippet}</span>
                        </>
                      ) : (
                        <>
                          <Play size={13} className="text-winblue" />
                          <span>{t.playSnippet}</span>
                        </>
                      )}
                    </button>
                  )}
                  <button data-hover-grow
                    onClick={() => {
                      const target = file.generatedPaths && file.generatedPaths.length > 0 ? file.generatedPaths[0] : outputFolder;
                      fetch('/api/open-folder', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: target, isFile: true }) });
                    }}
                    className="h-8 px-3.5 rounded-full bg-card/75 text-winblue text-xs font-semibold hover:bg-winblue/15 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FolderOpen size={13} />
                    <span>{t.openFolder}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => {
                setFiles([]);
                setPhase(0);
              }}
              className="h-11 px-7 rounded-full bg-winblue/20 shadow-xl backdrop-blur-3xl hover:bg-winblue/30 text-winblue text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
            >
              <RotateCcw size={15} />
              <span>{t.newConversion}</span>
            </button>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={ACCEPT_ATTR}
        className="hidden"
        onChange={handleFileUpload}
      />
    </motion.div>
  );
}

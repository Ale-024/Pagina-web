import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Image as ImageIcon,
  RotateCcw,
  X,
} from 'lucide-react';
import { Product, VenueConfig } from '../data/barData';

interface PreLaunchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onUpdateProduct: (id: number, patch: Partial<Product>) => void;
  venue: VenueConfig;
  onUpdateVenue: (patch: Partial<VenueConfig>) => void;
  galleryPhotos: { ambiente: string; bebidas: string };
  onUploadGalleryPhoto: (slot: 'ambiente' | 'bebidas', dataUrl: string) => void;
  onResetAll: () => void;
}

type DrawerTab = 'checklist' | 'precios' | 'local';

export const PreLaunchDrawer: React.FC<PreLaunchDrawerProps> = ({
  isOpen,
  onClose,
  products,
  onUpdateProduct,
  venue,
  onUpdateVenue,
  galleryPhotos,
  onUploadGalleryPhoto,
  onResetAll,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('checklist');

  if (!isOpen) return null;

  const confirmedPricesCount = products.filter(
    (p) => p.precio.trim().length > 0,
  ).length;
  const sundaySchedule = venue.horarios.find((h) => h.id === 'dom');
  const isSundayConfirmed =
    sundaySchedule && !sundaySchedule.horario.toLowerCase().includes('confirmar');

  const handleImageFile = (
    file: File | undefined,
    callback: (dataUrl: string) => void,
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      venue,
      products,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'catrachos-bar-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prelaunch-title"
    >
      <div className="w-full max-w-2xl bg-[#161616] border-l border-white/10 h-full flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <h2
              id="prelaunch-title"
              className="font-display font-bold text-xl text-white"
            >
              Revisión Pre-Lanzamiento
            </h2>
            <p className="text-xs text-[#9CA3AF] mt-1">
              Confirma precios, horarios y multimedia real antes de publicar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de revisión"
            className="p-2 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#242424] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 border-b border-white/10 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('checklist')}
            className={`px-3.5 py-2 text-xs font-medium rounded-t-lg border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'checklist'
                ? 'border-[#D4A359] text-[#D4A359] bg-[#1F1F1F]'
                : 'border-transparent text-[#9CA3AF] hover:text-white'
            }`}
          >
            Checklist ({confirmedPricesCount}/{products.length} precios)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('precios')}
            className={`px-3.5 py-2 text-xs font-medium rounded-t-lg border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'precios'
                ? 'border-[#D4A359] text-[#D4A359] bg-[#1F1F1F]'
                : 'border-transparent text-[#9CA3AF] hover:text-white'
            }`}
          >
            Precios y Fotos
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('local')}
            className={`px-3.5 py-2 text-xs font-medium rounded-t-lg border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'local'
                ? 'border-[#D4A359] text-[#D4A359] bg-[#1F1F1F]'
                : 'border-transparent text-[#9CA3AF] hover:text-white'
            }`}
          >
            Galería y Horarios
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#1F1F1F] border border-white/10">
                <div className="flex items-center justify-between text-sm font-medium text-white mb-2">
                  <span>Estado para lanzamiento</span>
                  <span className="font-mono tabular-nums text-[#D4A359]">
                    {confirmedPricesCount}/{products.length} precios confirmados
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#121212] overflow-hidden">
                  <div
                    className="h-full bg-[#D4A359] transition-all duration-300"
                    style={{
                      width: `${Math.round((confirmedPricesCount / products.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {/* Pending items */}
                <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                  {confirmedPricesCount === products.length ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      1. Confirmar precios de las {products.length} bebidas
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">
                      {confirmedPricesCount === products.length
                        ? 'Todos los precios en Lempiras están confirmados en el menú.'
                        : `Faltan ${products.length - confirmedPricesCount} productos por confirmar precio. Mientras estén pendientes, el menú muestra "Consultar en barra" en lugar de un texto de borrador.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('precios')}
                      className="mt-2.5 text-xs font-semibold text-[#D4A359] hover:underline"
                    >
                      Ir a editar precios →
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                  {isSundayConfirmed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      2. Confirmar horario de domingos y WhatsApp
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">
                      El HTML original omitía los domingos. Se agregó la fila de domingo
                      para evitar dudas; confírmala y añade un número de WhatsApp si aceptan
                      consultas o reservaciones.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('local')}
                      className="mt-2.5 text-xs font-semibold text-[#D4A359] hover:underline"
                    >
                      Editar horarios y contacto →
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      3. Imágenes y video recorrido del local agregados
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">
                      Se eliminaron los avisos de &ldquo;Foto pendiente&rdquo; y &ldquo;Espacio para
                      video&rdquo;. Ahora hay fotografías de ambiente y bebidas, más un recorrido
                      animado del local. Puedes subir tu propio archivo MP4 o fotos reales
                      cuando quieras.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      4. Revisión técnica de código, ortografía y mapa
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">
                      Se compiló Tailwind CSS para producción, se corrigió el nombre comercial
                      &ldquo;SalvaVida&rdquo;, se mejoró el contraste del pie de página y se limpió la
                      visualización del mapa de Google Maps (14.49378, -87.98531 · F2V7+GV8).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'precios' && (
            <div className="space-y-4">
              <p className="text-xs text-[#9CA3AF]">
                Ingresa el precio en Lempiras (ej. <span className="text-white">L. 55.00</span>).
                Los cambios se reflejan al instante en la carta y en la cinta superior.
              </p>

              <div className="space-y-3">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <img
                      src={prod.imagen}
                      alt={prod.nombre}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-lg object-cover border border-white/10 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#D4A359]">
                          {prod.categoria}
                        </span>
                        <span className="text-white/30" aria-hidden="true">
                          ·
                        </span>
                        <h4 className="text-sm font-semibold text-white truncate">
                          {prod.nombre}
                        </h4>
                      </div>
                      <label className="mt-2 inline-flex items-center gap-2 text-xs text-[#9CA3AF] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={prod.destacado}
                          onChange={(e) =>
                            onUpdateProduct(prod.id, {
                              destacado: e.target.checked,
                            })
                          }
                          className="accent-[#D4A359]"
                        />
                        <span>Mostrar en cinta destacada</span>
                      </label>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="text"
                        value={prod.precio}
                        placeholder="L. 0.00"
                        onChange={(e) =>
                          onUpdateProduct(prod.id, { precio: e.target.value })
                        }
                        aria-label={`Precio de ${prod.nombre}`}
                        className="w-28 px-3 py-2 rounded-lg bg-[#121212] border border-white/15 text-sm font-mono tabular-nums text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#D4A359]"
                      />
                      <label className="p-2 rounded-lg bg-[#242424] hover:bg-[#2E2E2E] text-[#D4A359] cursor-pointer transition-colors" title="Subir foto propia">
                        <ImageIcon className="w-4 h-4" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageFile(e.target.files?.[0], (dataUrl) =>
                              onUpdateProduct(prod.id, { imagen: dataUrl }),
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'local' && (
            <div className="space-y-6">

              {/* Gallery photos */}
              <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 space-y-3">
                <h3 className="text-sm font-semibold text-white">
                  Fotografías de Galería
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-[#121212] border border-white/10 space-y-2">
                    <img
                      src={galleryPhotos.ambiente}
                      alt="Ambiente del local"
                      className="w-full h-24 object-cover rounded-md"
                    />
                    <label className="block text-center px-3 py-1.5 rounded-md bg-[#242424] hover:bg-[#2E2E2E] text-xs text-white cursor-pointer">
                      Cambiar foto ambiente
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFile(e.target.files?.[0], (url) =>
                            onUploadGalleryPhoto('ambiente', url),
                          )
                        }
                      />
                    </label>
                  </div>
                  <div className="p-3 rounded-lg bg-[#121212] border border-white/10 space-y-2">
                    <img
                      src={galleryPhotos.bebidas}
                      alt="Bebidas en barra"
                      className="w-full h-24 object-cover rounded-md"
                    />
                    <label className="block text-center px-3 py-1.5 rounded-md bg-[#242424] hover:bg-[#2E2E2E] text-xs text-white cursor-pointer">
                      Cambiar foto bebidas
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFile(e.target.files?.[0], (url) =>
                            onUploadGalleryPhoto('bebidas', url),
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Schedule */}
              <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 space-y-3">
                <h3 className="text-sm font-semibold text-white">
                  Horarios de Atención
                </h3>
                <div className="space-y-2.5">
                  {venue.horarios.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                    >
                      <input
                        type="text"
                        value={item.dias}
                        onChange={(e) => {
                          const next = venue.horarios.map((h) =>
                            h.id === item.id ? { ...h, dias: e.target.value } : h,
                          );
                          onUpdateVenue({ horarios: next });
                        }}
                        className="px-3 py-2 rounded-lg bg-[#121212] border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4A359]"
                      />
                      <input
                        type="text"
                        value={item.horario}
                        onChange={(e) => {
                          const next = venue.horarios.map((h) =>
                            h.id === item.id
                              ? { ...h, horario: e.target.value }
                              : h,
                          );
                          onUpdateVenue({ horarios: next });
                        }}
                        className="px-3 py-2 rounded-lg bg-[#121212] border border-white/10 text-xs font-mono tabular-nums text-white focus:outline-none focus:border-[#D4A359]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional WhatsApp */}
              <div className="p-4 rounded-xl bg-[#1A1A1A] border border-white/10 space-y-2">
                <label
                  htmlFor="whatsapp-input"
                  className="block text-sm font-semibold text-white"
                >
                  WhatsApp para reservaciones (opcional)
                </label>
                <p className="text-xs text-[#9CA3AF]">
                  Si agregas un número de Honduras (ej. 50499887766), aparecerá un
                  botón de contacto directo en Ubicación.
                </p>
                <input
                  id="whatsapp-input"
                  type="tel"
                  value={venue.whatsapp}
                  placeholder="50499990000"
                  onChange={(e) => onUpdateVenue({ whatsapp: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#121212] border border-white/15 text-sm font-mono tabular-nums text-white placeholder:text-[#6B7280] focus:outline-none focus:border-[#D4A359]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#121212] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF] hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar valores</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#242424] hover:bg-[#2E2E2E] text-xs font-medium text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Exportar JSON</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#D4A359] hover:bg-[#E0B470] text-xs font-semibold text-[#121212] transition-colors"
            >
              Listo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

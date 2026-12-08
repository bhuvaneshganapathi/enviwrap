import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Plot } from '@enviwrap/shared-types';

interface PlotMapProps {
  plots: Plot[];
  selectedPlotId?: string | null;
  onSelectPlot?: (plot: Plot) => void;
}

export const PlotMap: React.FC<PlotMapProps> = ({ plots, selectedPlotId, onSelectPlot }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Initialize map centered around Annur, Coimbatore agricultural basin
      const map = L.map(mapContainerRef.current, {
        center: [11.2336, 77.1332],
        zoom: 14,
        zoomControl: false
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // High-res satellite hybrid tile layer
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics',
          maxZoom: 18
        }
      ).addTo(map);

      // Boundaries and labels overlay
      L.tileLayer(
        'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18 }
      ).addTo(map);

      mapInstanceRef.current = map;
      layerGroupRef.current = L.layerGroup().addTo(map);
    }

    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!layerGroup || !map) return;

    layerGroup.clearLayers();

    const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];
    const allLatLngs: L.LatLngExpression[] = [];

    plots.forEach((plot, index) => {
      const color = colors[index % colors.length];
      const isSelected = plot.id === selectedPlotId;

      // coordinates format in GeoJSON: [ [ [lng, lat], ... ] ] -> Leaflet needs [lat, lng]
      const latLngs = plot.boundary.coordinates[0].map(([lng, lat]) => [lat, lng] as [number, number]);
      latLngs.forEach(ll => allLatLngs.push(ll));

      const polygon = L.polygon(latLngs, {
        color: isSelected ? '#ffffff' : color,
        weight: isSelected ? 3 : 2,
        fillColor: color,
        fillOpacity: isSelected ? 0.65 : 0.45
      });

      const cad = plot.cadastral;
      const cadDetails = cad
        ? `<div style="margin-top: 6px; padding: 6px 8px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 11px;">
             <div><b>Patta No:</b> ${cad.pattaNumber} &bull; <b>Survey No:</b> ${cad.surveyNumber}</div>
             <div><b>Village:</b> ${cad.revenueVillage} &bull; <b>Taluk:</b> ${cad.taluk}</div>
             <div><b>Constituency:</b> ${cad.assemblyConstituency}</div>
             <div><b>Panchayat:</b> ${cad.panchayatOrMunicipality}</div>
           </div>`
        : `<div style="font-size: 11px; color: #64748b; margin-top: 4px;">Taluk: Annur Taluk, Coimbatore</div>`;

      polygon.bindPopup(`
        <div style="font-family: sans-serif; font-size: 13px; line-height: 1.4; max-width: 260px;">
          <div style="font-weight: 700; color: #0f172a; margin-bottom: 4px;">${plot.plotCode} — ${plot.currentCrop || 'Plot'}</div>
          <div><b>Farmer:</b> ${plot.farmerName}</div>
          <div><b>Area:</b> ${plot.areaHa.toFixed(2)} Ha (${(plot.areaHa * 2.471).toFixed(1)} Acres)</div>
          ${cadDetails}
          <div style="margin-top: 6px; padding: 4px 8px; background: #ecfdf5; border-radius: 4px; color: #047857; font-weight: 600;">
            NDVI Vegetation Score: 0.68 (Healthy)
          </div>
        </div>
      `);

      polygon.on('click', () => {
        if (onSelectPlot) onSelectPlot(plot);
      });

      layerGroup.addLayer(polygon);
    });

    if (allLatLngs.length > 0) {
      map.fitBounds(L.latLngBounds(allLatLngs), { padding: [40, 40] });
    }
  }, [plots, selectedPlotId, onSelectPlot]);

  return (
    <div className="relative w-full h-[480px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-900">
      <div ref={mapContainerRef} className="w-full h-full z-0" />
      
      {/* Top Map Floating Badge (As in img2 and img5) */}
      <div className="absolute top-4 left-4 z-10 bg-slate-900/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-700/60 shadow-lg text-white text-xs flex items-center gap-3">
        <span className="flex h-2.5 w-2.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <div>
          <span className="font-semibold text-slate-200">Sentinel-2 Ingestion:</span> Active (Annur Basin, Coimbatore)
        </div>
        <div className="border-l border-slate-700 pl-3 text-slate-400">
          Resolution: <span className="text-emerald-400 font-mono font-medium">10m Bands (B4/B8) &bull; Cadastral Sync</span>
        </div>
      </div>

      {/* Floating Indices Legend */}
      <div className="absolute bottom-4 left-4 z-10 bg-slate-900/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-slate-700/60 shadow-lg text-white text-xs flex items-center gap-4">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Layers</div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
          <span className="font-medium text-slate-200">NDVI (0.61)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
          <span className="font-medium text-slate-300">NDMI (Moisture)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-500"></span>
          <span className="font-medium text-slate-300">Residue Mask</span>
        </div>
      </div>
    </div>
  );
};

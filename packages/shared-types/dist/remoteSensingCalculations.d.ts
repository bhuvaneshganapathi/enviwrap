import { MultispectralBands, AllRemoteSensingIndices, LandTestReport, GroundVsSatelliteComparison, AiAgronomicAdvisory } from './index.js';
export declare function calculateNdvi(nir: number, red: number): number;
export declare function calculateEvi(nir: number, red: number, blue: number): number;
export declare function calculateSavi(nir: number, red: number, L?: number): number;
export declare function calculateMsavi(nir: number, red: number): number;
export declare function calculateGndvi(nir: number, green: number): number;
export declare function calculateNdre(nir: number, redEdge: number): number;
export declare function calculateCiGreen(nir: number, green: number): number;
export declare function calculateCiRedEdge(nir: number, redEdge: number): number;
export declare function calculateMtci(re2: number, re1: number, red: number): number;
export declare function calculateMcari(re: number, red: number, green: number): number;
export declare function calculateNdmi(nir: number, swir1: number): number;
export declare function calculateMsi(swir1: number, nir: number): number;
export declare function calculateCwsi(tc: number, twet: number, tdry: number): number;
export declare function calculateVhi(vci: number, tci: number, alpha?: number): number;
/**
 * Calculates all 14 remote sensing indices from multispectral band reflectance data.
 */
export declare function calculateAllRemoteSensingIndices(bands: MultispectralBands): AllRemoteSensingIndices;
/**
 * Compares manual ground-truth laboratory & field data with satellite multi-spectral indices.
 */
export declare function compareGroundVsSatellite(landReport: LandTestReport, indices: AllRemoteSensingIndices): GroundVsSatelliteComparison;
/**
 * AI Agronomic Advisory Engine: Synthesizes ground lab reports and satellite 14-index data.
 */
export declare function generateAiAgronomicAdvisory(landReport: LandTestReport, indices: AllRemoteSensingIndices, comparison: GroundVsSatelliteComparison): AiAgronomicAdvisory;
//# sourceMappingURL=remoteSensingCalculations.d.ts.map
export interface TnVillage {
    id: string;
    talukId: string;
    nameEn: string;
    nameTa: string;
    center: [number, number];
}
export interface TnTaluk {
    id: string;
    districtId: string;
    nameEn: string;
    nameTa: string;
    center: [number, number];
    villages: TnVillage[];
}
export interface TnDistrict {
    id: string;
    nameEn: string;
    nameTa: string;
    center: [number, number];
    taluks: TnTaluk[];
}
export interface PattaChittaRecord {
    id: string;
    district: string;
    districtTa: string;
    taluk: string;
    talukTa: string;
    village: string;
    villageTa: string;
    pattaNumber: string;
    surveyNumber: string;
    subDivisionNumber: string;
    fullSurveyRef: string;
    pattadharName: string;
    fatherOrHusbandName: string;
    landType: 'PUNJAI' | 'NANJAI' | 'NATHAM' | 'MANAVARI';
    landTypeLabelTa: string;
    landTypeLabelEn: string;
    areaHa: number;
    areaAres: number;
    areaHectareAres: string;
    areaAcres: number;
    areaCents: number;
    kistTaxRs: string;
    center: [number, number];
    boundary: {
        type: 'Polygon';
        coordinates: number[][][];
    };
    fmbLines: {
        from: [number, number];
        to: [number, number];
        distanceM: number;
        type: 'BOUNDARY' | 'G_LINE' | 'F_LINE';
    }[];
    qrVerificationUrl: string;
    issuedDate: string;
    remarks: string;
}
export declare const TN_DISTRICTS: TnDistrict[];
export declare const CURATED_PATTA_CHITTA_DB: PattaChittaRecord[];
export declare function resolvePattaChittaLandRecord(params: {
    districtName: string;
    talukName: string;
    villageName: string;
    pattaNumber?: string;
    surveyNumber?: string;
    subDivisionNumber?: string;
}): PattaChittaRecord;
//# sourceMappingURL=tnPattaChittaData.d.ts.map
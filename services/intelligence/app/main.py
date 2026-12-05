from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
from app.calculations.ipcc import (
    calculate_soil_n2o,
    calculate_avoided_burning,
    calculate_tillage_fuel_savings,
    calculate_scope3_reduction_run
)

app = FastAPI(
    title="ENVIWRAP Intelligence & Calculation Microservice",
    version="1.0.0",
    description="Dedicated mathematical and remote sensing calculation service implementing IPCC 2019 Refinement and GHG Protocol methods."
)

class Scope3CalcRequest(BaseModel):
    baseline_n_kg: float = Field(..., description="Baseline synthetic N applied in kg")
    project_n_kg: float = Field(..., description="Project synthetic N applied in kg")
    residue_diverted_tonnes: Optional[float] = Field(0.0, description="Biomass diverted from burning in tonnes")
    diesel_saved_litres: Optional[float] = Field(0.0, description="Litres of tractor diesel saved via reduced tillage")

class SoilN2oRequest(BaseModel):
    synthetic_n_kg: float
    organic_n_kg: Optional[float] = 0.0

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "enviwrap-intelligence",
        "version": "1.0.0"
    }

@app.post("/calculate/scope3")
def run_scope3_calc(payload: Scope3CalcRequest):
    try:
        res = calculate_scope3_reduction_run(
            baseline_n_kg=payload.baseline_n_kg,
            project_n_kg=payload.project_n_kg,
            residue_diverted_tonnes=payload.residue_diverted_tonnes or 0.0,
            diesel_saved_litres=payload.diesel_saved_litres or 0.0
        )
        return res
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/calculate/soil-n2o")
def run_soil_n2o_calc(payload: SoilN2oRequest):
    return calculate_soil_n2o(payload.synthetic_n_kg, payload.organic_n_kg or 0.0)

@app.get("/satellite/mock-indices")
def get_mock_indices(plot_code: str):
    # Generates calibrated Sentinel-2 10m NDVI curve for Coimbatore agro-climatic region
    return {
        "plot_code": plot_code,
        "observations": [
            {"date": "2026-07-02", "ndvi": 0.38, "ndmi": 0.15, "cloud_pct": 4.2},
            {"date": "2026-07-22", "ndvi": 0.54, "ndmi": 0.28, "cloud_pct": 2.1},
            {"date": "2026-08-11", "ndvi": 0.72, "ndmi": 0.41, "cloud_pct": 5.8},
            {"date": "2026-08-31", "ndvi": 0.61, "ndmi": 0.32, "cloud_pct": 1.0}
        ]
    }

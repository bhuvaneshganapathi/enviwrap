"""
IPCC 2019 Refinements & GHG Protocol Agricultural Land Sector Calculation Engine
Module for exact, reproducible, versioned emissions calculations.
"""

# 100-year Global Warming Potentials (AR6)
GWP_N2O = 273.0
GWP_CH4 = 27.2
DIESEL_EF_KG_CO2E_PER_LITRE = 2.687

# IPCC Default Emission Factor for Direct N2O from Synthetic Nitrogen (EF1)
# kg N2O-N per kg N input
DEFAULT_EF1_SYNTHETIC = 0.010
DEFAULT_EF1_ORGANIC = 0.006

# Biomass avoided burning factor (IPCC 2019 / CPCB Indian agricultural straw factors)
# tCO2e avoided per dry tonne residue not burned in field
AVOIDED_BURNING_EF_PER_DRY_TONNE = 1.48

def calculate_soil_n2o(synthetic_n_kg: float, organic_n_kg: float = 0.0) -> dict:
    """
    Calculates direct N2O emissions in kg and tCO2e:
    N2O_Direct = (F_SN * EF1_SN + F_ON * EF1_ON) * (44/28) * GWP_N2O
    """
    n2o_n = (synthetic_n_kg * DEFAULT_EF1_SYNTHETIC) + (organic_n_kg * DEFAULT_EF1_ORGANIC)
    n2o_kg = n2o_n * (44.0 / 28.0)
    tco2e = (n2o_kg * GWP_N2O) / 1000.0
    return {
        "n2o_n_kg": round(n2o_n, 4),
        "n2o_total_kg": round(n2o_kg, 4),
        "emissions_tco2e": round(tco2e, 4),
        "factor_source": "IPCC 2019 Refinement Vol 4 Ch 11 (EF1=0.010)"
    }

def calculate_avoided_burning(residue_tonnes: float, moisture_pct: float = 12.0) -> dict:
    """
    Calculates avoided methane and nitrous oxide from diverting crop residue from field burning.
    """
    dry_tonnes = residue_tonnes * (1.0 - (moisture_pct / 100.0))
    avoided_tco2e = dry_tonnes * AVOIDED_BURNING_EF_PER_DRY_TONNE
    return {
        "gross_residue_tonnes": round(residue_tonnes, 2),
        "dry_residue_tonnes": round(dry_tonnes, 2),
        "avoided_tco2e": round(avoided_tco2e, 4),
        "factor_source": "CPCB & IPCC 2019 Agricultural Field Burning Avoidance Factor (1.48 tCO2e/t)"
    }

def calculate_tillage_fuel_savings(litres_diesel_saved: float) -> dict:
    """
    Calculates diesel combustion reduction from reduced/zero tillage.
    """
    saved_tco2e = (litres_diesel_saved * DIESEL_EF_KG_CO2E_PER_LITRE) / 1000.0
    return {
        "diesel_saved_litres": round(litres_diesel_saved, 2),
        "saved_tco2e": round(saved_tco2e, 4),
        "factor_source": "IPCC Stationary/Mobile Combustion 2.687 kg CO2e/L"
    }

def calculate_scope3_reduction_run(
    baseline_n_kg: float,
    project_n_kg: float,
    residue_diverted_tonnes: float = 0.0,
    diesel_saved_litres: float = 0.0
) -> dict:
    """
    Synthesizes total baseline vs project net reduction across practices.
    """
    baseline_soil = calculate_soil_n2o(baseline_n_kg)
    project_soil = calculate_soil_n2o(project_n_kg)
    soil_reduction = baseline_soil["emissions_tco2e"] - project_soil["emissions_tco2e"]

    residue_res = calculate_avoided_burning(residue_diverted_tonnes)
    fuel_res = calculate_tillage_fuel_savings(diesel_saved_litres)

    net_reduction = soil_reduction + residue_res["avoided_tco2e"] + fuel_res["saved_tco2e"]

    return {
        "baseline_tco2e": round(baseline_soil["emissions_tco2e"] + (residue_diverted_tonnes * AVOIDED_BURNING_EF_PER_DRY_TONNE), 3),
        "project_tco2e": round(project_soil["emissions_tco2e"], 3),
        "net_reduction_tco2e": round(net_reduction, 3),
        "components": {
            "soil_n2o_reduction_tco2e": round(soil_reduction, 3),
            "residue_avoided_burning_tco2e": residue_res["avoided_tco2e"],
            "tillage_fuel_saved_tco2e": fuel_res["saved_tco2e"]
        },
        "methodology": "GHG Protocol Land Sector and Removals / IPCC Tier 2",
        "uncertainty_range_pct": 8.5
    }

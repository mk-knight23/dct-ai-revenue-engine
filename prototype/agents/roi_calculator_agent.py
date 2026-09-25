"""
ROI Calculator Agent for Dream Come True (DCT)
Quantifies operational hours saved and net economic value created in UAE Dirhams (AED).
"""

class ROICalculatorAgent:
    def calculate_roi(self, monthly_inquiries: int = 750, reps_count: int = 6, avg_deal_aed: int = 45000) -> dict:
        # Standard UAE enterprise assumptions
        hours_saved_per_rep_weekly = 16 * 0.70
        total_monthly_hours_saved = int(reps_count * hours_saved_per_rep_weekly * 4)
        
        # Financial savings
        monthly_rep_cost_aed = 14000
        hourly_rate_aed = monthly_rep_cost_aed / 160
        annual_operational_savings_aed = int(total_monthly_hours_saved * hourly_rate_aed * 12)
        
        # Revenue recovery from faster qualification
        current_conversion = 0.18 * 0.04
        new_conversion = 0.38 * 0.04
        incremental_deals_monthly = round((monthly_inquiries * new_conversion) - (monthly_inquiries * current_conversion), 1)
        annual_recovered_pipeline_aed = int(incremental_deals_monthly * avg_deal_aed * 12)
        
        total_annual_value_aed = annual_operational_savings_aed + annual_recovered_pipeline_aed
        setup_fee_aed = 85000
        payback_days = max(14, int((setup_fee_aed / (total_annual_value_aed / 365))))
        roi_multiple = round((total_annual_value_aed - setup_fee_aed) / setup_fee_aed, 1)

        return {
            "hours_saved_monthly": total_monthly_hours_saved,
            "annual_cost_savings_aed": annual_operational_savings_aed,
            "annual_recovered_pipeline_aed": annual_recovered_pipeline_aed,
            "total_annual_economic_value_aed": total_annual_value_aed,
            "setup_fee_aed": setup_fee_aed,
            "payback_period_days": payback_days,
            "roi_multiple": f"{roi_multiple}x"
        }

if __name__ == "__main__":
    calc = ROICalculatorAgent()
    print(calc.calculate_roi())

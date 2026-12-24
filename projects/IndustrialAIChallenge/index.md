# Industrial AI Challenge - Fedrigoni

A forecast of daily slitting output that helps production planners see capacity problems earlier.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?style=flat&logo=pandas&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat&logo=numpy&logoColor=white)
![Scikit--learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=flat&logo=scikitlearn&logoColor=white)
![XGBoost](https://img.shields.io/badge/XGBoost-3C5D99?style=flat)
![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C?style=flat)
![Seaborn](https://img.shields.io/badge/Seaborn-4C72B0?style=flat)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat)

![Fedrigoni Industrial AI Challenge preview](Fedrigoni.jpg){: .cover}

---

## The Problem

Slitting is the step where large rolls of self-adhesive material are cut into smaller rolls for each customer order. At the **Fedrigoni** plant in Arco, planning this step is difficult because:

- The product mix changes from day to day.
- Setup and changeover times depend on the orders.
- Machine capacity is limited, and delivery promises depend on knowing it early.
- Leftover rolls, excess stock and rework cost money and material.

> Can data help planners move from reactive production management to earlier, more reliable capacity decisions?

Team 3 worked on this question in the 2025 edition of the **Industrial AI Challenge**, promoted by **Hub Innovazione Trentino / Trentino Innovation** with the **University of Trento** and other partners. The challenge connects student teams with real industrial data.

---

## My Contribution

- Helped define the project context, the business problem and the objectives.
- Analysed and mapped the production processes (BPMN), and identified slitting as the main planning bottleneck.
- Led the operational assessment, including the Value Proposition Canvas, the impact analysis and the recommendations for adoption.
- Evaluated the effect of the solution on capacity planning, service, waste and decision-making.
- Prepared the project documentation, including company reports, academic deliverables and presentations.

---

## What We Built

We built a forecast of daily slitting output, based on production history and planning data, with a Streamlit prototype as the interface.

![Predictive workflow from production data to capacity decisions](system-overview.svg)

Planners stay in charge. The forecast gives them an earlier signal for balancing the workload, checking delivery dates and discussing bottlenecks.

---

## How It Works

We first studied the production flow around the slitting step:

![Production flow from customer demand to shipping, with capacity signals from slitting feeding back into planning](process-flow.svg)

Then we followed a workflow based on CRISP-DM:

![Project workflow in seven steps, from business understanding to operationalization, repeating](workflow.svg)

1. **Business understanding:** turn the company's challenge into a forecasting problem.
2. **Data understanding:** connect each data source to the production step behind it.
3. **Data preparation:** clean and combine data from different systems into one daily view.
4. **Feature engineering:** describe how much was produced and what kind of day it was, because two days with the same volume can have a very different product mix.
5. **Modeling:** compare Random Forest and XGBoost with time-series methods, using lag features and rolling statistics.
6. **Evaluation:** test on later days than the training data, as in real planning.

---

## Results

The final solution showed strong validation performance and gave a useful basis for short-term capacity planning. The exact figures, data, feature names and production volumes are confidential, so they are not shown here.

For the plant, an earlier forecast can support:

- **Capacity:** seeing a bottleneck before it affects the day.
- **Service:** more reliable delivery and less last-minute pressure.
- **Waste:** less waiting, overproduction, excess stock and leftover material.

---

## What I Learned

- How to turn an operational problem into a data question that supports a decision.
- How process analysis and BPMN reveal bottlenecks before any modeling starts.
- How production variability, service levels and planning depend on each other.
- How to judge an AI solution by its business value and adoption as well as its accuracy.
- How to present complex analysis to company stakeholders.

---

## Limits and Next Steps

The project ended as a prototype. The next steps would be live ERP or MES data, monitoring of the model over time, feedback from planners, and simulation of different product mixes and workloads.

---

## References

- [Industrial AI Challenge - Trentino Innovation](https://www.trentinoinnovation.eu/innova/strumenti-per-innovazione/ai-challenge/)
- [Certificate of Attendance](certificate.jpg)

---

## Project Details

**Authors:** Team 3, Industrial AI Challenge 2025  
**GitHub Repository:** Not public, because the project data is confidential

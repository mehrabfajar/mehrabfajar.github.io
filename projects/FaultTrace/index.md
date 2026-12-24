# FaultTrace

## Explainable Root-Cause Diagnosis for PLC-Controlled Industrial Machinery

FaultTrace is a small research prototype. It tests whether PLC logic, machine signals and recent events can point to the cause of a fault better than an HMI alarm alone.

![Python](https://img.shields.io/badge/Python-3776AB) ![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B) ![PLC logic](https://img.shields.io/badge/PLC_logic-555555) ![Rule-based scoring](https://img.shields.io/badge/Rule--based_scoring-555555)

![Control cabinet with one traced cable](/assets/projects/faulttrace.jpg){: .cover}

---

## The Problem

An industrial HMI shows the alarm or the blocked machine condition. It does not always show which subsystem or component is behind it, so the operator still has to search for the cause.

> Can PLC dependency logic, current machine signals, and a short recent event sequence improve explainable root-cause ranking compared with using only an HMI alarm?

---

## What I Built

I created a fictional CNC-style machine with common subsystems: safety and emergency stop, spindle and drive, X/Y/Z axes, tool clamping, coolant and lubrication, hydraulic pressure, and remote I/O.

FaultTrace diagnoses the same fault in three ways, so the value of each type of evidence can be compared:

| Mode | Evidence used | Purpose |
|---|---|---|
| **HMI only** | HMI alarm or message | Baseline |
| **Logic-aware** | HMI, current signals and PLC dependencies | Find the blocking condition and rank likely causes |
| **Logic + temporal** | Logic-aware evidence and recent event order | Add support from the sequence of events |

---

## How It Works

```text
HMI symptom + PLC rules + machine signals + recent events (optional)
        ↓
evidence scoring
        ↓
ranked causes, blocking condition and explanation
        ↓
suggested next check
```

The score is calculated with fixed weights instead of a trained model, so every ranking can be inspected and explained.

### Example: Spindle Start Inhibited

In scenario **S04**, the spindle does not start although most machine conditions are healthy. The one signal that stands out is `coolant_flow_ok = FALSE`.

The logic-aware mode follows this signal through the PLC rules and ranks the **coolant/lubrication subsystem** first. It suggests checking the coolant level, pump feedback, or flow and pressure sensing. The temporal mode adds that the coolant flow was already falling before the spindle was blocked.

<p align="center">
  <img src="logic-aware-example.png" width="49%" alt="Logic-aware diagnosis of scenario S04" />
  <img src="temporal-evidence-example.png" width="49%" alt="Logic and temporal diagnosis of scenario S04" />
</p>

*Scenario S04 in the logic-aware mode (left) and the logic + temporal mode (right).*

---

## Results

I evaluated the three modes on six synthetic scenarios that I wrote by hand.

| Mode | Top-1 accuracy | Top-3 accuracy |
|---|---:|---:|
| HMI only | 50.0% | 83.3% |
| Logic-aware | 100.0% | 100.0% |
| Logic + temporal | 100.0% | 100.0% |

![Top-1 root-cause accuracy](evaluation-summary.png)

The PLC rules made the difference. Six simple cases are too few to say how the method would perform on a real machine.

---

## What I Learned

- **PLC logic is useful for diagnosis.** Its rules narrow a general alarm down to the condition that blocks the machine.
- **More data does not always improve accuracy.** Recent events gave extra support, but the PLC rules had already solved these cases.
- **A blocked condition is a clue.** It shows where to look, and a person still has to confirm which component failed.

---

## Limits and Next Steps

The machine, rules and scenarios are synthetic. There is no connection to a real PLC, no uncertainty estimate, and no case with several faults at once.

The next steps would be real IEC 61131-3 programs, larger dependency graphs, longer event histories, uncertainty estimates, and tests with operators.

---

## Project Details

**Author:** Mehrab Fajar  
**GitHub Repository:** [FaultTrace](https://github.com/mehrabfajar/FaultTrace)

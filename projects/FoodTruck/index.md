# Facility Location Optimisation: Food Trucks

An optimisation model that decides where to place food trucks in a city, and which customers each truck serves, for the highest profit.

![Python](https://img.shields.io/badge/Python-3776AB) ![PuLP](https://img.shields.io/badge/PuLP-555555) ![CBC solver](https://img.shields.io/badge/CBC_solver-555555) ![Integer programming](https://img.shields.io/badge/Integer_programming-555555) ![Pandas](https://img.shields.io/badge/Pandas-150458) ![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C)

![City model with food trucks connected to the customers they serve](food-trucks.jpg){: .cover}

---

## The Problem

A food truck earns more when it is close to its customers, but every truck has a fixed cost. Too few trucks lose customers, and too many trucks cost more than they earn.

The project is based on the **Burrito Optimization Game** by Gurobi. We solved it as a team of two for the Operations Research course at Centrale Nantes. It is a small version of the facility location problem, which companies also face when they choose sites for warehouses, depots or service points.

> Which locations should get a truck, and which customers should each truck serve, to make the highest profit?

---

## What We Built

- **Basic model:** each truck can serve any number of customers.
- **Capacity model:** each truck can sell at most 200 burritos a day.
- **A Python tool** that reads the game's CSV files, solves the model, and shows the truck locations, the profit and a map.

---

## How It Works

The model takes two yes-or-no decisions: whether to place a truck at a location, and whether a truck serves a customer location.

```text
Maximise   sales revenue − ingredient cost − truck cost

Subject to
  each customer location is served by one truck at most
  a truck can only serve customers if it is placed
  each truck sells 200 burritos at most (capacity model)
```

Demand depends on distance: the further customers have to walk, the fewer of them buy. The CBC solver then finds the best combination.

---

## Results

We solved five days of the game with both models. On the first four days the plan was the same, because no truck reached its limit. On day 5, the busiest day, the limit changed the plan:

| Day 5 | Unlimited capacity | 200 burritos per truck |
|---|---:|---:|
| Trucks placed | 10 | 13 |
| Burritos sold | 2,181 | 2,260 |
| Truck cost | $2,500 | $3,250 |
| Profit | $8,405 | $8,050 |

With limited trucks, the best plan needs three more of them. It sells slightly more, but the profit is 4% lower because of the extra truck costs.

<p align="center">
  <img src="unlimited-capacity.png" width="49%" alt="Day 5 map with 10 trucks and unlimited capacity" />
  <img src="limited-capacity.png" width="49%" alt="Day 5 map with 13 trucks and a limit of 200 burritos per truck" />
</p>

*Day 5 without a capacity limit (left) and with 200 burritos per truck (right). Lines connect each truck to its customers.*

---

## What I Learned

- A capacity limit matters only when demand is high, so a simple model can be enough on quiet days.
- Selling more does not always mean earning more, because each new location adds a fixed cost.
- A map makes the result of a mathematical model much easier to check and explain.

---

## Limits and Next Steps

The data comes from a game, and all demand is known in advance. Each customer location goes to a single truck, so a group cannot split between two trucks.

The next steps would be uncertain demand, customers who can switch trucks when one sells out, and real travel distances.

---

## Project Details

**Authors:** Lewis Ndambiri, Mehrab Fajar  
**GitHub Repository:** Not public

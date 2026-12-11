# Lab 4 · What changes with two forklifts?

The two AnyLogic captures below both show five trucks at 12% utilization. The second shows 127 more completed pallets, but without matched times and different capacities that difference cannot measure a forklift shortage.

| Original AnyLogic capture | Arrived | Finished | In process (difference) |
|---|---:|---:|---:|
| [Earlier capture](five-trucks-1.png) | 464 | 458 | 6 |
| [Later capture, inspector open](five-trucks-2.png) | 590 | 585 | 5 |

[Open the AnyLogic Cloud reference model](https://cloud.anylogic.com/model/d29cf8a5-cdba-4375-aac6-cbd4291f9f11)

### Separate browser experiment

I held arrivals at five-minute intervals, used six forklift minutes for storage and five for retrieval, and kept the rack delay at twenty minutes. With the same 36 arrivals over 180 minutes, completions fell by three and the longest observed wait increased by eleven minutes. This simplified model uses fixed times and omits travel geometry; a paired AnyLogic run is still needed to measure that model’s capacity effect.

| Trucks | Finished | In process | Utilization | Longest wait |
|---|---:|---:|---:|---:|
| 5 | 29 | 7 | 39.8% | 0 min |
| 2 | 26 | 10 | 91.4% | 11 min |

[Run the experiment](https://vviletta1.github.io/itai4371-digital-twin-portfolio/lab4/) · [Model source](model.js)

Verified browser captures: [five-forklift run](run-5.jpg) · [two-forklift run](run-2.jpg)

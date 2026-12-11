# Digital Twin Engineering Portfolio · Water intake pump room

**Student engineer:** Violetta Basden  
**Program:** Artificial Intelligence & Robotics  
**Institution:** Houston City College  
**Course:** ITAI 4371 — Digital Twins and Virtual Simulation in AI

My main question was how quickly water backs up when a pump slows down and the inlet keeps flowing. The pump-room checkpoint covers that question. The Job Shop and robotics modules show what I learned about equipment sharing and the limits of a camera view.

## Engineering modules

| Module | Open the work |
|---|---|
| [Lab 1 · Architecture](lab1/) | Trace a flow reading from the pump to an operator. |
| [Lab 2 · Spatial environment](lab2/) | See the 6 × 5 m room and equipment layout. |
| [Lab 3 · USD asset](lab3/) | Inspect the Blender viewport, named components and metric scene. |
| [Lab 4 · Job Shop](lab4/) | Compare original AnyLogic captures and a separate, runnable capacity experiment. |
| [Checkpoint · Pump fault](checkpoint/) | Read the original design brief and repeat its two-hour calculation. |
| [Lab 5 · Industrial simulation](lab5/) | Examine camera blind spots and incomplete point clouds. |
| [Capstone · Job Shop talk](capstone/) | Read the warehouse presentation and one-page privacy note. |

## Engineering reflection

### What happens when the pump slows down?

I started with a room small enough to picture: one pump, a motor and two pipes. My question was what would happen upstream if the pump slowed down while water kept coming in. I treated each cubic meter as a batch. One arrives every five minutes. At four minutes per batch, the pump can finish before the next one arrives. At eight minutes, somebody watching the inlet might think everything looks normal even as water backs up. Over two simulated hours, the reference calculation drops from 24 completed batches to 15. That gives an operator a concrete reason to check the outlet meter.

### What I had to check

The forklift exercise taught me how easy it is to tell the wrong story with two screenshots. The first showed 458 pallets finished. The second showed 585. When I opened the orange resource panel, I could see there were still five forklifts. The larger number meant more pallets had finished over time. It couldn't tell me what would happen with two trucks. I kept both captures, labeled them, and used a separate browser experiment to compare capacities over the same 180 minutes. The exercise also changed how I read my pump results. I want to know when the clock started, which batches finished and which ones were still waiting.

### What I would need at a real plant

Before trusting an alert, I would compare the model with several shifts of inlet and outlet readings and ask an operator to check the gauge locally. I would also measure the upstream tank. A count of waiting batches means very little unless someone knows how much water the tank can hold. Each reading needs a timestamp, the equipment ID and the correct units. If a sensor stops updating, the dashboard should show the last verified time. A person at the plant should decide what happens next.

## Run or edit in a browser

Open the [pump experiment](https://vviletta1.github.io/itai4371-digital-twin-portfolio/checkpoint/) or the [forklift experiment](https://vviletta1.github.io/itai4371-digital-twin-portfolio/lab4/). Each also runs locally after downloading the repository and opening its index.html. Use GitHub’s pencil button or press the period key in the repository to edit the Markdown, HTML, JavaScript, DOT, or ASCII USD sources. The PDFs and PNGs are review copies. Both browser experiments use fixed inputs so classmates can reproduce the results.

## Credits and scope

The Job Shop example is from [AnyLogic’s Phase 2 tutorial](https://anylogic.help/tutorials/job-shop/2-add-resources.html). The checkpoint folder includes the model generator’s original MIT notice. Lab 5 credits the two demonstration videos in the linked report. The pump-room geometry was made in Blender. No live facility feed or worker records are included.

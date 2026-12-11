# Job Shop presentation and speaker notes

## Slide 1 · Can two forklifts keep up?

I chose the pallet area because the question is easy to picture. A pallet comes in, waits on a rack, and eventually leaves. If three of the five forklifts were unavailable, could the remaining two keep up? That matters when somebody is planning maintenance or deciding whether to rent a spare. I have evidence that the five-forklift model runs. I’ll show what those numbers tell me and where I still need a second experiment before I can make a recommendation.

## Slide 2 · How a pallet scan would reach the supervisor

This is how I would connect the simulation to a real warehouse. First, a pallet crosses the receiving dock. Second, a scanner records the pallet ID and arrival time. Third, a data service checks the timestamp and drops an accidental duplicate scan. Fourth, the model uses the accepted event to update its count. Finally, a supervisor sees a warning if the count disagrees with the warehouse. The supervisor checks the dock before changing a shift plan. Right now the events in my example come from AnyLogic. I have not connected a physical scanner or sent a command to a forklift.

## Slide 3 · A warehouse layout in meters

The blue-green square is the receiving dock. The yellow square is the parking area. Between them are two racks with three shelf levels each. I used a twelve-by-eight-meter floor to make the scale explicit. Those are example dimensions for this practice scene. Before using this layout to predict travel time, I’d measure a real aisle and check the turning space with a warehouse operator. A rack can look like it fits on screen while leaving a driver too little room to turn. The object names let somebody opening the USD file find the same pieces I’m pointing out here.

## Slide 4 · What the two screenshots actually show

Here’s what happened in the run I can document. In the first picture, 464 pallets had arrived and 458 had finished. Later I could see 590 arrivals and 585 completions. The displayed utilization was twelve percent in both pictures. The second picture has the forklift inspector open, and it still shows five units. That detail matters. The extra 127 completions happened as the five-forklift model kept running. To test a shortage, I would start again with five forklifts, capture the figures at 180 minutes, then repeat with two. I’d keep arrivals at one pallet every five minutes and use the same random seed where available. My prediction is that cutting capacity raises utilization by at least ten percentage points. Throughput might stay about the same if there was enough spare capacity.

## Slide 5 · Do the pallet counts add up?

I checked the first picture by following the pallets. Six had entered without reaching the sink. The blocks showed one being stored, four in the storage delay and one being retrieved. That accounts for all six. On the second capture the source and sink differ by five, while the three block labels add to six. I’d pause again, inspect each counter and check whether a pallet in transfer is counted twice or whether the labels updated at different times. I can’t choose between those explanations from one image. For a real warehouse, I’d also compare completed pallets per shift with an independently counted shift total.

## Slide 6 · Protect the crew and the counts

One thing I’d push back on is turning this into a way to grade drivers. A trip taking longer could mean somebody stopped for a pedestrian. The model cannot see why. I’d collect pallet events and equipment availability, leave driver names out of the dashboard and tell workers how the counts are used. Another concern is an old message coming through again and making a pallet look like it arrived twice. The service should check the event ID and the time. If the feed goes stale, the display should say so, and a supervisor should verify the count before making a decision.

## Slide 7 · What I would test next

My next step would be to finish the matched two-forklift run. Then I’d measure the actual room and compare the model with several real shifts, including a busy one. If two forklifts consistently finish the same number of pallets without a growing backlog, the supervisor has a reason to try a limited maintenance window. If pallets pile up, I’d look at where they wait before recommending an extra truck. For now, the evidence supports testing that question. It’s too early to spend money or change staffing based on these screenshots alone.

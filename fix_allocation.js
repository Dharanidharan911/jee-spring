var reg = db.registrations.findOne({regId: "REG2AE40631"});
var center = db.centers.findOne({_id: "CENT001"});
var shift = db.shifts.findOne({_id: "SHIFT001"});
db.allocations.insertOne({
    allocationId: "ALC999",
    registration: reg,
    center: center,
    shift: shift,
    seatNumber: "S-102",
    allocatedAt: new Date()
});

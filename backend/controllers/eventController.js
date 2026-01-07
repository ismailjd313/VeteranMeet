const Event = require("../models/Event");

// CREATE EVENT
exports.createEvent = async (req, res) => {
  try {
    const { title, type, city, hobbies, stars, createdBy } = req.body;

    if (stars > 5000) return res.status(400).json({ message: "Stars cannot exceed 5000" });

    const event = new Event({
      title,
      type,
      city,
      hobbies,
      stars,
      createdBy
    });

    await event.save();
    res.status(201).json({ message: "Event created", event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL EVENTS
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("createdBy", "name role");
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// MARK INTERESTED
exports.markInterested = async (req, res) => {
  try {
    const { eventId, veteranId } = req.body;

    const event = await Event.findById(eventId);
    const veteran = await User.findById(veteranId);

    if (!event || !veteran) return res.status(404).json({ message: "Event or Veteran not found" });

    if (event.interestedVeterans.includes(veteranId))
      return res.status(400).json({ message: "Already marked interested" });

    // Add veteran to interested list
    event.interestedVeterans.push(veteranId);
    await event.save();

    // Update veteran stars
    veteran.stars += event.stars;
    await veteran.save();

    res.status(200).json({ message: "Marked interested and stars updated", event, veteran });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




//MARK INTERESTED OLD
// exports.markInterested = async (req, res) => {
//   try {
//     const { eventId, veteranId } = req.body;

//     const event = await Event.findById(eventId);
//     if (!event) return res.status(404).json({ message: "Event not found" });

//     if (event.interestedVeterans.includes(veteranId)) {
//       return res.status(400).json({ message: "Already marked interested" });
//     }

//     event.interestedVeterans.push(veteranId);
//     await event.save();

//     res.status(200).json({ message: "Marked interested", event });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

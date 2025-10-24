import express from "express";
import twilio from "twilio";

const app = express();
app.use(express.urlencoded({ extended: false }));

const { VoiceResponse } = twilio.twiml;

app.post("/voice", (req, res) => {
  const twiml = new VoiceResponse();
  const gather = twiml.gather({
    numDigits: 1,
    action: "/menu",
    method: "POST"
  });
  gather.say("Welcome to Dataplus Pharmacy. Press 1 to refill a prescription, 2 to check status, 3 to speak with a pharmacist, or 4 for store hours.");
  res.type("text/xml");
  res.send(twiml.toString());
});

app.post("/menu", (req, res) => {
  const digit = req.body.Digits;
  const twiml = new VoiceResponse();

  switch (digit) {
    case "1":
      twiml.say("Please enter your prescription number followed by the pound key.");
      break;
    case "2":
      twiml.say("Your prescription is ready for pickup.");
      break;
    case "3":
      twiml.say("Please hold while we connect you to a pharmacist.");
      twiml.dial("+234XXXXXXXXXX"); // replace with pharmacist's number
      break;
    case "4":
      twiml.say("Our store is open from 8 A M to 9 P M, Monday to Saturday.");
      break;
    default:
      twiml.say("Invalid option. Goodbye.");
  }

  res.type("text/xml");
  res.send(twiml.toString());
});

app.get("/", (req, res) => {
  res.send("Dataplus Pharmacy IVR is running!");
});

app.listen(3000, () => console.log("IVR demo running on port 3000"));

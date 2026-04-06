import { SmsPayload } from "../../types/sms-api-types";

export const smsPayload: Record<string, SmsPayload> = {

validSMS: {
service: "sms",
destination: "+918949770440",
message: "Welcome to our service"
},

multipleDestinations: {
service: "sms",
destination: "+919876543210,+919876543211",
message: "Bulk SMS"
},
duplicateDestination: {
  service: "sms",
  destination: "+918949770440, +918949770440",
  message: "Welcome to our service" 
},

internationalSMS: {
service: "sms",
destination: "+12025551234",
message: "International SMS test"
},

specialCharacters: {
service: "sms",
destination: "+919876543210",
message: "Hello 🎉 @#$%"
},

maxLengthSMS: {
service: "sms",
destination: "+919876543210",
message: "A".repeat(1600)
},

missingDestination: {
service: "sms",
message: "Test message"
},

missingMessage: {
service: "sms",
destination: "+919876543210"
},
missingService: {
  destination: "+918949770440",
  message: "Welcome to our service" 
},
emptyDestination: {
  service: "sms",
  destination: "",
  message: "Welcome to our service" 
},

emptyMessage: {
service: "sms",
destination: "+919876543210",
message: ""
},
nullMessage: {
  service: "sms",
  destination: "+918949770440",
  message: null
},
invalidMessage: {
  service: "sms",
  destination: "+918949770440",
  message: 12345
},

invalidPhone: {
service: "sms",
destination: "9876543210",
message: "Test"
},
invalidCharacters: {
  service: "sms",
  destination: "+91abc7654321",
  message: "Test"
},
spaceDestination: {
  service: "sms",
  destination: "+918949770 440",
  message: "Test"
},
spaceDestinationAndCC: {
  service: "sms",
  destination: "+91 8949770440",
  message: "Test"
},
nullDestination: {
  service: "sms",
  destination: null,
  message: "Test"
},
destinationStartWithZero: {
  service: "sms",
  destination: "+910949770440",
  message: "Test"
},
invalidService: {
service: "push",
destination: "+919876543210",
message: "Test"
},

extraField: {
service: "sms",
destination: "+919876543210",
message: "Test",
subject: "Hello"
}

}
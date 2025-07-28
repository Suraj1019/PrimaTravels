import * as yup from "yup";

const fleetFormSchema = yup.object().shape({
  vehicleType: yup.string().required("Vehicle Type is required"),
  model: yup.string().required("Model is required"),
  manufacturer: yup.string().required("Manufacturer is required"),
  year: yup
    .number()
    .typeError("Year must be a number")
    .integer("Year must be an integer")
    .min(1900, "Year must be after 1900")
    .max(new Date().getFullYear(), "Year cannot be in the future")
    .required("Year is required"),
  regEndDate: yup.date().required("Registration End Date is required"),
  vehicleColor: yup.string().required("Vehicle Color is required"),
  seatingCapacity: yup
    .number()
    .typeError("Seating Capacity must be a number")
    .integer("Seating Capacity must be an integer")
    .min(1, "Seating Capacity must be at least 1")
    .required("Seating Capacity is required"),
  fuelType: yup
    .string()
    .oneOf(["petrol", "diesel", "electric","cng"], "Invalid Fuel Type")
    .required("Fuel Type is required"),
  gpsTracking: yup.boolean(),
  vehicleLocationCity: yup
    .string()
    .required("Vehicle Location City is required"),
  vehicleLocationState: yup
    .string()
    .required("Vehicle Location State is required"),
  registrationNumber: yup
    .string()
    .matches(/[A-Za-z0-9]+/, "Invalid Registration Number")
    .required("Registration Number is required"),
  registrationFront: yup
    .string()
    .required("Registration Front Image is required"),
  registrationBack: yup
    .string()
    .required("Registration Back Image is required"),
  insuranceProvider: yup.string().required("Insurance Provider is required"),
  policyNumber: yup.string().required("Policy Number is required"),
  insuranceExpiryDate: yup.date().required("Insurance Expiry Date is required"),
  insuranceImage: yup
    .string()
    .required("Insurance Certificate Image is required"),
  fitnessEndDate: yup.date().required("Fitness End Date is required"),
  fitnessCertificate: yup
    .string()
    .required("Fitness Certificate Image is required"),
  pucEndDate: yup.date().required("PUC End Date is required"),
  pucCertificate: yup.string().required("PUC Certificate Image is required"),
  permitEndDate: yup.date().required("Permit End Date is required"),
  permitCertificate: yup
    .string()
    .required("Permit Certificate Image is required"),
  taxPaidTillDate: yup.date().required("Tax Paid Till Date is required"),
  taxDocument: yup.string().required("Tax Document is required"),
  vehicleImage: yup.string().required("Vehicle Image is required"),
  ownerType: yup
    .string()
    .oneOf(["driver", "vendor"], "Invalid Owner Type")
    .required("Owner Type is required"),
  ownerId: yup.string().required("Owner ID is required"),
  lastServiceDate: yup.date().required("Last Service Date is required"),
  serviceMileage: yup
    .number()
    .typeError("Service Mileage must be a number")
    .integer("Service Mileage must be an integer")
    .min(0, "Service Mileage cannot be negative")
    .required("Service Mileage is required"),
  nextServiceMileage: yup
    .number()
    .typeError("Next Service Mileage must be a number")
    .integer("Next Service Mileage must be an integer")
    .min(0, "Next Service Mileage cannot be negative")
    .required("Next Service Mileage is required"),
  serviceType: yup.string().required("Service Type is required"),
  serviceFrom: yup.string().required("Service From is required"),
  partsRequired: yup.string(),
  materialRequired: yup.string(),
  serviceComments: yup.string(),
  operationalStatus: yup
    .number()
    .oneOf([0, 1, 2, 3], "Invalid Operational Status")
    .required("Operational Status is required"),
  administrativeStatus: yup
    .number()
    .oneOf([0, 1, 2, 3], "Invalid Administrative Status")
    .required("Administrative Status is required"),
  vehicleNumber: yup
    .string()
    .required("Vehicle Number is required"),
});

export default fleetFormSchema;

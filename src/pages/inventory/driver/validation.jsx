import * as Yup from "yup";

const driverValidationSchema = Yup.object().shape({
  // Driver Information
  name: Yup.string().required("Driver name is required"),
  dob: Yup.date().required("Date of birth is required"),

  // Contact Details
  email: Yup.string().email("Invalid email").required("Email is required"),
  mobileNumber: Yup.string()
    .matches(/^\d{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
  whatsappNumber: Yup.string()
    .matches(/^\d{10}$/, "WhatsApp number must be 10 digits")
    .required("WhatsApp number is required"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  pincode: Yup.string()
    .matches(/^\d{6}$/, "Invalid pincode")
    .required("Pincode is required"),

  // Vehicle Information
  make: Yup.string().required("Vehicle make is required"),
  model: Yup.string().required("Vehicle model is required"),
  year: Yup.number()
    .typeError("Year must be a number")
    .required("Year is required"),
  registrationNumber: Yup.string().required("Registration number is required"),

  // Emergency Contact
  emergencyContactName: Yup.string().required(
    "Emergency contact name is required"
  ),
  emergencyContactNumber: Yup.string()
    .matches(/^\d{10}$/, "Must be a valid number")
    .required("Emergency contact number is required"),
  emergencyContactRelationship: Yup.string().required(
    "Relationship is required"
  ),

  // Bank Details
  accountHolderName: Yup.string().required("Account holder name is required"),
  accountNumber: Yup.string().required("Account number is required"),
  ifscCode: Yup.string().required("IFSC code is required"),
  bankName: Yup.string().required("Bank name is required"),

  // License & Docs
  drivingLicenseNumber: Yup.string().required(
    "Driving license number is required"
  ),
  drivingLicenseExpiryDate: Yup.date().required(
    "License expiry date is required"
  ),
  drivingLicenseType: Yup.string().required("License type is required"),
  aadhaarCardNumber: Yup.string()
    .matches(/^\d{12}$/, "Aadhaar must be 12 digits")
    .required("Aadhaar number is required"),
  panCardNumber: Yup.string()
    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN card number")
    .required("PAN number is required"),

  licenseHillEndorsement: Yup.boolean(),
  isVerified: Yup.boolean(),

  // Additional Details
  driverExperience: Yup.number()
    .transform((_, val) => (val === "" ? null : Number(val)))
    .required("Driver Expirence is required"),
  languagesKnown: Yup.string().required("Languages Known are required"),
  education: Yup.string().required("Highest Qualification is required"),

  // Optional Image fields — these can be validated if you require uploads
  drivingLicenseFront: Yup.string().nullable(),
  drivingLicenseBack: Yup.string().nullable(),
  aadhaarCardFront: Yup.string().nullable(),
  aadhaarCardBack: Yup.string().nullable(),
  panCardFront: Yup.string().nullable(),
  panCardBack: Yup.string().nullable(),

  // drivingLicenseFront: Yup.string().required("Driving License is required"),
  // drivingLicenseBack: Yup.string().required("Driving License is required"),
  // aadhaarCardFront: Yup.string().required("Aadhaar Card is required"),
  // aadhaarCardBack: Yup.string().required("Aadhaar Card is required"),
  // panCardFront: Yup.string().required("Pan Card is required"),
  // panCardBack: Yup.string().required("Pan Card is required"),
});

export default driverValidationSchema;

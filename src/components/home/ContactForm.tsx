"use client";
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { indianStates } from "@/lib/indianStates";

const ContactForm = () => {
  // Form state
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [state, setState] = useState("");
  const [crop, setCrop] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Error state
  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    state: "",
    crop: "",
    message: "",
  });

  // Validation functions
  const validateName = (value: string) => {
    if (!value.trim()) {
      return "Name is required";
    }
    if (value.trim().length < 2) {
      return "Name must be at least 2 characters";
    }
    return "";
  };

  const validateMobile = (value: string) => {
    if (!value.trim()) {
      return "Mobile number is required";
    }
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(value.trim())) {
      return "Please enter a valid 10-digit mobile number";
    }
    return "";
  };

  const validateState = (value: string) => {
    if (!value) {
      return "Please select a state";
    }
    return "";
  };

  const validateCrop = (value: string) => {
    if (!value.trim()) {
      return "Please enter a crop";
    }
    return "";
  };

  const validateMessage = (value: string) => {
    if (!value.trim()) {
      return "Message is required";
    }
    if (value.trim().length < 10) {
      return "Message must be at least 10 characters";
    }
    return "";
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const nameError = validateName(name);
    const mobileError = validateMobile(mobile);
    const stateError = validateState(state);
    const cropError = validateCrop(crop);
    const messageError = validateMessage(message);

    // Update errors
    setErrors({
      name: nameError,
      mobile: mobileError,
      state: stateError,
      crop: cropError,
      message: messageError,
    });

    // If no errors, submit the form
    if (
      !nameError &&
      !mobileError &&
      !stateError &&
      !cropError &&
      !messageError
    ) {
      setIsSubmitting(true);

      // Simulate instant submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);

        // Reset form
        setName("");
        setMobile("");
        setState("");
        setCrop("");
        setMessage("");
        setErrors({
          name: "",
          mobile: "",
          state: "",
          crop: "",
          message: "",
        });
      }, 1500);
    }
  };

  // Handle field blur for real-time validation
  const handleBlur = (field: string, value: string) => {
    let error = "";
    switch (field) {
      case "name":
        error = validateName(value);
        break;
      case "mobile":
        error = validateMobile(value);
        break;
      case "state":
        error = validateState(value);
        break;
      case "crop":
        error = validateCrop(value);
        break;
      case "message":
        error = validateMessage(value);
        break;
    }
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  return (
    <div className="py-14 lg:py-[110px] px-6 lg:px-24 max-w-[740px]">
      <h2 className="text-[#0A0A0A] md:text-[56px] text-3xl font-normal md:leading-[65px] mb-[10px]">
        Send an Enquiry
      </h2>
      <p className="text-[#0A0A0A] text-sm font-normal opacity-60 mb-10">
     Get a quick response from our expert technical team.
      </p>

      {isSuccess ? (
        <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in duration-500">
          <CheckCircle2 className="w-16 h-16 text-[#1F4E3D] mb-4" />
          <h3 className="text-2xl font-semibold text-[#0A0A0A] mb-2">
            Thank You!
          </h3>
          <p className="text-[#0A0A0A]/60 text-base mb-6">
            Your inquiry has been sent successfully to info@vyoma.earth.
            Our team will get back to you within 24–48 hours.
          </p>
          <button
            onClick={() => setIsSuccess(false)}
            className="px-8 py-3 bg-[#FDB714] hover:bg-[#e5a612] text-white font-semibold transition-all duration-300"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-[#0A0A0A] text-sm font-medium mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={(e) => handleBlur("name", e.target.value)}
              className={`w-full px-4 py-3 bg-white border rounded text-sm focus:outline-none transition-colors ${
                errors.name
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-[#1F4E3D]"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Mobile Number Field */}
          <div>
            <label htmlFor="mobile" className="block text-[#0A0A0A] text-sm font-medium mb-1">
              Mobile Number
            </label>
            <input
              id="mobile"
              type="tel"
              placeholder="Enter your phone number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              onBlur={(e) => handleBlur("mobile", e.target.value)}
              className={`w-full px-4 py-3 bg-white border rounded text-sm focus:outline-none transition-colors ${
                errors.mobile
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-[#1F4E3D]"
              }`}
            />
            {errors.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
            )}
          </div>

          {/* State and Crop Row */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="state" className="block text-[#0A0A0A] text-sm font-medium mb-1">
                State
              </label>

              <div className="relative w-full max-w-[283px] mx-auto mt-auto border border-[#DDDDDD]">
                <select
                  id="state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  onBlur={(e) => handleBlur("state", e.target.value)}
                  className={`w-full bg-white px-4 py-4 text-sm appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-black ${
                    state === "" ? "text-gray-500" : "text-[#0A0A0A]"
                  } ${
                    errors.state
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-[#1F4E3D]"
                  }`}
                >
                  <option value="" disabled>
                    Select your state
                  </option>
                  {indianStates.map((stateOption) => (
                    <option key={stateOption} value={stateOption}>
                      {stateOption}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
              {errors.state && (
                <p className="text-red-500 text-xs mt-1">{errors.state}</p>
              )}
            </div>
            <div>
              <label htmlFor="crop" className="block text-[#0A0A0A] text-sm font-medium mb-1">
                Crop
              </label>
              <div className="relative w-full max-w-[283px] mx-auto mt-auto border border-[#DDDDDD]">
                <input
                  id="crop"
                  placeholder="What crop are you growing?"
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  onBlur={(e) => handleBlur("crop", e.target.value)}
                  className={`w-full bg-white px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-black ${
                    errors.crop
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-[#1F4E3D]"
                  }`}
                />
              </div>
              {errors.crop && (
                <p className="text-red-500 text-xs mt-1">{errors.crop}</p>
              )}
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-[#0A0A0A] text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Describe your farming challenge or requirement"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={(e) => handleBlur("message", e.target.value)}
              className={`w-full px-4 py-3 bg-white border rounded text-sm resize-none focus:outline-none transition-colors ${
                errors.message
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-[#1F4E3D]"
              }`}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-[#FDB714] hover:bg-[#e5a612] text-white font-semibold py-4 transition-all duration-300 hover:scale-[1.02] ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Submitting..." : "Get Expert Guidance"}
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;

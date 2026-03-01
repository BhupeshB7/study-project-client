import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Form, Input, Button, AutoComplete } from "antd";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { ArrowLeft, CheckCircle } from "lucide-react";
import EducationCircuit from "../../components/EducationCircuit";
import authService from "../../services/authService";
import instituteService from "../../services/instituteService";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [institutes, setInstitutes] = useState([]);
  const [instituteSearch, setInstituteSearch] = useState("");
  const [selectedInstitute, setSelectedInstitute] = useState(null);
  const [registrationData, setRegistrationData] = useState({
    fullName: "",
    email: "",
  });
  const [form] = Form.useForm();

  useEffect(() => {
    const fetchInstitutes = async () => {
      try {
        const response = await instituteService.getList();
        setInstitutes(response.data || []);
      } catch (error) {
        toast.error("Failed to load institutes");
      }
    };
    fetchInstitutes();
  }, []);

  const fuzzyMatch = (text, query) => {
    if (!query) return true;
    const queryLower = query.toLowerCase();
    const textLower = text.toLowerCase();
    let queryIndex = 0;
    for (let i = 0; i < textLower.length && queryIndex < queryLower.length; i++) {
      if (textLower[i] === queryLower[queryIndex]) {
        queryIndex++;
      }
    }
    return queryIndex === queryLower.length;
  };

  const filteredInstitutes = useMemo(() => {
    if (!instituteSearch) return institutes.slice(0, 10);
    return institutes
      .filter(
        (inst) =>
          fuzzyMatch(inst.name, instituteSearch) ||
          fuzzyMatch(inst.code, instituteSearch)
      )
      .slice(0, 10);
  }, [institutes, instituteSearch]);

  const instituteOptions = useMemo(() => {
    return filteredInstitutes.map((inst) => ({
      value: inst.code,
      label: (
        <div className="flex flex-col py-1">
          <span className="font-medium text-emerald-800">{inst.name}</span>
          <span className="text-xs text-emerald-600">Code: {inst.code}</span>
        </div>
      ),
      institute: inst,
    }));
  }, [filteredInstitutes]);

  const handleSendOtp = async (values) => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      await authService.register({
        fullName: values.fullName,
        email: values.email,
      });
      setRegistrationData({
        fullName: values.fullName,
        email: values.email,
      });
      toast.success("OTP sent to your email");
      setCurrentStep(2);
    } catch (error) {
      const errorMessage = error?.message || error?.response?.data?.message || "Failed to send OTP";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyAndRegister = async (values) => {
    if (isLoading) return;
    if (!selectedInstitute) {
      toast.error("Please select your institute");
      return;
    }
    setIsLoading(true);

    try {
      await authService.verifyOtp({
        fullName: registrationData.fullName,
        email: registrationData.email,
        password: values.password,
        mobile: phoneNumber,
        otp: values.otp,
        instituteCode: selectedInstitute.code,
      });
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      const errorMessage = error?.message || error?.response?.data?.message || "Registration failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInstituteSelect = (value, option) => {
    setSelectedInstitute(option.institute);
    setInstituteSearch(option.institute.name);
  };

  const handleInstituteSearch = (value) => {
    setInstituteSearch(value);
    if (!value) {
      setSelectedInstitute(null);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #ecfdf5 100%)`,
          backgroundSize: "100% 100%",
        }}
      />

      <EducationCircuit />

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        <div className="hidden lg:flex lg:w-[60%] items-center justify-center p-12">
          <div className="max-w-2xl">
            <h1
              className="text-6xl font-bold text-emerald-900 mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Join Student Portal
            </h1>
            <p
              className="text-xl text-emerald-700 mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Register once, access all academic services
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <p className="text-emerald-700">
                  Admission applications & tracking
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <p className="text-emerald-700">
                  Course registration & enrollment
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <p className="text-emerald-700">Exam forms & hall tickets</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <p className="text-emerald-700">Digital ID card generation</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <p className="text-emerald-700">Faculty appointment booking <button onClick={()=>toast.success("Working....")}>Test</button></p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 lg:w-[40%] flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-emerald-100 p-8">
              <div className="mb-8">
                <div
                  className="text-3xl font-bold text-emerald-900 mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  STUDENT<span className="text-emerald-600">PORTAL</span>
                </div>
                <h2
                  className="text-2xl font-semibold text-gray-800"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {currentStep === 1 ? "Create Account" : "Verify & Complete"}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {currentStep === 1
                    ? "Step 1: Enter your basic details"
                    : "Step 2: Verify OTP and set password"}
                </p>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full ${
                    currentStep >= 1
                      ? "bg-emerald-500 text-white"
                      : "bg-emerald-100 text-emerald-600"
                  }`}
                >
                  {currentStep > 1 ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    "1"
                  )}
                </div>
                <div
                  className={`flex-1 h-1 ${
                    currentStep >= 2 ? "bg-emerald-500" : "bg-emerald-100"
                  }`}
                />
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full ${
                    currentStep >= 2
                      ? "bg-emerald-500 text-white"
                      : "bg-emerald-100 text-emerald-600"
                  }`}
                >
                  2
                </div>
              </div>

              {currentStep === 1 ? (
                <Form
                  form={form}
                  onFinish={handleSendOtp}
                  layout="vertical"
                  className="space-y-4"
                >
                  <Form.Item
                    name="fullName"
                    label="Full Name"
                    rules={[
                      { required: true, message: "Full name is required" },
                      { min: 3, message: "Minimum 3 characters required" },
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="John Doe"
                      disabled={isLoading}
                      className="custom-green-input"
                      autoComplete="name"
                    />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label="Email Address"
                    rules={[
                      { required: true, message: "Email is required" },
                      { type: "email", message: "Please enter a valid email" },
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="student@example.com"
                      disabled={isLoading}
                      className="custom-green-input"
                      autoComplete="email"
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      loading={isLoading}
                      className="w-full h-auto py-3 rounded-lg transition-all duration-300 border-none shadow-lg hover:shadow-xl green-gradient-btn"
                    >
                      {isLoading ? "Sending OTP..." : "Send OTP"}
                    </Button>
                  </Form.Item>

                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>
                </Form>
              ) : (
                <Form
                  onFinish={handleVerifyAndRegister}
                  layout="vertical"
                  className="space-y-4"
                >
                  <div className="p-3 bg-emerald-50 rounded-lg mb-4">
                    <p className="text-sm text-emerald-700">
                      OTP sent to:{" "}
                      <span className="font-medium">{registrationData.email}</span>
                    </p>
                  </div>

                  <Form.Item
                    name="otp"
                    label="Enter OTP"
                    rules={[
                      { required: true, message: "OTP is required" },
                      { len: 6, message: "OTP must be 6 digits" },
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="123456"
                      maxLength={6}
                      disabled={isLoading}
                      className="custom-green-input"
                    />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="Mobile Number"
                    rules={[
                      { required: true, message: "Mobile number is required" },
                    ]}
                  >
                    <div className="ant-phone-input-container">
                      <PhoneInput
                        country={"in"}
                        value={phoneNumber}
                        onChange={(value) => setPhoneNumber(`+${value}`)}
                        disabled={isLoading}
                        inputStyle={{
                          width: "100%",
                          height: "40px",
                          borderColor: "#d1fae5",
                          backgroundColor: "#f0fdf4",
                          borderRadius: "8px",
                          fontSize: "16px",
                        }}
                        buttonStyle={{
                          borderColor: "#d1fae5",
                          backgroundColor: "#f0fdf4",
                          borderTopLeftRadius: "8px",
                          borderBottomLeftRadius: "8px",
                        }}
                      />
                    </div>
                  </Form.Item>

                  <Form.Item
                    label="Select Institute"
                    required
                    rules={[
                      { required: true, message: "Institute is required" },
                    ]}
                  >
                    <AutoComplete
                      size="large"
                      options={instituteOptions}
                      value={instituteSearch}
                      onSelect={handleInstituteSelect}
                      onSearch={handleInstituteSearch}
                      placeholder="Search by name or code..."
                      disabled={isLoading}
                      className="w-full custom-green-autocomplete"
                      notFoundContent={
                        <div className="p-3 text-center text-emerald-600">
                          No institutes found
                        </div>
                      }
                    />
                    {selectedInstitute && (
                      <div className="mt-2 p-2 bg-emerald-50 rounded-lg">
                        <p className="text-xs text-emerald-600">
                          Selected: {selectedInstitute.name} ({selectedInstitute.code})
                        </p>
                      </div>
                    )}
                  </Form.Item>

                  <Form.Item
                    name="password"
                    label="Create Password"
                    rules={[
                      { required: true, message: "Password is required" },
                      { min: 8, message: "Minimum 8 characters required" },
                    ]}
                  >
                    <Input.Password
                      size="large"
                      placeholder="Minimum 8 characters"
                      disabled={isLoading}
                      className="custom-green-input"
                      autoComplete="new-password"
                    />
                  </Form.Item>

                  <Form.Item
                    name="confirmPassword"
                    label="Confirm Password"
                    dependencies={["password"]}
                    rules={[
                      { required: true, message: "Please confirm password" },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || getFieldValue("password") === value) {
                            return Promise.resolve();
                          }
                          return Promise.reject(
                            new Error("Passwords do not match")
                          );
                        },
                      }),
                    ]}
                  >
                    <Input.Password
                      size="large"
                      placeholder="Confirm your password"
                      disabled={isLoading}
                      className="custom-green-input"
                      autoComplete="new-password"
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      loading={isLoading}
                      className="w-full h-auto py-3 rounded-lg transition-all duration-300 border-none shadow-lg hover:shadow-xl green-gradient-btn"
                    >
                      {isLoading ? "Creating Account..." : "Complete Registration"}
                    </Button>
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="link"
                      onClick={() => setCurrentStep(1)}
                      disabled={isLoading}
                      className="w-full text-emerald-600 hover:text-emerald-700 font-medium py-2 h-auto transition-colors flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Step 1
                    </Button>
                  </Form.Item>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

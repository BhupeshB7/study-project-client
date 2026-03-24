import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Eye,
  EyeOff,
  GraduationCap,
  BookOpen,
  Users,
  FileText,
  Calendar,
  CreditCard,
  UserCheck,
} from "lucide-react";
import { Form, Input, Button } from "antd";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import EducationCircuit from "../../components/EducationCircuit";
import authService from "../../services/authService";
import useAuthStore from "../../store/authStore";

const LoginPage = () => {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);
  const [loginMethod, setLoginMethod] = useState("email");
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [form] = Form.useForm();
  const [forgotPasswordForm] = Form.useForm();

  const handleLogin = async (values) => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const payload =
        loginMethod === "email"
          ? { email: values.email, password: values.password }
          : { mobile: phoneNumber, password: values.password };

      const response = await authService.login(payload);

      const profileResponse = await authService.getProfile();
      setUser(profileResponse.data);

      toast.success("Login successful!");
      navigate("/admin/services");
    } catch (error) {
      const errorMessage =
        error?.message ||
        error?.response?.data?.message ||
        "Login failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (values) => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      await authService.forgotPassword({ email: values.email });
      toast.success("Password reset link sent to your email");
      setShowForgotPassword(false);
      forgotPasswordForm.resetFields();
    } catch (error) {
      const errorMessage =
        error?.message ||
        error?.response?.data?.message ||
        "Failed to send reset link";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-h-screen w-full bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #ecfdf5 100%)
          `,
          backgroundSize: "100% 100%",
        }}
      />

      <EducationCircuit />

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        <div className="hidden lg:flex lg:w-[60%] items-center justify-center p-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <GraduationCap className="w-8 h-8 text-emerald-600" />
              </div>
              <h1
                className="text-6xl font-bold text-emerald-900"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Appointment Service
              </h1>
            </div>
            <p
              className="text-xl text-emerald-700 mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              One platform for all your academic services
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white rounded-lg">
                    <FileText className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-800">Admission</h3>
                </div>
                <p className="text-sm text-emerald-600">
                  Apply for new admissions & track status
                </p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white rounded-lg">
                    <UserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-800">
                    Registration
                  </h3>
                </div>
                <p className="text-sm text-emerald-600">
                  Course registration & semester enrollment
                </p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white rounded-lg">
                    <BookOpen className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-800">Exam Forms</h3>
                </div>
                <p className="text-sm text-emerald-600">
                  Fill exam forms & view hall tickets
                </p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white rounded-lg">
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-800">ID Cards</h3>
                </div>
                <p className="text-sm text-emerald-600">
                  Generate & download digital ID cards
                </p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white rounded-lg">
                    <Calendar className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-800">
                    Appointments
                  </h3>
                </div>
                <p className="text-sm text-emerald-600">
                  Book appointments with faculty & admin
                </p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white rounded-lg">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-800">Support</h3>
                </div>
                <p className="text-sm text-emerald-600">
                  24/7 academic support & guidance
                </p>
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
                  {showForgotPassword ? "Reset Password" : "Student Login"}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {showForgotPassword
                    ? "Enter your institutional email"
                    : "Access all student services"}
                </p>
              </div>

              {!showForgotPassword ? (
                <Form
                  form={form}
                  onFinish={handleLogin}
                  layout="vertical"
                  className="space-y-5"
                >
                  <div className="flex gap-2 p-1 bg-emerald-50 rounded-lg mb-6">
                    <button
                      type="button"
                      onClick={() => setLoginMethod("email")}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                        loginMethod === "email"
                          ? "bg-white text-emerald-600 shadow-sm ring-2 ring-emerald-100"
                          : "text-emerald-600 hover:text-emerald-700 hover:bg-white/50"
                      }`}
                    >
                      Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginMethod("mobile")}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                        loginMethod === "mobile"
                          ? "bg-white text-emerald-600 shadow-sm ring-2 ring-emerald-100"
                          : "text-emerald-600 hover:text-emerald-700 hover:bg-white/50"
                      }`}
                    >
                      Mobile
                    </button>
                  </div>

                  {loginMethod === "email" ? (
                    <Form.Item
                      name="email"
                      label="Email Address"
                      rules={[
                        { required: true, message: "Email is required" },
                        {
                          type: "email",
                          message: "Please enter a valid email",
                        },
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
                  ) : (
                    <Form.Item
                      name="mobile"
                      label="Mobile Number"
                      rules={[
                        {
                          required: true,
                          message: "Mobile number is required",
                        },
                      ]}
                    >
                      <div className="ant-phone-input-container">
                        <PhoneInput
                          country={"in"}
                          value={phoneNumber}
                          onChange={setPhoneNumber}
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
                          dropdownStyle={{
                            backgroundColor: "#f0fdf4",
                            borderColor: "#d1fae5",
                          }}
                        />
                      </div>
                    </Form.Item>
                  )}

                  <Form.Item
                    name="password"
                    label="Password"
                    rules={[
                      { required: true, message: "Password is required" },
                      {
                        min: 8,
                        message: "Password must be at least 8 characters",
                      },
                    ]}
                  >
                    <Input.Password
                      size="large"
                      placeholder="Enter your password"
                      disabled={isLoading}
                      className="custom-green-input"
                      autoComplete="current-password"
                      iconRender={(visible) =>
                        visible ? (
                          <EyeOff className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Eye className="w-5 h-5 text-emerald-600" />
                        )
                      }
                    />
                  </Form.Item>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      loading={isLoading}
                      className="w-full h-auto py-3 rounded-lg transition-all duration-300 border-none shadow-lg hover:shadow-xl green-gradient-btn"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg
                            className="animate-spin h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Signing in...
                        </span>
                      ) : (
                        "Access Student Portal"
                      )}
                    </Button>
                  </Form.Item>

                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      Don't have an account?{" "}
                      <Link
                        to="/register"
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Register here
                      </Link>
                    </p>
                  </div>
                </Form>
              ) : (
                <Form
                  form={forgotPasswordForm}
                  onFinish={handleForgotPassword}
                  layout="vertical"
                  className="space-y-5"
                >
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
                      {isLoading ? "Sending..." : "Send Reset Link"}
                    </Button>
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="link"
                      onClick={() => {
                        setShowForgotPassword(false);
                        forgotPasswordForm.resetFields();
                      }}
                      className="w-full text-emerald-600 hover:text-emerald-700 font-medium py-2 h-auto transition-colors"
                    >
                      Back to Login
                    </Button>
                  </Form.Item>
                </Form>
              )}

              <div className="mt-6 pt-6 border-t border-emerald-100 text-center">
                <p className="text-sm text-emerald-600">
                  Having trouble?{" "}
                  <Link
                    to="/support"
                    className="font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
                  >
                    Contact Support
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

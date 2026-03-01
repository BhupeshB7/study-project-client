import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Lock, ArrowLeft } from "lucide-react";
import { Form, Input, Button } from "antd";
import EducationCircuit from "../../components/EducationCircuit";
import authService from "../../services/authService";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [form] = Form.useForm();
  
  const token = searchParams.get('token');

  const handleResetPassword = async (values) => {
    if (!token) {
      toast.error("Invalid reset token. Please try again.");
      return;
    }

    if (isLoading) return;

    setIsLoading(true);

    try {
      await authService.resetPassword({
        token,
        password: values.password,
      });

      toast.success("Password reset successful! You can now login with your new password.");
      navigate("/login");
    } catch (error) {
      const errorMessage = error?.message || error?.response?.data?.message || "Failed to reset password";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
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

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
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
                Reset Password
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Enter your new password
              </p>
            </div>

            <Form
              form={form}
              onFinish={handleResetPassword}
              layout="vertical"
              className="space-y-5"
            >
              <Form.Item
                name="password"
                label="New Password"
                rules={[
                  { required: true, message: "Password is required" },
                  {
                    min: 8,
                    message: "Password must be at least 8 characters",
                  },
                  {
                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
                    message: "Password must contain uppercase, lowercase, number, and special character",
                  },
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder="Enter your new password"
                  disabled={isLoading}
                  className="custom-green-input"
                  autoComplete="new-password"
                  iconRender={(visible) =>
                    visible ? (
                      <Lock className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Lock className="w-5 h-5 text-emerald-600" />
                    )
                  }
                />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                label="Confirm New Password"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "Please confirm your new password" },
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
                  placeholder="Confirm your new password"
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
                  {isLoading ? "Resetting Password..." : "Reset Password"}
                </Button>
              </Form.Item>

              <Form.Item>
                <Button
                  type="link"
                  onClick={() => navigate("/login")}
                  disabled={isLoading}
                  className="w-full text-emerald-600 hover:text-emerald-700 font-medium py-2 h-auto transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Login
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
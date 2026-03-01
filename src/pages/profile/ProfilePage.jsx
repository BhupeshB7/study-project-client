import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button, Card, Spin, Avatar, Descriptions, Tag } from "antd";
import {
  User,
  Mail,
  Phone,
  Building2,
  Shield,
  LogOut,
  Monitor,
} from "lucide-react";
import useAuthStore from "../../store/authStore";
import authService from "../../services/authService";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout: logoutStore, setUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await authService.getSessions();
        setSessions(response.data || []);
      } catch (error) {
        console.error("Failed to fetch sessions");
      } finally {
        setSessionsLoading(false);
      }
    };

    const fetchProfile = async () => {
      try {
        const response = await authService.getProfile();
        setUser(response.data);
      } catch (error) {
        logoutStore();
        navigate("/login");
      }
    };

    if (!user) {
      fetchProfile();
    }
    fetchSessions();
  }, []);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      logoutStore();
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      const errorMessage = error?.message || error?.response?.data?.message || "Logout failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogoutAll = async () => {
    setIsLoading(true);
    try {
      await authService.logoutAll();
      logoutStore();
      toast.success("Logged out from all devices");
      navigate("/login");
    } catch (error) {
      const errorMessage = error?.message || error?.response?.data?.message || "Logout failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      student: "green",
      staff: "blue",
      admin: "purple",
      system_admin: "red",
    };
    return colors[role] || "default";
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      active: "success",
      inactive: "warning",
      suspended: "error",
    };
    return colors[status] || "default";
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-white">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar
                size={100}
                src={user.profileImageUrl}
                className="bg-white text-emerald-600 text-3xl font-bold border-4 border-white/30"
              >
                {user.fullName?.charAt(0).toUpperCase()}
              </Avatar>
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{user.fullName}</h1>
                <p className="text-emerald-100 flex items-center justify-center md:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
              </div>
              <div className="md:ml-auto flex flex-col gap-2">
                <Tag color={getRoleBadgeColor(user.role)} className="px-3 py-1 text-sm capitalize">
                  {user.role?.replace("_", " ")}
                </Tag>
                <Tag color={getStatusBadgeColor(user.status)} className="px-3 py-1 text-sm capitalize">
                  {user.status}
                </Tag>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h2 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Profile Information
            </h2>
            <Descriptions
              bordered
              column={{ xs: 1, sm: 2 }}
              className="profile-descriptions"
            >
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 text-emerald-700">
                    <User className="w-4 h-4" /> Full Name
                  </span>
                }
              >
                {user.fullName}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 text-emerald-700">
                    <Mail className="w-4 h-4" /> Email
                  </span>
                }
              >
                {user.email}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 text-emerald-700">
                    <Phone className="w-4 h-4" /> Mobile
                  </span>
                }
              >
                {user.mobile || "Not provided"}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 text-emerald-700">
                    <Shield className="w-4 h-4" /> Role
                  </span>
                }
              >
                <span className="capitalize">{user.role?.replace("_", " ")}</span>
              </Descriptions.Item>
            </Descriptions>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
          <h2 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            Active Sessions
          </h2>
          {sessionsLoading ? (
            <div className="flex justify-center py-8">
              <Spin />
            </div>
          ) : sessions.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No active sessions</p>
          ) : (
            <div className="space-y-3">
              {sessions.map((session) => (
                <div
                  key={session.sessionId}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    session.isCurrent
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Monitor
                      className={`w-5 h-5 ${
                        session.isCurrent ? "text-emerald-600" : "text-gray-500"
                      }`}
                    />
                    <div>
                      <p className="font-medium text-gray-800">
                        {session.deviceType}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(session.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {session.isCurrent && (
                    <Tag color="green">Current Session</Tag>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
          <h2 className="text-xl font-semibold text-emerald-800 mb-4 flex items-center gap-2">
            <LogOut className="w-5 h-5" />
            Session Management
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="primary"
              danger
              size="large"
              loading={isLoading}
              onClick={handleLogout}
              icon={<LogOut className="w-4 h-4" />}
              className="flex items-center justify-center gap-2"
            >
              Logout from this device
            </Button>
            <Button
              type="default"
              size="large"
              loading={isLoading}
              onClick={handleLogoutAll}
              className="flex items-center justify-center gap-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
            >
              Logout from all devices
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

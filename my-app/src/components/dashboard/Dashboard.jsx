import { useMemo } from "react";
import { useUser } from "../../context/UserContext";
import InfoCard from "./cards/InfoCard";
import ActivityList from "./activities/ActivityList";
import { TrendingUp } from "lucide-react";
import { Activity } from "lucide-react";

import "./Dashboard.css";

export default function Dashboard() {
  const { currentUser } = useUser();

  const today = useMemo(() => {
    const d = new Date();
    return d.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }, []);

  const activities = [
    {
      id: 1,
      label: "Successfully logged in",
      status: "success",
      time: "Just now",
      icon: <TrendingUp color="green" />,
    },
    {
      id: 2,
      label: "Dashboard accessed",
      status: "info",
      time: "Just now",
      icon: <Activity color="blue" />,
    },
  ];

  return (
    <main className="container">
      <section className="welcome">
        <h2>Welcome back, {currentUser?.username}!</h2>
        <p className="muted">Today is {today}</p>
      </section>

      <section className="cards">
        <InfoCard
          title="Profile"
          iconClass="profile-icon"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-user-icon lucide-user"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          }
          lines={[
            {
              k: currentUser?.username,
              v: "Active user",
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style={{
                    position: "relative",
                    top: "2px",
                    marginRight: "6px",
                    color: "green",
                  }}
                  class="lucide lucide-circle-check-big w-3 h-3 text-green-500"
                >
                  <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                  <path d="m9 11 3 3L22 4"></path>
                </svg>
              ),
            },
          ]}
        />

        <InfoCard
          title="Email"
          iconClass="email-icon"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-mail-icon lucide-mail"
            >
              <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
              <rect x="2" y="4" width="20" height="16" rx="2" />
            </svg>
          }
          lines={[
            {
              k: currentUser?.email,
              v: currentUser?.verified ? "Verified account" : "Unverified",
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style={{
                    position: "relative",
                    top: "2px",
                    marginRight: "6px",
                    color: "green",
                  }}
                  class="lucide lucide-circle-check-big w-3 h-3 text-green-500"
                >
                  <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                  <path d="m9 11 3 3L22 4"></path>
                </svg>
              ),
            },
          ]}
        />

        <InfoCard
          title="Last Login"
          iconClass="calendar-icon"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-calendar-icon lucide-calendar"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
            </svg>
          }
          lines={[
            {
              k: "Today",
              v: "Session active",
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style={{
                    position: "relative",
                    top: "2px",
                    marginRight: "6px",
                    color: "blue",
                  }}
                  class="lucide lucide-clock w-3 h-3 text-blue-500"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              ),
            },
          ]}
        />
      </section>

      <section className="activity">
        <h3 className="activity-title">
          <span className="activity-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-activity h-5 w-5 text-white"
            >
              <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>
            </svg>
          </span>
          Recent Activity
        </h3>
        <p className="recent-activity">Your recent dashboard activities</p>
        <ActivityList items={activities} />
      </section>
    </main>
  );
}

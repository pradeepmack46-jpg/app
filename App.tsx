import React, { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
} from "react-native";

type Tab =
  | "Home"
  | "Tasks"
  | "Projects"
  | "Updates"
  | "Profile";

type Task = {
  id: number;
  title: string;
  project: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Complete project requirements",
    project: "Mobile App",
    completed: false,
  },
  {
    id: 2,
    title: "Submit internship report",
    project: "Documentation",
    completed: false,
  },
  {
    id: 3,
    title: "Attend mentor meeting",
    project: "Training",
    completed: true,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("Home");

  const [tasks, setTasks] =
    useState<Task[]>(initialTasks);

  const [newTask, setNewTask] = useState("");

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  const toggleTask = (id: number) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const addTask = () => {
    if (!newTask.trim()) {
      Alert.alert(
        "Validation Error",
        "Please enter a task name."
      );
      return;
    }

    const task: Task = {
      id: Date.now(),
      title: newTask.trim(),
      project: "General",
      completed: false,
    };

    setTasks((previous) => [...previous, task]);

    setNewTask("");

    Alert.alert(
      "Success",
      "New task added successfully!"
    );
  };

  const StatCard = ({
    title,
    value,
    color,
  }: {
    title: string;
    value: number;
    color: string;
  }) => (
    <View
      style={[
        styles.statCard,
        { borderLeftColor: color },
      ]}
    >
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const TaskCard = ({ task }: { task: Task }) => (
    <Pressable
      style={styles.taskCard}
      onPress={() => toggleTask(task.id)}
    >
      <View style={styles.taskRow}>
        <View
          style={[
            styles.checkCircle,
            task.completed && styles.checkedCircle,
          ]}
        >
          <Text style={styles.checkText}>
            {task.completed ? "✓" : ""}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.taskTitle,
              task.completed && styles.completedText,
            ]}
          >
            {task.title}
          </Text>

          <Text style={styles.taskProject}>
            {task.project}
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );

  const Dashboard = () => (
    <>
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeSmall}>
          WELCOME BACK!
        </Text>

        <Text style={styles.welcomeTitle}>
          Hello, Intern 👋
        </Text>

        <Text style={styles.welcomeDescription}>
          Manage your internship journey in one place.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Your Overview
      </Text>

      <View style={styles.statsGrid}>
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          color="#2563EB"
        />

        <StatCard
          title="Completed"
          value={completedCount}
          color="#16A34A"
        />

        <StatCard
          title="Pending"
          value={pendingCount}
          color="#F59E0B"
        />

        <StatCard
          title="Projects"
          value={2}
          color="#9333EA"
        />
      </View>

      <Text style={styles.sectionTitle}>
        Recent Tasks
      </Text>

      {tasks.slice(0, 3).map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}

      <Pressable
        style={styles.primaryButton}
        onPress={() => setActiveTab("Tasks")}
      >
        <Text style={styles.buttonText}>
          View All Tasks →
        </Text>
      </Pressable>
    </>
  );

  const TasksScreen = () => (
    <>
      <Text style={styles.pageTitle}>
        My Tasks
      </Text>

      <Text style={styles.pageSubtitle}>
        Track and manage your assigned work.
      </Text>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Enter a new task..."
          placeholderTextColor="#94A3B8"
          value={newTask}
          onChangeText={setNewTask}
        />

        <Pressable
          style={styles.primaryButton}
          onPress={addTask}
        >
          <Text style={styles.buttonText}>
            + Add New Task
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>
        All Tasks ({tasks.length})
      </Text>

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </>
  );

  const ProjectsScreen = () => (
    <>
      <Text style={styles.pageTitle}>
        My Projects
      </Text>

      <View style={styles.projectCard}>
        <Text style={styles.projectTag}>
          ACTIVE PROJECT
        </Text>

        <Text style={styles.projectTitle}>
          Megthiran Intern Companion
        </Text>

        <Text style={styles.projectDescription}>
          Build a cross-platform internship management
          application.
        </Text>

        <Text style={styles.progressText}>
          Project Status: In Progress
        </Text>
      </View>

      <View style={styles.projectCard}>
        <Text style={styles.projectTag}>
          TRAINING
        </Text>

        <Text style={styles.projectTitle}>
          Technical Training
        </Text>

        <Text style={styles.projectDescription}>
          Complete assigned technical activities and
          documentation.
        </Text>

        <Text style={styles.progressText}>
          Project Status: Active
        </Text>
      </View>
    </>
  );

  const UpdatesScreen = () => (
    <>
      <Text style={styles.pageTitle}>
        Announcements
      </Text>

      <View style={styles.updateCard}>
        <Text style={styles.updateTag}>
          ANNOUNCEMENT
        </Text>

        <Text style={styles.projectTitle}>
          Internship Update
        </Text>

        <Text style={styles.projectDescription}>
          Complete your assigned project requirements
          and submit your progress to your mentor.
        </Text>
      </View>

      <View style={styles.updateCard}>
        <Text style={styles.updateTag}>
          MENTOR UPDATE
        </Text>

        <Text style={styles.projectTitle}>
          Mentor Meeting
        </Text>

        <Text style={styles.projectDescription}>
          Check with your assigned mentor for the next
          project review.
        </Text>
      </View>
    </>
  );

  const ProfileScreen = () => (
    <>
      <Text style={styles.pageTitle}>
        My Profile
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.largeAvatar}>
          <Text style={styles.largeAvatarText}>
            I
          </Text>
        </View>

        <Text style={styles.profileName}>
          Demo Intern
        </Text>

        <Text style={styles.profileEmail}>
          intern@example.com
        </Text>

        <Text style={styles.role}>
          ROLE: INTERN
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          Account: Demo Account
        </Text>

        <Text style={styles.infoText}>
          Department: Development
        </Text>

        <Text style={styles.infoText}>
          Status: Active
        </Text>
      </View>
    </>
  );

  const tabs: Tab[] = [
    "Home",
    "Tasks",
    "Projects",
    "Updates",
    "Profile",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F7FB"
      />

      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>
            MEGTHIRAN
          </Text>

          <Text style={styles.subtitle}>
            INTERN COMPANION
          </Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>I</Text>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === "Home" && <Dashboard />}

        {activeTab === "Tasks" && <TasksScreen />}

        {activeTab === "Projects" && <ProjectsScreen />}

        {activeTab === "Updates" && <UpdatesScreen />}

        {activeTab === "Profile" && <ProfileScreen />}
      </ScrollView>

      <View style={styles.bottomNav}>
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            style={styles.navItem}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.navText,
                activeTab === tab && styles.activeNavText,
              ]}
            >
              {tab === "Home" ? "⌂" :
               tab === "Tasks" ? "☑" :
               tab === "Projects" ? "▣" :
               tab === "Updates" ? "◉" : "●"}
            </Text>

            <Text
              style={[
                styles.navLabel,
                activeTab === tab && styles.activeNavLabel,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  brand: {
    fontSize: 19,
    fontWeight: "900",
    color: "#172554",
    letterSpacing: 1.5,
  },

  subtitle: {
    fontSize: 10,
    color: "#64748B",
    letterSpacing: 2,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "#1D4ED8",
    fontSize: 18,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
  },

  contentContainer: {
    padding: 18,
    paddingBottom: 30,
  },

  welcomeCard: {
    backgroundColor: "#172554",
    borderRadius: 18,
    padding: 22,
    marginBottom: 22,
  },

  welcomeSmall: {
    color: "#BFDBFE",
    fontSize: 11,
    letterSpacing: 2,
  },

  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 9,
  },

  welcomeDescription: {
    color: "#DBEAFE",
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 12,
    marginBottom: 13,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    padding: 17,
    borderRadius: 13,
    borderLeftWidth: 4,
    marginBottom: 12,
  },

  statValue: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#172554",
  },

  statTitle: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 5,
  },

  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 13,
    marginBottom: 10,
  },

  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  checkCircle: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#94A3B8",
    justifyContent: "center",
    alignItems: "center",
  },

  checkedCircle: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },

  checkText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  taskTitle: {
    color: "#1E293B",
    fontSize: 14,
    fontWeight: "600",
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },

  taskProject: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 5,
  },

  arrow: {
    fontSize: 25,
    color: "#94A3B8",
  },

  primaryButton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  pageTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 8,
  },

  pageSubtitle: {
    color: "#64748B",
    marginBottom: 18,
  },

  inputCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 15,
    marginVertical: 12,
  },

  input: {
    backgroundColor: "#F1F5F9",
    borderRadius: 9,
    padding: 14,
    color: "#172554",
  },

  projectCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    marginTop: 14,
  },

  projectTag: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 10,
    letterSpacing: 1,
  },

  projectTitle: {
    color: "#172554",
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 10,
  },

  projectDescription: {
    color: "#64748B",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },

  progressText: {
    color: "#16A34A",
    fontWeight: "600",
    marginTop: 14,
    fontSize: 12,
  },

  updateCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    marginTop: 14,
  },

  updateTag: {
    color: "#9333EA",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginTop: 15,
  },

  largeAvatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
  },

  largeAvatarText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
  },

  profileName: {
    color: "#172554",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 13,
  },

  profileEmail: {
    color: "#64748B",
    marginTop: 5,
  },

  role: {
    backgroundColor: "#DBEAFE",
    color: "#1D4ED8",
    fontSize: 11,
    fontWeight: "bold",
    padding: 8,
    borderRadius: 7,
    marginTop: 12,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    marginTop: 15,
  },

  infoText: {
    color: "#334155",
    marginVertical: 7,
    fontSize: 13,
  },

  bottomNav: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },

  navItem: {
    alignItems: "center",
    flex: 1,
  },

  navText: {
    color: "#94A3B8",
    fontSize: 20,
  },

  activeNavText: {
    color: "#2563EB",
  },

  navLabel: {
    color: "#94A3B8",
    fontSize: 9,
    marginTop: 3,
  },

  activeNavLabel: {
    color: "#2563EB",
    fontWeight: "bold",
  },
});
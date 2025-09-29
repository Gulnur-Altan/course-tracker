import "./styles.css";
import { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { Input, NumericTextBox } from "@progress/kendo-react-inputs";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { DatePicker } from "@progress/kendo-react-dateinputs";
import { Dialog } from "@progress/kendo-react-dialogs";
import { TabStrip, TabStripTab } from "@progress/kendo-react-layout";
import { ProgressBar } from "@progress/kendo-react-progressbars";
import { Loader } from "@progress/kendo-react-indicators";
import { Chart, ChartSeries, ChartSeriesItem, ChartTitle } from "@progress/kendo-react-charts";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import "@progress/kendo-theme-default/dist/all.css";
import { Notification } from "@progress/kendo-react-notification";

const App = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);

  const [courses, setCourses] = useState([
    { id: 1, name: "React Basics", category: "Frontend", progress: 40 },
    { id: 2, name: "Cloud Computing 101", category: "DevOps", progress: 70 },
    { id: 3, name: "Rust Programming", category: "Systems", progress: 20 },
    { id: 4, name: "AI with Python", category: "AI/ML", progress: 55 },
    { id: 5, name: "Blockchain Fundamentals", category: "Blockchain", progress: 80 },
    { id: 6, name: "Node.js Advanced", category: "Backend", progress: 30 },
  ]);

  const [newCourse, setNewCourse] = useState({
    name: "",
    category: "",
    progress: 0,
    startDate: new Date(),
  });

  const [showNotification, setShowNotification] = useState(false);

  const categories = ["Frontend", "Backend", "DevOps", "AI/ML", "Blockchain"];

  const addCourse = () => {
    if (!newCourse.name || !newCourse.category) return;
    const nextId = courses.length + 1;
    setCourses([...courses, { id: nextId, ...newCourse }]);
    setOpenDialog(false);
    setNewCourse({ name: "", category: "", progress: 0, startDate: new Date() });

    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="app-container">
      <h1>📚 Personal Course Tracker</h1>
      <p>Track your learning journey with Course Tracker!</p>

      {/* Add Course Button */}
      <Button themeColor="primary" onClick={() => setOpenDialog(true)}>
        ➕ Add New Course
      </Button>

      {/* Add Course Dialog */}
      {openDialog && (
        <Dialog title="Add Course" onClose={() => setOpenDialog(false)}>
          <div className="dialog-input">
            <Input
              placeholder="Course Name"
              value={newCourse.name}
              onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
            />
          </div>
          <div className="dialog-input">
            <DropDownList
              data={categories}
              value={newCourse.category}
              onChange={(e) => setNewCourse({ ...newCourse, category: e.value })}
              placeholder="Select Category"
            />
          </div>
          <div className="dialog-input">
            <NumericTextBox
              placeholder="Progress %"
              value={newCourse.progress}
              onChange={(e) => setNewCourse({ ...newCourse, progress: e.value })}
            />
          </div>
          <div className="dialog-input">
            <DatePicker
              value={newCourse.startDate}
              onChange={(e) => setNewCourse({ ...newCourse, startDate: e.value })}
            />
          </div>
          <Button themeColor="success" onClick={addCourse}>
            Save
          </Button>
        </Dialog>
      )}

      {/* Tabs */}
      <TabStrip
        selected={selectedTab}
        onSelect={(e) => setSelectedTab(e.selected)}
        className="tabs"
      >
        {/* Courses Tab */}
        <TabStripTab title="Courses">
          <Grid data={courses} style={{ marginTop: 20 }}>
            <GridColumn field="id" title="ID" width="50px" />
            <GridColumn field="name" title="Course Name" />
            <GridColumn field="category" title="Category" />
            <GridColumn field="progress" title="Progress (%)" />
          </Grid>

          {/* Card view */}
          <div className="course-cards">
            {courses.map((c) => (
              <div key={c.id} className="course-card">
                <h3>{c.name}</h3>
                <p>{c.category}</p>
                <ProgressBar value={c.progress} />
              </div>
            ))}
          </div>
        </TabStripTab>

        {/* Statistics Tab */}
        <TabStripTab title="Statistics">
          <Chart style={{ height: 300 }}>
            <ChartTitle text="Course Progress Overview" />
            <ChartSeries>
              <ChartSeriesItem
                type="column"
                data={courses.map((c) => c.progress)}
                name="Progress %"
              />
            </ChartSeries>
          </Chart>
        </TabStripTab>
      </TabStrip>

      {/* Loader Example */}
      <div className="loader-area">
        <Loader type="infinite-spinner" />
        <p>Loading new course data...</p>
      </div>

      {/* Notification */}
      <div className={`notification-wrapper ${showNotification ? "show" : ""}`}>
        {showNotification && (
          <Notification
            type={{ style: "success", icon: true }}
            closable
            onClose={() => setShowNotification(false)}
          >
            🎉 New course added successfully!
          </Notification>
        )}
      </div>
    </div>
  );
};

export default App;

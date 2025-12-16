# KPI & Analytics Strategy (Internal Owner's Guide)

This document outlines the technical and strategic architecture of the AI Lab Mind platform's analytics and Key Performance Indicator (KPI) system.

---

## 1. Core Philosophy: Context is Everything

The platform's analytics are not static. They are designed to be dynamic, contextual, and insightful, adapting automatically to deliver the most relevant information to the right person. This is achieved through three core pillars.

### Pillar 1: Role-Based Filtering

The entire dashboard's structure pivots on the user's role, which is sourced from our `AuthContext`. The main `Dashboard.tsx` component acts as a router, rendering a specific view based on `user.role`:

-   **`AdminDashboard` (`role: 'admin'`):** Renders a "helicopter view" of the entire business. It aggregates data across all users.
-   **`SalesDashboard` (`role: 'sales'`):** Focuses on team performance. It aggregates data for users under this manager's hierarchy (future feature) or all 'user' roles for now.
-   **`UserDashboard` (`role: 'user'`):** Highly filtered view showing only the data relevant to the logged-in user.

### Pillar 2: Data Source Aggregation

KPIs are calculated from various data sources within the platform.

-   **Primary Source (CRM):** The `MOCK_LEADS_DATA` array in `data/mock.ts` is the current heart of our sales analytics. We use the following fields for calculations:
    -   `value`: Aggregated for **Revenue** metrics.
    -   `status`: Used to calculate **Conversion Rates** (e.g., percentage of leads that reach `closed`).
    -   `createdAt` & `closedAt`: Used for time-based analysis like **Sales Cycle Duration** and **Monthly Performance Comparisons**.

-   **Secondary Sources (Other Modules):** While not fully implemented, the architecture is ready to pull data from other modules:
    -   `HelpDesk.tsx` data (`MOCK_TICKETS_DATA`) can be used for support KPIs (e.g., "Average Resolution Time").
    -   `Calendar.tsx` data can provide "Activity" KPIs (e.g., "Demos Booked").

-   **Platform Interaction Logs (Conceptual):** The "Module Usage" chart in the `AdminDashboard` is conceptual. In a production environment, this data would come from analytics events logged when a user interacts with a specific module, not from the CRM data itself.

### Pillar 3: Business Goal Alignment

We don't display data for its own sake. Each metric is chosen to answer a critical business question relevant to the user's role:
-   `Total Revenue` answers: "Are we making money?" (Admin)
-   `Team Conversion Rate` answers: "Is my team's sales process efficient?" (Sales Manager)
-   `My Monthly Sales` answers: "Am I hitting my personal quota?" (User)

---

## 2. The Intelligent Layer: AI-Assisted KPI Definition

This is our key differentiator. We help users define and understand their KPIs.

### The AI Sales Consultant (`SalesConsultantView.tsx`)

The initial questionnaire is a powerful, abstracted KPI definition tool. It translates a qualitative business "pain point" into a measurable objective.

-   **Mechanism:** The user selects a `challenge` (e.g., `challenge_losing_leads`).
-   **Logic:** The platform recommends agents whose primary function addresses this challenge.
-   **Result:** The implicit KPI to track becomes the one that measures the solution to their problem (e.g., for `losing_leads`, the key metric to watch after implementation is **Conversion Rate**). We connect the problem to the measurement of the solution.

### The Data Analyst Agent (`DataAnalystAgent.tsx`)

This feature provides ongoing KPI support.

-   **Mechanism:** The `AdminDashboard` passes a snapshot of its current metrics (`dashboardData` prop) to the `DataAnalystAgent` component.
-   **Logic:** The component initializes a Gemini chat session with a specialized system prompt that provides the JSON data as context and frames the AI as a data analyst.
-   **Result:** The user can have a natural language conversation about their existing KPIs, helping them derive insights without needing to be a data expert. This is a powerful tool for user engagement and demonstrating the value of the data.

---

## 3. Future Roadmap & Scalability

-   **Custom KPI Builder:** A future UI where users can create their own `StatCard`.
    -   **Frontend:** A modal interface to select a data source (`Leads`), an aggregation (`SUM`), a field (`value`), and filters (`status` = 'closed').
    -   **Backend:** This configuration would be saved and translated into a dynamic Firestore query. For performance, a Firebase Function could run periodically to pre-aggregate these custom KPIs.

-   **Proactive AI Insights:** A backend service that periodically analyzes KPI trends. If it detects a significant pattern (e.g., "Sales Cycle Duration has decreased by 20% since you started using the Sales Script module"), it could generate a notification, proactively demonstrating the platform's ROI.
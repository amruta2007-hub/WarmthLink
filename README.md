# WarmthLink ❄️

### Connecting Winter Donations with People Who Need Them.

WarmthLink is a winter donation management platform designed to help NGOs organise available winter essentials, manage community requirements and match donations with people who need them.

Instead of managing donations and requests separately, WarmthLink brings these activities together in one organised dashboard.

## 🌟 The Problem

During winter, many communities need essential items such as blankets, sweaters and warm clothing.

However, NGOs can face challenges such as:

- Managing donations from different sources.
- Keeping track of available inventory.
- Understanding community requirements.
- Identifying which donations can fulfil specific needs.
- Tracking donation allocations and distribution progress.

## 💡 Our Solution

WarmthLink provides a centralised platform where NGOs can manage winter donations and community requests.

Its rule-based matching engine compares available inventory with community requirements and suggests suitable donation allocations.

This helps NGOs organise resources and identify remaining unmet needs.

## ✨ Key Features

### 1. NGO Dashboard
- Overview of donation and request activity.
- Dashboard statistics.
- Easy navigation between management sections.

### 2. Donation Management
- Add winter essentials.
- Manage donation quantities and categories.
- Search and filter donations.
- View available inventory.

### 3. Community Request Management
- Register community requirements.
- Specify required items and quantities.
- Set request priority.
- View and filter requests.

### 4. Smart Donation Matching
- Match donations with requests based on item category.
- Consider available inventory.
- Prioritise requests by urgency.
- Suggest partial and complete matches.
- Identify unfulfilled quantities.
- Prevent over-allocation.

### 5. Allocation & Distribution Tracking
- View confirmed allocations.
- Track allocation quantities.
- Update distribution statuses.
- Monitor pending, in-progress and distributed allocations.

### 6. Impact Reports
- View donation statistics.
- Analyse community requests.
- Monitor available, allocated and distributed inventory.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| CSS | UI design and styling |
| localStorage | Browser-based data persistence |

## AWS Deployment

WarmthLink is deployed using Amazon S3 Static Website Hosting.

- AWS Service: Amazon S3
- Region: Asia Pacific (Mumbai)
- Live Demo: http://warmthlink-demo-2026.s3-website.ap-south-1.amazonaws.com/

## ⚙️ How It Works

1. NGOs add available winter donations.
2. NGOs enter community requirements.
3. The matching engine compares donations and requests.
4. Suitable donation quantities are suggested.
5. NGOs allocate available donations.
6. Distribution progress is updated.
7. Dashboard reports reflect the current prototype data.

## 🧪 Example Matching Scenario

Suppose an NGO has 50 available blankets.

Two communities submit requests:

| Community | Required Blankets |
|---|---:|
| Community A | 30 |
| Community B | 25 |

The matching engine suggests:

| Community | Suggested Allocation |
|---|---:|
| Community A | 30 |
| Community B | 20 |
| Remaining unmet need | 5 |

This demonstrates how available donations can be distributed across multiple community requirements without exceeding available stock.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the frontend directory:

```bash
cd WarmthLink/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

## 🔒 Current Prototype Limitations

WarmthLink is currently a frontend hackathon prototype.

- Data is stored in browser localStorage.
- Login and NGO access are simulated.
- There is no production backend or database.
- There is no real multi-NGO authentication or data isolation.
- Donation matching uses rule-based logic, not an external AI model.
- Distribution statuses are manually updated and do not verify physical delivery.

These features can be extended through a secure backend and authentication system in a future version.

## 🎯 Project Goal

Our goal is to make winter donation management more organised, transparent and efficient by connecting available resources with community requirements.

**Because every blanket, sweater and winter essential can make a difference.**

---

Made with ❤️ for communities that need warmth.
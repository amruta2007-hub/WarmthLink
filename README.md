# WarmthLink ❄️

**Connecting Winter Donations with People Who Need Them.**

WarmthLink is a winter donation management platform designed to help NGOs organise winter essentials, manage community requests, and match available donations with people who need them.

## 🌐 Live Demo

**[Visit WarmthLink](http://warmthlink-demo-2026.s3-website.ap-south-1.amazonaws.com/)**

**[GitHub Repository](https://github.com/amruta2007-hub/WarmthLink)**

## 🎯 Problem Statement

During winter, many people need essential items such as blankets, sweaters, jackets, and warm clothing. At the same time, NGOs receive donations but may struggle to organise inventory, track requests, and distribute available resources efficiently.

WarmthLink aims to make this process more organised through a simple digital platform.

## 💡 Our Solution

WarmthLink provides an NGO-focused dashboard to manage winter donations and community requests in one place.

### Key Features

- **Donation Management:** Add, view, search, filter, and manage donated winter essentials.
- **Community Requests:** Record requests for winter essentials and manage their priority.
- **Smart Matching:** A rule-based matching system connects available donations with requests based on item categories and priority.
- **Allocation Tracking:** Track allocations through Pending, In Progress, and Distributed statuses.
- **Impact Dashboard:** View donation, request, and allocation statistics.
- **Data Persistence:** Save prototype data in browser localStorage.
- **Responsive Interface:** A clean, dark-themed interface with a winter-inspired visual design.

## ⚙️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Amazon S3 | Static website hosting |
| Browser localStorage | Prototype data persistence |

## ☁️ AWS Integration

WarmthLink is deployed using **Amazon S3 Static Website Hosting**.

- AWS Service: Amazon S3
- AWS Region: Asia Pacific (Mumbai) – ap-south-1
- Hosting: S3 Static Website Hosting
- [Open Live AWS Deployment](http://warmthlink-demo-2026.s3-website.ap-south-1.amazonaws.com/)

The React production build is uploaded to an S3 bucket and served through its static website endpoint.

## 🖥️ Run Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/amruta2007-hub/WarmthLink.git
```

2. Navigate to the project directory:

```bash
cd WarmthLink
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

## 🔄 How It Works

1. NGOs add available winter donations.
2. Community requests are recorded with item categories and priority.
3. The matching engine compares available donations with requests.
4. Matching results help organise possible allocations.
5. NGOs can track allocation progress.
6. Dashboard reports display the current prototype data.

## ⚠️ Current Limitations

- This is a hackathon prototype.
- Login and NGO access are simulated.
- Data is stored locally in the browser using localStorage.
- There is no central backend database or real-time synchronisation.
- Matching is rule-based, not powered by machine learning.
- Actual physical delivery and beneficiary verification are not handled by the application.

## 🚀 Future Improvements

- Backend and central database integration.
- Secure authentication and separate NGO accounts.
- Location-based donation matching.
- Real-time inventory updates.
- Verified distribution tracking.
- Notifications for new donations and requests.

## 🛠️ Built With

WarmthLink was developed as part of **AWS Winter Hacks 2026**.

Development assistance tools:
- Antigravity
- GitHub Copilot
- ChatGPT

## ❤️ Our Vision

We believe that every winter donation can make a difference.

WarmthLink aims to connect available resources with genuine needs and make winter donation management more organised, accessible, and efficient.

**Together, let's make winter warmer.** ❄️
# ML Dashboard

## Overview
The ML Dashboard is a web application designed to visualize machine learning statistics and alerts. It integrates with a ClickHouse database to fetch and display relevant data, providing users with an interactive interface to monitor and analyze machine learning metrics.

## Features
- **Real-time Statistics**: Displays various machine learning statistics fetched from the ClickHouse database.
- **Alerts System**: Shows alerts related to the machine learning models, helping users to quickly identify issues.
- **Chat Interface**: Includes a chat menu for users to interact with a language model, allowing for queries and discussions about the data.
- **User-friendly Design**: The dashboard is designed with a modern aesthetic, featuring transparency effects and an intuitive layout.

## Project Structure
```
ml-dashboard
├── src
│   ├── index.html          # Main HTML document for the dashboard
│   ├── styles
│   │   └── dashboard.css   # CSS styles for the dashboard
│   ├── scripts
│   │   └── dashboard.js    # JavaScript functionality for the dashboard
│   └── components
│       ├── chat.html       # HTML structure for the chat interface
│       ├── alerts.html     # HTML structure for displaying alerts
│       └── stats.html      # HTML structure for displaying ML statistics
├── package.json            # Configuration file for npm
└── README.md               # Documentation for the project
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd ml-dashboard
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
To start the dashboard, open `src/index.html` in your web browser. The dashboard will display the machine learning statistics, alerts, and provide a chat interface for user interaction.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.
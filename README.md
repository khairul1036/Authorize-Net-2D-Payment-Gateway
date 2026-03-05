<div>

<h1>💳 Authorize.Net 2D Payment Gateway Integration</h1>

<p>
A <strong>2D Payment Gateway Integration</strong> using <strong>Authorize.Net</strong> with a 
<strong>React.js frontend</strong> and <strong>Node.js backend</strong>.
This project demonstrates how to securely process card payments using the 
<strong>Authorize.Net API</strong> in a modern web application.
</p>

<hr>

<h2>🚀 Features</h2>

<ul>
<li>Secure Card Payment Processing</li>
<li>Authorize.Net API Integration</li>
<li>Sandbox Environment Testing</li>
<li>React.js Modern UI</li>
<li>Node.js Backend Payment Processing</li>
<li>Environment Variable Configuration</li>
<li>Clean and Scalable Project Structure</li>
</ul>

<hr>

<h2>📂 Project Structure</h2>

<pre>
project-root
│
├── frontend/        # React.js client application
│
├── server/          # Node.js backend API
│   ├── .env
│   └── server.js
│
└── README.md
</pre>

<hr>

<h2>⚙️ Environment Variables</h2>

<p>Create a <code>.env</code> file inside the <strong>/server</strong> directory.</p>

<pre>
PORT=5000

AUTH_NET_API_LOGIN_ID=your_api_login_id
AUTH_NET_TRANSACTION_KEY=your_transaction_key

AUTH_NET_ENVIRONMENT=SANDBOX
</pre>

<h3>🔎 Variable Explanation</h3>

<table border="1" cellpadding="8">
<tr>
<th>Variable</th>
<th>Description</th>
</tr>

<tr>
<td>PORT</td>
<td>Backend server port</td>
</tr>

<tr>
<td>AUTH_NET_API_LOGIN_ID</td>
<td>Authorize.Net API Login ID</td>
</tr>

<tr>
<td>AUTH_NET_TRANSACTION_KEY</td>
<td>Authorize.Net Transaction Key</td>
</tr>

<tr>
<td>AUTH_NET_ENVIRONMENT</td>
<td>Payment environment (SANDBOX / PRODUCTION)</td>
</tr>

</table>

<hr>

<h2>🔑 Authorize.Net Login</h2>

<p>Authorize.Net Sandbox Login:</p>

<p>
<a href="https://logintest.authorize.net" target="_blank">
https://logintest.authorize.net
</a>
</p>

<p>From the dashboard collect:</p>

<ul>
<li><strong>API Login ID</strong></li>
<li><strong>Transaction Key</strong></li>
</ul>

<p>Add them into your <code>.env</code> file.</p>

<hr>

<h2>💳 Card Testing Guide</h2>

<p>Official testing documentation:</p>

<p>
<a href="https://developer.authorize.net/hello_world/testing_guide.html" target="_blank">
https://developer.authorize.net/hello_world/testing_guide.html
</a>
</p>

<p>Example Test Card:</p>

<pre>
Card Number: 4111111111111111
Expiry Date: Any Future Date
CVV: Any 3 Digits
</pre>

<hr>

<h2>📚 API Documentation</h2>

<p>
<a href="https://developer.authorize.net/api/reference/index.html" target="_blank">
Authorize.Net API Documentation
</a>
</p>

<hr>

<h2>🖥 Installation & Setup</h2>

<h3>1️⃣ Clone Repository</h3>

<pre>
git clone https://github.com/khairul1036/Authorize-Net-2D-Payment-Gateway.git
cd Authorize-Net-2D-Payment-Gateway
</pre>

<h3>2️⃣ Install Frontend</h3>

<pre>
cd frontend
npm install
npm start
</pre>

<p>Frontend runs at:</p>

<pre>
http://localhost:3000
</pre>

<h3>3️⃣ Install Backend</h3>

<pre>
cd server
npm install
node server.js
</pre>

<p>Backend runs at:</p>

<pre>
http://localhost:5000
</pre>

<hr>

<h2>🔄 Payment Flow</h2>

<ol>
<li>User enters card details in the payment form.</li>
<li>React frontend sends payment request to the Node.js backend.</li>
<li>Backend processes the transaction using Authorize.Net API.</li>
<li>Authorize.Net processes the payment.</li>
<li>Transaction response is returned to the frontend.</li>
</ol>

<hr>

<h2>🎥 Payment Demo Video</h2>

<p>Add your demonstration video link here:</p>

<p>
<a href="#">https://your-demo-video-link.com</a>
</p>

<hr>

<h2>🖼️ UI Screenshot</h2>

<p>Add your UI screenshot here:</p>

<pre>
&lt;img src="./screenshots/payment-ui.png" alt="Payment UI Screenshot" width="800"&gt;
</pre>

<hr>

<h2>🛠 Tech Stack</h2>

<h3>Frontend</h3>

<ul>
<li>React.js</li>
<li>Axios</li>
<li>CSS / Tailwind</li>
</ul>

<h3>Backend</h3>

<ul>
<li>Node.js</li>
<li>Express.js</li>
<li>Authorize.Net Node SDK</li>
<li>dotenv</li>
</ul>

<hr>

<h2>🔒 Security Notes</h2>

<ul>
<li>Never expose API credentials in the frontend.</li>
<li>Always store sensitive data in environment variables.</li>
<li>Use HTTPS in production.</li>
</ul>

<hr>

<h2>👨‍💻 Author</h2>

<p>Developed by <strong>Your Name</strong></p>

<hr>

<h2>📜 License</h2>

<p>This project is licensed under the <strong>MIT License</strong>.</p>

</div>

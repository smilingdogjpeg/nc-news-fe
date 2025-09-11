<h1>NC News Frontend</h1>

A news aggregation site built to practice full-stack development fundamentals.  Developed using a Node.js framework, using TTD - with testing implemented using Jest and Supertest.  The project includes a RESTful backend API with database integration and a responsive frontend interface.  This practice project is currently unfinished and I intend to add features, as well as improve upon the UI and accessability. </br>
Backend repository: https://github.com/smilingdogjpeg/nc-news

<h2>Front-End Features</h2>
<ul>
  <li>View a list of all articles, sorted by most recently added</li>
  <li>View indiviual articles on their own page</li>
  <li>Upvote and downvote both articles and comments</li>
  <li>View all comments on an article</li>
  <li>Add comments</li>
  <li>Delete your comments</li>
</ul>

<h2>Tech Stack</h2>
<ul>
  <li><strong>Frontend: React, CSS, HTML, Lighthouse</strong></li>
  <li><strong>Backend: Node.js, Express, PostgreSQL</strong></li>
</ul>

<h2>Prerequisites</h2>
<ul>
<li>Node.js v24.1.0 or higher</li>
</ul>
<h2>API Endpoints</h2>

|Endpoint	|Description|
|:----------- |:----------|
|GET /api/topics|	Fetch all topics|
|GET /api/articles|	Fetch all articles|
|GET /api/articles/article_id|	Fetch article by topic|
|PATCH /api/articles/article_id|	Amends votes for an article|
|POST /api/articles/article_id/comments|	Add a comment to an article|

<h2>To run locally...</h2>

<ol>
<li>Clone the repository</li>
<li>Install dependencies</li>
<li>Create environment variables</li>
<li>Run the setup script to create the databases using "npm run setup-dbs"</li>
<li>Seed the databases </li>

</ol>

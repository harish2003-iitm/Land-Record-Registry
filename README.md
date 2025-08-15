## User Manual-
### Dependencies-
npm install these first<br>
<ul>
<li>
react app
</li>
<li>
ethers
</li>
<li>
Mongoose
</li>
<li>
express
</li>
<li>
react-router-dom
</li>
</ul>

### Frontend -
<ul>
<li>
  Create my-react-app
</li>
<li>
  In the "src" create "All-components" and "All-css" folder. refer - ![image](https://user-images.githubusercontent.com/104694870/208521708-7b4cf6ca-d5cb-4633-9af4-38f434505bbe.png)
</li>
<li>
  in "All-components" create "Registration.js" folder and "mainpage.js" and "Address.js" files there. refer - ![image](https://user-images.githubusercontent.com/104694870/208522191-bc2e86be-7e3c-49a2-b3cc-b0903a0abf58.png)
</li>
<li>
  in app.js Create a Route of Address as "/RegisterWallet". refer this code - 
  ![image](https://user-images.githubusercontent.com/104694870/208513367-b2077ef0-aada-433c-9164-8dbe839a3f9c.png)
</li>
<li>
import css files from "All-css" in "app.js"
</li>
</ul>

### Frontend(ethers) - 
<ul>
<li>
  add ethers.js file in the "src/All-components" folder.
</li>
<li>
  in "Address.js" i have used a function {getAddress} from "ethers.js". therefore folloe the folder structure properly.
</li>
</ul>

### Backend-
<ul>
<li>
  Create a backend folder just inside the React-app
</li>
<li>
  paste expresssetup.js and mongoosesetup.js in that folder. refer - ![image](https://user-images.githubusercontent.com/104694870/208519169-64544e20-6a42-4d7a-a2a2-75cb63208b4a.png)
</li>
<li>
  for starting the backend server. type { node Backend/Expresssetup.js } in the 2nd terminal.
</li>
<li>
</li>
</ul>



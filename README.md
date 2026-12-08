# A5
## Authors
Names: [Kailyn Whang]

Emails: [kmwhang@uci.edu]

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Ionic and Angular



2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
npm install @ionic/storage-angular // for storage
npm install @angular/cdk // for drag and drop


3. How long, in hours, did it take you to complete this assignment?

12 hours



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

coolors.co
emojicombos.com
example queries:
- how to implement drag and drop with ionic
- how to populate a point system between multiple pages
- how to format digital shop with angular


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
None


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

I created a calming color theme using the app coolors.co, used the font Fredoka as it is playful and legible, and have consistent and clear sections and borders. Stickers are seperated with boxes with outlines. The bottom nav bar is distinct.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
The bottom nav bar is on every page and allows the user to move between pages. The point system is also the same on each page.


9. pages.
I have 3 pages that include a todo list, a sticker shop, and a sticker book.



10. interactive feature(s).
Users can add tasks on the todo list, check them off, and delete tasks. Users gain 10 points per task.



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

There is persistant storage using Ionic Storage to store data about points, which stickers are purchased, and the order of the stickers arranged in the sticker book. The persistent storage allows this data to be saved when closing and reopening the program and while switching in between pages after purchasing a new sticker. This meanginfully impacts the user experience as the user gets to save progression of their stickerbook completition and can save their points.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

This design implements user experience principles well. The app has good feedback when the user does something in the app. For example, popups will populate when a user purchases or cannot purchase a sticker and the task completition bar increases when a task is checked off. The app is consistent in design throughout the 3 pages. Instructions for what to do are present in many different sections, favoring recogniction over recall. Users also have freedom to navigate between all three pages as they please with the nav bar.

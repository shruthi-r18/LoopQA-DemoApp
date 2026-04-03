class dashboardPage {
  constructor(page) {
        this.page = page;

        //  Login Page Locators 
        this.usernameInput = 'input#username';
        this.passwordInput = 'input#password';
        this.signinButton = 'button:has-text("Sign in")';  

        //  Project Board Locators 
        this.projectButton = (project) => `h2.font-medium:has-text("${project}")`;
        this.headerText = 'h1.text-xl.font-semibold.text-gray-900';

        // Column Locators 
        this.columnContainer = page.locator('div.flex.flex-col.p-4');
        this.columnTitle     = page.locator('h2');

        //  Task Card Locators 
        this.taskCards    = page.locator('div.bg-white.rounded-lg');
        this.taskTitle    = page.locator('h3');       
        this.tagItem      = page.locator('span');
   } 
  async navigateToApp() {
        await this.page.goto('/');
        await this.page.waitForLoadState('networkidle');
        return this.page.url();
  }

  // Method to perform login and return the page title after login
  async loginToApp(username, password) {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.signinButton);
        await this.page.waitForLoadState('networkidle');
        return this.page.title();
  }

  // Method to navigate to a specific project board and return the header text
  async navigateTo(project){
        await this.page.click(this.projectButton(project));
        await this.page.waitForLoadState('networkidle');

        return await this.page.locator(this.headerText).textContent();
    }

    // Method to verify the presence of a task in a specific column
    async verifyTaskInColumn(taskName, columnName) {
        const column = this.columnContainer.filter({
        has: this.columnTitle.filter({ hasText: columnName })
        });
        const allTaskNames = await column.locator('h3').allTextContents();
        console.log(`Tasks in "${columnName}":`, allTaskNames);
        if( allTaskNames.includes(taskName)){
            console.log(`✅ Task found: "${taskName}" in column "${columnName}"`);
            return true;    
        }else{
            console.log(`❌ Task missing: "${taskName}" in column "${columnName}"`);
            return false;
        }   
   }

   // Method to verify the tags associated with a specific task
   async verifyTags(taskName, expectedTags) {
        const card = this.taskCards.filter({
        has: this.taskTitle.filter({ hasText: taskName })
        });
        const allTags = await card.locator('span').allTextContents();
        console.log(`Tags on "${taskName}":`, allTags);
        
        const matchedTags = [];

        for (const tag of expectedTags) {
            if (allTags.includes(tag)) {
                matchedTags.push(tag); // add to list if found
                console.log(`✅ Tag found: "${tag}"`);
            } else {
                console.log(`❌ Tag missing: "${tag}"`);
            }
        }

        // Return true only if matched list equals expected list
        return matchedTags;
    }

}

export default dashboardPage;
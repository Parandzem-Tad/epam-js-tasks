Feature: EPAM Website UI Tests

Background:
Given I open the EPAM home page

Scenario: Verify Home page title and logo
Then the page title should contain "EPAM"
And the header logo should be displayed

Scenario Outline: Search for different keywords on EPAM website
When I search for "<Keyword>" in the header
Then the current URL should contain "/search"

Examples:

  | Keyword    |
  | Automation |
  | Testing    |
  | JavaScript |
Scenario: Navigate to Careers page
When I click on the "Careers" link in the header
Then the current URL should contain "/careers"
And the main content should be displayed

Scenario: Navigate to About page
When I click on the "About" link in the header
Then the current URL should contain "/about"
And the main content should be displayed

Scenario: Open language selector menu
When I open the language selector menu
Then the language selector panel should be displayed
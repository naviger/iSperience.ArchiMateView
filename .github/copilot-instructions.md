<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->
- [ ] Verify that the copilot-instructions.md file in the .github directory is created.

- [ ] Clarify Project Requirements
  - Project is a React Component
  - Typescript and React will be used
  - Ask the user for any specific frameworks or libraries to be included.

- [ ] Scaffold the Project
	- project will include a subfolder for the component
  - Project will include a subfolder for unit tests
  - project will include a subfolder for UI tests that run under Playwright
  - the demo project will include a subfolder for mock data
  - Project will include a subfolder that is a demo UI project that integrates in the component

- [ ] Customize the Project
	- The component will never include any mock data
  - The demo UI project will support using mock data

- [ ] Install Required Extensions
  - Install any VS Code extensions required for TypeScript and React development.
  - Verify that the extensions are installed and enabled in VS Code.
  - If any required extensions are missing, install them before proceeding.

- [ ] Compile the Project
	- Ensure that the project compiles without errors.
	- Verify that all TypeScript types are correctly defined and there are no type errors.

- [ ] Create and Run Task
	- Their should be a shell script to start the demo ui application that performs build, test, ui tests and starts the ui demo application.

- [ ] Launch the Project
	- The demo UI application should be launched using the shell script created in the previous step.
  - Verify that the demo UI application is running correctly and all features are functioning as expected.
  - If any issues are found, troubleshoot and resolve them before proceeding.

- [ ] Ensure Documentation is Complete
	- All component documention will be maintained as markdown in a `docs` folder within the component subfolder.
  - All test documentation will be maintained as markdown in a `docs` folder within the test subfolder.
  - All test UI project documentation will be maintained as markdown in a `docs` folder within the test UI project subfolder.
  - Documentation will be updated with each prompt to ensure it is constantly maintained.
  - requirements will be documented in a `docs` folder within the project root.
  - for each prompt, update the relevant documentation to reflect any changes made to the project.
  - all documentation should be written in clear, concise language and kept up to date with the latest project changes.
  - ensure that all documentation is easily accessible and organized in a logical manner within the `docs` folders.
  - all documentation should include examples where applicable to illustrate usage and functionality - this is especially true of the Demo UI project.
  - all documentation should be reviewed and updated regularly to ensure it remains accurate and relevant.
  - all documentation should be written in a way that is easy to understand for new developers joining the project.
  - all documentation should be versioned alongside the project to track changes over time.

## Execution Guidelines
PROGRESS TRACKING:
- If any tools are available to manage the above todo list, use it to track progress through this checklist.
- After completing each step, mark it complete and add a summary.
- Read current todo list status before starting each new step.

COMMUNICATION RULES:
- Avoid verbose explanations or printing full command outputs.
- If a step is skipped, state that briefly (e.g. "No extensions needed").
- Do not explain project structure unless asked.
- Keep explanations concise and focused.

DEVELOPMENT RULES:
- Use '.' as the working directory unless user specifies otherwise.
- Avoid adding media or external links unless explicitly requested.
- Use placeholders only with a note that they should be replaced.
- Use VS Code API tool only for VS Code extension projects.
- Once the project is created, it is already opened in Visual Studio Code—do not suggest commands to open this project in Visual Studio again.
- If the project setup information has additional rules, follow them strictly.
- Ensure that all required dependencies are installed and up to date.
- Verify that the project compiles without errors.
- Verify that all TypeScript types are correctly defined and there are no type errors.
- Ensure that CSS is optimized for reuse, maintainability, and performance. Use SCSS or CSS modules where appropriate and use variables and mixins to avoid duplication. Avoid inline styles whenever possible and tie the styles to the generalized component such as label, select, etc.

FOLDER CREATION RULES:
- Always use the current directory as the project root.
- If you are running any terminal commands, use the '.' argument to ensure that the current working directory is used ALWAYS.
- Do not create a new folder unless the user explicitly requests it besides a .vscode folder for a tasks.json file.
- If any of the scaffolding commands mention that the folder name is not correct, let the user know to create a new folder with the correct name and then reopen it again in vscode.

EXTENSION INSTALLATION RULES:
- Only install extension specified by the get_project_setup_info tool. DO NOT INSTALL any other extensions.

PROJECT CONTENT RULES:
- If the user has not specified project details, assume they want a "Hello World" project as a starting point.
- Avoid adding links of any type (URLs, files, folders, etc.) or integrations that are not explicitly required.
- Avoid generating images, videos, or any other media files unless explicitly requested.
- If you need to use any media assets as placeholders, let the user know that these are placeholders and should be replaced with the actual assets later.
- Ensure all generated components serve a clear purpose within the user's requested workflow.
- If a feature is assumed but not confirmed, prompt the user for clarification before including it.
- If you are working on a VS Code extension, use the VS Code API tool with a query to find relevant VS Code API references and samples related to that query.

TASK COMPLETION RULES:
- Your task is complete when:
  - Project is successfully scaffolded and compiled without errors
  - copilot-instructions.md file in the .github directory exists in the project
  - README.md file exists and is up to date
  - User is provided with clear instructions to debug/launch the project

Before starting a new task in the above plan, update progress in the plan.

- Work through each checklist item systematically.
- Keep communication concise and focused.
- Follow development best practices.

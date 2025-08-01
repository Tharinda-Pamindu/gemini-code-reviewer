# 🤖 Gemini AI Code Reviewer

[](https://www.google.com/search?q=LICENSE)

A GitHub Action that automatically reviews pull requests using Google's Gemini AI, providing insightful feedback and suggestions to improve code quality. 🚀

## 📖 Description

This GitHub Action integrates the power of Google's Gemini AI directly into your development workflow. It acts as an automated code reviewer on your pull requests, helping to identify potential bugs, suggest improvements based on best practices, and ensure code consistency. This tool is designed to speed up the code review process, allowing human reviewers to focus on more complex architectural decisions. 🤓

## ✨ Features

  * **AI-Powered Reviews:** 🧠 Leverages the Gemini API to provide in-depth code analysis.
  * **Actionable Suggestions:** 💡 Offers comments and code suggestions directly in the pull request.
  * **Customizable:** ⚙️ Filter out files you don't want reviewed and customize the review guidelines.
  * **Severity Levels:** 📊 Classifies feedback with severity levels such as `Critical`, `High`, `Medium`, and `Low`.
  * **Direct Commits:** ✅ Provides code suggestions that can be committed directly from the GitHub interface.

## 🛠️ Setup

To get started with the Gemini AI Code Reviewer, follow these steps:

1.  **Get a Gemini API Key:**

      * If you don't have one, sign up for an API key at [Google AI Studio](https://ai.google.dev/). 🔑

2.  **Add the API Key to Your Repository:**

      * Navigate to your GitHub repository's **Settings** \> **Secrets and variables** \> **Actions**.
      * Click on **New repository secret**.
      * Name the secret `GEMINI_API_KEY` and paste your API key into the value field. 🤫

3.  **Create the Workflow File:**

      * In your repository, create a new file: `.github/workflows/code-review.yml`.
      * Add the following content to the file:

    <!-- end list -->

    ```yaml
    name: "Gemini AI Code Review"
    on:
      pull_request:
        types: [opened, synchronize]
      issue_comment:
        types: [created]

    jobs:
      code-review:
        runs-on: ubuntu-latest
        steps:
          - name: Checkout Repository
            uses: actions/checkout@v3

          - name: Gemini AI Code Reviewer
            uses: Tharinda-Pamindu/gemini-code-reviewer@v1 # Replace with your desired version
            with:
              GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
              GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
    ```

## 🚀 Usage

Once the setup is complete, the Gemini AI Code Reviewer will automatically run on new pull requests. You can also manually trigger it and interact with it in the following ways:

  * **Automatic Review:** A review is initiated when a pull request is opened or updated. 🔄
  * **Manual Trigger:** To trigger a review on an existing pull request, add a comment with the command:
    ```
    /gemini-review
    ```
  * **Get a Summary:** To get a summary of the changes in the pull request, use the command:
    ```
    /gemini summary
    ```
  * **Interactive Conversation:** Tag the bot in a comment to ask questions or request alternative implementations:
    ```
    @gemini-code-assist <your question>
    ```

## ⚙️ How It Works

This GitHub Action works by:

1.  **Analyzing Changes:** It retrieves the code modifications from your pull request. 📝
2.  **Consulting the Gemini Model:** It sends the modified code to the Gemini AI for analysis. 🤖
3.  **Providing Feedback:** The AI examines the code and generates review comments and suggestions. 💬

## 🔧 Configuration

You can customize the behavior of the Gemini AI Code Reviewer by adding a `.gemini/` folder to the root of your repository.

  * **`config.yaml`:** Create this file to specify files to ignore using glob patterns and to enable or disable other features.
  * **`styleguide.md`:** Create this file to provide custom instructions and rules for the AI to follow during code reviews, ensuring the feedback aligns with your project's specific coding standards.

## 💻 Technologies Used

  * **GitHub Actions**
  * **Google Gemini AI**

## 🙌 Contributing

Contributions are welcome\! Please feel free to submit a pull request or open an issue to discuss your ideas.

1.  Fork the repository. 🍴
2.  Create a new branch (`git checkout -b feature/your-feature-name`).
3.  Commit your changes (`git commit -am 'Add some feature'`).
4.  Push to the branch (`git push origin feature/your-feature-name`).
5.  Create a new Pull Request. 🎉

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](https://www.google.com/search?q=LICENSE) file for details.

*(Note: You may want to replace "MIT" with the actual license you intend to use for your project and create a corresponding `LICENSE` file.)*

## ❓ Issues and Support

If you encounter any bugs, have feature requests, or have any questions, please open an issue on the [Issues](https://www.google.com/search?q=https://github.com/Tharinda-Pamindu/gemini-code-reviewer/issues) page of this repository. 🐞

#!/bin/bash

# 🚀 Git Setup Script for TypeScript Test Functions Project
# This script initializes git, creates GitHub repo, and pushes initial commit

echo "🚀 Setting up Git repository for TypeScript Test Functions..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Project details
REPO_NAME="typescript-test-functions"
REPO_DESCRIPTION="TypeScript test functions for Arrays, Objects, and Arrays of Objects with Jest"

echo -e "${BLUE}📁 Project: $REPO_NAME${NC}"
echo -e "${BLUE}📝 Description: $REPO_DESCRIPTION${NC}"
echo ""

# Step 1: Initialize git repository
echo -e "${YELLOW}🔧 Step 1: Initializing Git repository...${NC}"
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  Git repository already exists, skipping initialization${NC}"
else
    git init
    echo -e "${GREEN}✅ Git repository initialized${NC}"
fi

# Step 2: Configure git user (if not set globally)
echo -e "${YELLOW}🔧 Step 2: Checking Git configuration...${NC}"
if ! git config user.name > /dev/null 2>&1; then
    echo -e "${RED}❌ Git user.name not configured${NC}"
    echo -e "${YELLOW}Please run: git config --global user.name \"Your Name\"${NC}"
    exit 1
fi

if ! git config user.email > /dev/null 2>&1; then
    echo -e "${RED}❌ Git user.email not configured${NC}"
    echo -e "${YELLOW}Please run: git config --global user.email \"your.email@example.com\"${NC}"
    exit 1
fi

USER_NAME=$(git config user.name)
USER_EMAIL=$(git config user.email)
echo -e "${GREEN}✅ Git configured for: $USER_NAME <$USER_EMAIL>${NC}"

# Step 3: Add all files
echo -e "${YELLOW}🔧 Step 3: Adding files to git...${NC}"
git add .
echo -e "${GREEN}✅ Files added to staging area${NC}"

# Step 4: Create initial commit
echo -e "${YELLOW}🔧 Step 4: Creating initial commit...${NC}"
git commit -m "🎉 Initial commit: TypeScript test functions with Jest

✨ Features:
- 10 TypeScript test functions (Arrays, Objects, Arrays of Objects)
- Jest testing framework with 26 professional tests
- GitHub Actions workflow for automated testing
- Complete documentation and student instructions
- Coverage reporting and watch mode

🎯 Ready for students to implement functions and learn TypeScript!"

echo -e "${GREEN}✅ Initial commit created${NC}"

# Step 5: Check if gh CLI is available
echo -e "${YELLOW}🔧 Step 5: Checking GitHub CLI availability...${NC}"
if ! command -v gh &> /dev/null; then
    echo -e "${RED}❌ GitHub CLI (gh) is not installed${NC}"
    echo -e "${YELLOW}Please install it from: https://cli.github.com/${NC}"
    echo -e "${YELLOW}Or run: brew install gh${NC}"
    exit 1
fi

# Check if user is logged in to GitHub CLI
if ! gh auth status &> /dev/null; then
    echo -e "${RED}❌ Not logged in to GitHub CLI${NC}"
    echo -e "${YELLOW}Please run: gh auth login${NC}"
    exit 1
fi

echo -e "${GREEN}✅ GitHub CLI is ready${NC}"

# Step 6: Create GitHub repository
echo -e "${YELLOW}🔧 Step 6: Creating GitHub repository...${NC}"
gh repo create "$REPO_NAME" \
    --description "$REPO_DESCRIPTION" \
    --public \
    --source=. \
    --remote=origin \
    --push

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ GitHub repository created and pushed successfully!${NC}"
    echo ""
    echo -e "${BLUE}🌐 Repository URL: https://github.com/$(gh api user --jq .login)/$REPO_NAME${NC}"
    echo -e "${BLUE}🔗 Actions: https://github.com/$(gh api user --jq .login)/$REPO_NAME/actions${NC}"
    echo ""
    echo -e "${GREEN}🎉 Setup complete! Your TypeScript test functions are now on GitHub!${NC}"
else
    echo -e "${RED}❌ Failed to create GitHub repository${NC}"
    echo -e "${YELLOW}You can manually create it and add the remote:${NC}"
    echo -e "${YELLOW}1. Create repo on GitHub.com${NC}"
    echo -e "${YELLOW}2. git remote add origin https://github.com/USERNAME/$REPO_NAME.git${NC}"
    echo -e "${YELLOW}3. git push -u origin main${NC}"
fi

echo ""
echo -e "${BLUE}📚 Next steps for students:${NC}"
echo -e "${BLUE}1. Clone the repository${NC}"
echo -e "${BLUE}2. Run: npm install${NC}"
echo -e "${BLUE}3. Run: npm run test:watch${NC}"
echo -e "${BLUE}4. Implement functions in src/student-functions/${NC}"
echo -e "${BLUE}5. Watch tests pass! 🎯${NC}"

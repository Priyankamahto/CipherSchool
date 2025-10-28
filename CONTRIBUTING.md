# Contributing to CipherStudio

Thank you for considering contributing to CipherStudio! This document provides guidelines for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/cipherstudio.git`
3. Create a branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Commit: `git commit -m "Add your feature"`
6. Push: `git push origin feature/your-feature`
7. Open a Pull Request

## Development Setup

### Frontend
```bash
cd frontend
npm install
npm start
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure .env file
npm start
```

## Coding Standards

### JavaScript/React
- Use ES6+ features
- Follow React best practices
- Use functional components with hooks
- Add comments for complex logic
- Keep components small and focused

### CSS
- Use semantic class names
- Follow BEM naming convention where appropriate
- Responsive design first
- Support both themes (dark/light)

### Git
- Write clear commit messages
- Keep commits focused
- Reference issues in commits
- Don't commit sensitive data

## Pull Request Process

1. Update README.md if needed
2. Add tests for new features
3. Ensure all existing tests pass
4. Update documentation
5. Request review

## Feature Guidelines

### Adding Features
- Follow existing code patterns
- Maintain backward compatibility
- Consider performance implications
- Update documentation

### Bug Fixes
- Include steps to reproduce
- Add tests to prevent regressions
- Verify fix works across browsers

## Code of Conduct

- Be respectful
- Welcome newcomers
- Provide constructive feedback
- Focus on what's best for the project

## Questions?

Open an issue with the `question` label for general inquiries.


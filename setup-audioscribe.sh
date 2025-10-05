#!/bin/bash

# AudioScribe Folder Structure Generator
# This script creates the complete folder structure for the AudioScribe app

echo "🚀 Creating AudioScribe folder structure..."

# Create root directory
# mkdir -p audioscribe
# cd audioscribe

# Create app directory structure
echo "📁 Creating app directories..."
mkdir -p app/components/ui
mkdir -p app/components/layout
mkdir -p app/components/features
mkdir -p app/components/icons
mkdir -p app/routes/api
mkdir -p app/styles
mkdir -p app/utils
mkdir -p app/hooks
mkdir -p app/types
mkdir -p app/services
mkdir -p public/sounds

# Create UI component files
echo "🎨 Creating UI component files..."
touch app/components/ui/Button.tsx
touch app/components/ui/Card.tsx
touch app/components/ui/Input.tsx
touch app/components/ui/Toggle.tsx

# Create layout component files
echo "📐 Creating layout component files..."
touch app/components/layout/Header.tsx
touch app/components/layout/Navigation.tsx
touch app/components/layout/Footer.tsx

# Create feature component files
echo "⚡ Creating feature component files..."
touch app/components/features/AudioUploader.tsx
touch app/components/features/AudioRecorder.tsx
touch app/components/features/ModeSelector.tsx
touch app/components/features/ResultsPanel.tsx
touch app/components/features/ProcessingLoader.tsx

# Create icon files
echo "🎭 Creating icon files..."
touch app/components/icons/Logo.tsx

# Create route files
echo "🛣️  Creating route files..."
touch app/routes/_index.tsx
touch app/routes/dashboard.tsx
touch app/routes/history.tsx
touch app/routes/settings.tsx

# Create API route files
echo "🔌 Creating API route files..."
touch app/routes/api/transcribe.ts
touch app/routes/api/translate.ts
touch app/routes/api/summarize.ts

# Create style files
echo "💅 Creating style files..."
touch app/styles/app.css
touch app/styles/tailwind.css

# Create utility files
echo "🔧 Creating utility files..."
touch app/utils/audioProcessing.ts
touch app/utils/formatters.ts
touch app/utils/validators.ts

# Create hook files
echo "🪝 Creating hook files..."
touch app/hooks/useAudioRecorder.ts
touch app/hooks/useFileUpload.ts
touch app/hooks/useProcessing.ts

# Create type files
echo "📝 Creating type files..."
touch app/types/audio.ts
touch app/types/result.ts
touch app/types/api.ts

# Create service files
echo "🛠️  Creating service files..."
touch app/services/api.ts
touch app/services/storage.ts
touch app/services/analytics.ts

# Create entry files
echo "🚪 Creating entry files..."
touch app/entry.client.tsx
touch app/entry.server.tsx
touch app/root.tsx

# Create public files
echo "🌐 Creating public files..."
touch public/favicon.ico
touch public/logo.svg
touch public/sounds/notification.mp3

# Create config and root files
echo "⚙️  Creating configuration files..."
touch .env
touch .env.example
touch .gitignore
touch package.json
touch remix.config.js
touch tailwind.config.js
touch tsconfig.json
touch README.md

# Add content to .gitignore
echo "📄 Populating .gitignore..."
cat > .gitignore << 'EOF'
node_modules

/.cache
/build
.env

.DS_Store
EOF

# Add content to .env.example
echo "📄 Populating .env.example..."
cat > .env.example << 'EOF'
# API Configuration
API_BASE_URL=https://api.example.com
API_KEY=your_api_key_here

# Feature Flags
ENABLE_TRANSLATION=true
ENABLE_SUMMARY=true
ENABLE_RECORDING=true

# File Upload
MAX_FILE_SIZE=50000000
ALLOWED_AUDIO_FORMATS=audio/mp3,audio/wav,audio/m4a,audio/ogg

# Analytics (optional)
ANALYTICS_ID=your_analytics_id
EOF

# Add content to package.json
echo "📄 Populating package.json..."
cat > package.json << 'EOF'
{
  "name": "audioscribe",
  "private": true,
  "sideEffects": false,
  "type": "module",
  "scripts": {
    "build": "remix vite:build",
    "dev": "remix vite:dev",
    "start": "remix-serve ./build/server/index.js",
    "typecheck": "tsc"
  },
  "dependencies": {
    "@remix-run/node": "^2.8.0",
    "@remix-run/react": "^2.8.0",
    "@remix-run/serve": "^2.8.0",
    "isbot": "^4.1.0",
    "lucide-react": "^0.263.1",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@remix-run/dev": "^2.8.0",
    "@types/react": "^18.2.20",
    "@types/react-dom": "^18.2.7",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.1.6",
    "vite": "^5.1.0",
    "vite-tsconfig-paths": "^4.2.1"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
EOF

# Add content to remix.config.js
echo "📄 Populating remix.config.js..."
cat > remix.config.js << 'EOF'
/** @type {import('@remix-run/dev').AppConfig} */
export default {
  ignoredRouteFiles: ["**/.*"],
  tailwind: true,
  postcss: true,
  serverModuleFormat: "esm",
};
EOF

# Add content to tailwind.config.js
echo "📄 Populating tailwind.config.js..."
cat > tailwind.config.js << 'EOF'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
      },
      animation: {
        'in': 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
EOF

# Add content to tsconfig.json
echo "📄 Populating tsconfig.json..."
cat > tsconfig.json << 'EOF'
{
  "include": ["**/*.ts", "**/*.tsx"],
  "compilerOptions": {
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "isolatedModules": true,
    "esModuleInterop": true,
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "target": "ES2022",
    "strict": true,
    "allowJs": true,
    "forceConsistentCasingInFileNames": true,
    "baseUrl": ".",
    "paths": {
      "~/*": ["./app/*"]
    },
    "skipLibCheck": true,
    "noEmit": true
  }
}
EOF

# Add content to README.md
echo "📄 Populating README.md..."
cat > README.md << 'EOF'
# AudioScribe

AI-Powered Audio Transcription App

## Features

- 🎙️ Audio Recording
- 📤 File Upload (Drag & Drop)
- 📝 Transcription
- 🌐 Translation
- 📊 Summarization

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Tech Stack

- Remix
- React
- TypeScript
- Tailwind CSS
- Lucide Icons

## Environment Variables

Copy `.env.example` to `.env` and update with your configuration.

## License

MIT
EOF

# Add content to app/styles/tailwind.css
echo "📄 Populating tailwind.css..."
cat > app/styles/tailwind.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;
EOF

echo "✅ Folder structure created successfully!"
echo ""
echo "📂 Project structure:"
tree -L 3 -I 'node_modules' || find . -type d -not -path '*/\.*' | sed 's|[^/]*/|  |g'
echo ""
echo "🎉 Next steps:"
echo "   1. cd audioscribe"
echo "   2. npm install"
echo "   3. npm run dev"
echo ""
echo "Happy coding! 🚀"
const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\ASUS\\.gemini\\antigravity-ide\\brain\\54882627-976d-4ac5-8b55-e7e83d94500c';
const destImagesDir = path.join(__dirname, 'public', 'images');
const destPublicDir = path.join(__dirname, 'public');
const destAppDir = path.join(__dirname, 'app');

// Make sure target directories exist
if (!fs.existsSync(destImagesDir)) {
  fs.mkdirSync(destImagesDir, { recursive: true });
}

const map = {
  'ai_chat_1780315963759.png': 'ai_chat.png',
  'home_screen_1780315978721.png': 'home_screen.png',
  'voice_assistant_1780315997373.png': 'voice_assistant.png',
  'ocr_panel_1780316022809.png': 'ocr_panel.png',
  'automation_dashboard_1780316041167.png': 'automation_dashboard.png',
  'founder_avatar_1780316057273.png': 'founder_avatar.png'
};

// Copy mockups
Object.entries(map).forEach(([srcName, destName]) => {
  const srcPath = path.join(srcDir, srcName);
  const destPath = path.join(destImagesDir, destName);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`✅ Copied mockup: ${destName}`);
  } else {
    console.warn(`⚠️ Mockup source not found: ${srcName}`);
  }
});

// Copy og-banner
const ogSrc = path.join(srcDir, 'og_banner_1780307884730.png');
const ogDest = path.join(destPublicDir, 'og-image.png');
if (fs.existsSync(ogSrc)) {
  fs.copyFileSync(ogSrc, ogDest);
  console.log('✅ Copied og-image.png');
}

// Generate favicon and app/icon.png from Aaradhya_Ai_Logo.png
const logoSrc = path.join(destImagesDir, 'Aaradhya_Ai_Logo.png');
if (fs.existsSync(logoSrc)) {
  fs.copyFileSync(logoSrc, path.join(destPublicDir, 'favicon.ico'));
  fs.copyFileSync(logoSrc, path.join(destAppDir, 'icon.png'));
  console.log('✅ Generated favicon.ico and app/icon.png');
} else {
  console.error('❌ Logo source not found at ' + logoSrc);
}
console.log('🎉 Asset copying and setup completed!');

# AARADHYA AI Website — Setup Script
# Run this script ONCE after cloning the project to copy the AI-generated images
# Usage: Right-click this file → "Run with PowerShell"

$base = "C:\Users\ASUS\.gemini\antigravity-ide\brain\54882627-976d-4ac5-8b55-e7e83d94500c"
$pub  = "$PSScriptRoot\public\images"

New-Item -ItemType Directory -Force -Path $pub | Out-Null

$map = @{
  "ai_chat_1780315963759.png"              = "ai_chat.png"
  "home_screen_1780315978721.png"          = "home_screen.png"
  "voice_assistant_1780315997373.png"      = "voice_assistant.png"
  "ocr_panel_1780316022809.png"            = "ocr_panel.png"
  "automation_dashboard_1780316041167.png" = "automation_dashboard.png"
  "founder_avatar_1780316057273.png"       = "founder_avatar.png"
}

$ogSrc = "og_banner_1780307884730.png"

foreach ($src in $map.Keys) {
  $srcPath = "$base\$src"
  $dstPath = "$pub\$($map[$src])"
  if (Test-Path $srcPath) {
    Copy-Item $srcPath $dstPath -Force
    Write-Host "✅ Copied: $($map[$src])"
  } else {
    Write-Host "⚠️  Not found: $src (you can replace manually in public\images\)"
  }
}

$ogPath = "$base\$ogSrc"
if (Test-Path $ogPath) {
  Copy-Item $ogPath "$PSScriptRoot\public\og-image.png" -Force
  Write-Host "✅ Copied: og-image.png"
}

Write-Host "`n🎉 Done! Now run: npm install && npm run dev"

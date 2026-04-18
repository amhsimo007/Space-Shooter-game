# Space Shooter - Android Game

A classic arcade space shooter game built with HTML5 Canvas and optimized for Android devices. Ready for Play Store publishing!

## Features

- **Touch Controls**: Smooth drag-to-move gameplay optimized for mobile
- **Auto-Fire**: Continuous shooting for non-stop arcade action
- **Progressive Difficulty**: Game gets harder as you progress
- **Score System**: Track your high scores and compete
- **Lives System**: 3 lives with heart indicators
- **Smooth Performance**: Optimized for 60 FPS on all Android devices
- **Responsive Design**: Works on all screen sizes

## Screenshots

*Add screenshots of your game here*

## Quick Start

### For Web Testing
```bash
# Start local server
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

### For Android Development
```bash
# Install dependencies
npm install

# Add Android platform (if not already added)
cordova platform add android

# Build debug APK
cordova build android

# Build release APK for Play Store
cordova build android --release
```

## Play Store Publishing

This project is **ready for Play Store publishing**:

- **AAB File**: `platforms/android/app/build/outputs/bundle/release/app-release.aab`
- **Package ID**: `com.spaceshooter.game`
- **Version**: 1.0.0
- **Target SDK**: 36 (Android 14)
- **Minimum SDK**: 21 (Android 5.0)

### Publishing Steps:
1. Upload the AAB file to Google Play Console
2. Fill in store listing information
3. Add screenshots and feature graphic
4. Submit for review

## Project Structure

```
space-shooter-app/
|-- www/                          # Web assets
|   |-- index.html               # Main game HTML
|   |-- game.js                  # Game logic
|   |-- css/                     # Stylesheets
|   |-- js/                      # JavaScript files
|   |-- img/                     # Images
|-- res/                          # Android resources
|   |-- icons/android/           # App icons
|   |-- screens/android/         # Splash screens
|-- platforms/                    # Cordova platform files
|-- config.xml                   # Cordova configuration
|-- build.json                   # Build configuration
|-- package.json                 # Node.js dependencies
|-- ANDROID_READY.md             # Android build status
|-- PLAY_STORE_GUIDE.md          # Publishing guide
```

## Game Controls

- **Touch and drag** to move your spaceship
- **Auto-fire** - your ship shoots automatically
- Avoid enemy ships and survive as long as possible
- Destroy enemies to earn points

## Technical Details

- **Framework**: HTML5 Canvas, CSS3, JavaScript
- **Build Tool**: Apache Cordova
- **Graphics**: Canvas 2D API with particle effects
- **Audio**: Web Audio API (ready for sound effects)
- **Performance**: Optimized rendering and collision detection

## Development

### Adding Features
- Edit `www/game.js` for game logic
- Update `www/index.html` for UI changes
- Modify `config.xml` for Android settings

### Testing
- Test in browser with local server
- Use Android emulator or physical device
- Check performance on different screen sizes

## Requirements

- **Node.js** and npm
- **Cordova** (`npm install -g cordova`)
- **Android Studio** and Android SDK
- **Java JDK** (for building)

## License

MIT License - Feel free to use and modify for your own projects.

## Support

For issues or questions:
1. Check the [Play Store Guide](PLAY_STORE_GUIDE.md)
2. Review [Android Build Status](ANDROID_READY.md)
3. Create an issue in this repository

---

**Ready to publish on Google Play Store!** Upload the AAB file and start your game distribution journey.

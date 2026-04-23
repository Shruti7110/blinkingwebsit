# 👁️ Blink Reminder

A simple yet effective web app that reminds you to blink at regular intervals to protect your eye health during long screen sessions.

## Features

- ⏱️ **Customizable Intervals**: Set reminder intervals from 1 to 120 minutes
- 🔊 **Audio Reminders**: Uses browser's text-to-speech to say "Reminder to blink"
- 🔔 **Browser Notifications**: Visual notifications even when tab is not active
- 🎨 **Beautiful UI**: Clean, calming design focused on eye health
- 📱 **Responsive**: Works on desktop, tablet, and mobile devices
- 🌐 **Background Operation**: Continues running even when tab is not focused

## How It Works

1. Set your desired reminder interval (default: 15 minutes)
2. Click "Start Reminders"
3. The app will:
   - Speak "Reminder to blink" using your device's audio
   - Show a browser notification
   - Display a gentle screen flash
   - Count down to the next reminder

## Deployment to Vercel

### Quick Deploy

The easiest way to deploy this app is using Vercel:

1. **Install Vercel CLI** (if you haven't already):
   ```bash
   npm install -g vercel
   ```

2. **Deploy the app**:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? (default or custom name)
   - In which directory is your code? **./** (current directory)
   - Want to override settings? **N**

4. Your app will be deployed and you'll get a URL like: `https://your-app.vercel.app`

### Deploy via GitHub

1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect the configuration
6. Click "Deploy"

## Browser Permissions

For the best experience, allow:
- **Notifications**: To get reminders when the tab is not active
- **Sound**: To hear the audio reminders

## Usage Tips

- **Recommended interval**: 15-20 minutes for optimal eye health
- **Keep the tab open**: While the app works in the background, keeping the browser tab open ensures reliable reminders
- **Desktop notifications**: Make sure to allow notifications when prompted
- **Multiple devices**: You can run the app on multiple devices simultaneously

## Technical Details

- **No backend required**: Pure client-side JavaScript
- **No dependencies**: Vanilla HTML, CSS, and JavaScript
- **Browser APIs used**:
  - Web Speech API (Text-to-Speech)
  - Notifications API
  - Page Visibility API
  - setInterval for timing

## Browser Compatibility

Works on all modern browsers that support:
- Web Speech API (Chrome, Edge, Safari, Firefox)
- Notifications API (all major browsers)

## Local Development

Simply open `index.html` in your browser, or use a local server:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Why Blink Reminders?

When focusing on screens, we blink 66% less than normal, leading to:
- Dry eyes
- Eye strain
- Reduced productivity
- Long-term vision issues

Regular blink reminders help maintain eye moisture and reduce strain!

## License

Free to use and modify for personal or commercial projects.

---

Made with 💙 for your eye health

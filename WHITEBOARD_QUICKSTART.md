# Quick Start: Whiteboard Feature

## 🚀 Get Started in 30 Seconds

### For End Users

#### Access Solution Board

1. **Login** to Impact Platform
2. Click **"Solution Board"** in navigation
3. **Start drawing!** Or click "Share Link" to collaborate
4. Share URL with others - they can edit simultaneously

#### Access Project Board

1. Go to any **Project**
2. Find **"Collaboration"** section
3. Toggle to **"Team Whiteboard (WBO)"**
4. Click **"Share Link"** and send to teammates
5. Everyone draws together in real-time

---

### For Developers

#### View the Code

```bash
# Main components
src/components/Whiteboard.tsx      # Project whiteboards
src/components/SolutionBoard.tsx   # Platform-wide board
src/config/content.config.ts       # Configuration
```

#### Change WBO Server

Edit `src/config/content.config.ts`:

```typescript
collaboration: {
  wboServerUrl: "https://your-server.com"; // Self-hosted WBO
}
```

#### Deploy

```bash
npm run build     # Creates production build
npm run dev       # Test locally
```

---

## 📋 What Each Whiteboard Does

| Feature        | Solution Board           | Project Boards             |
| -------------- | ------------------------ | -------------------------- |
| **Purpose**    | Platform-wide brainstorm | Project-specific collab    |
| **Users**      | Everyone                 | Project team               |
| **Room ID**    | Fixed (same for all)     | Generated per project      |
| **Local Mode** | No                       | Yes                        |
| **Team Mode**  | Yes (only)               | Yes                        |
| **Share Link** | Click "Share Link"       | In Team mode, "Share Link" |
| **Access**     | Direct from nav          | Via project collaboration  |

---

## 🎨 Drawing Tips

### Team Whiteboard Mode (WBO)

- **Color Selection**: Click colors in toolbar
- **Eraser**: Click eraser tool
- **Clear All**: Clear the board
- **Multiple Users**: Draw simultaneously, see live updates
- **Export**: Screenshot or save HTML

### Local Drawing Mode

- **Color**: Click color picker
- **Brush Size**: Adjust 1-20px
- **Download**: Export as PNG
- **Clear**: Remove all content
- **Share**: Export and share manually

---

## 🔗 URL Format

```
https://wbo.ophir.dev/?lang=en#roomId
```

**Example:**

```
https://wbo.ophir.dev/?lang=en#impact-platform-main
https://wbo.ophir.dev/?lang=en#impact-1-12345abcd
```

**Share tip:** Copy-paste entire URL in messaging, email, or chat

---

## ❓ Common Questions

**Q: Do users need to login?**
A: No! Anyone with the link can access the whiteboard.

**Q: Can I change WBO to my own server?**
A: Yes! Update the URL in `content.config.ts`.

**Q: Is data permanent?**
A: Yes, until manually cleared. Use for trusted teams only.

**Q: Works on mobile?**
A: Yes! Responsive design works on all devices.

**Q: Can I export the board?**
A: Yes! Use browser's built-in screenshot or fullscreen export.

**Q: Multiple projects use same board?**
A: No, each project gets unique ID stored locally.

---

## 🔗 Links

- **WBO Online**: https://wbo.ophir.dev
- **Self-Host**: https://github.com/lovasoa/whitebophir
- **Full Guide**: See `WHITEBOARD_GUIDE.md`
- **Components**: `src/components/Whiteboard.tsx` and `SolutionBoard.tsx`

---

## 🎯 Next Steps

1. ✅ **Test Solution Board**

   - Login → Click "Solution Board" → Draw

2. ✅ **Test Project Board**

   - Navigate to project → Collaboration → Team Whiteboard

3. ✅ **Share a Link**

   - Click "Share Link" → Copy → Paste to friend/colleague

4. ✅ **Collaborate**

   - Both users draw on same board → See updates in real-time

5. ✅ **Self-Host (Optional)**
   - Deploy WBO server
   - Update `wboServerUrl` in config
   - Deploy Impact Platform

---

**That's it! You're ready to whiteboard! 🎉**

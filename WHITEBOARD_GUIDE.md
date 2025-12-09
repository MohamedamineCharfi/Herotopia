# Whiteboard & Collaboration Feature Guide

## Overview

Your Impact Platform now includes powerful **whiteboard collaboration** powered by **WBO (Web-Based Operating System)**. Users can work together in real-time to brainstorm, sketch diagrams, and solve problems collaboratively.

## Features

### 1. **Solution Board** 🎯

- **Platform-wide collaboration space**
- All users can access and contribute
- Real-time drawing with multiple users
- No registration required
- Permanent shared space

**Access:** Navigate to **"Solution Board"** in the main navigation

**URL:** `/solution-board`

### 2. **Project Whiteboards** 📊

- **Dedicated whiteboard per project**
- Team members working on a project can collaborate
- Easy sharing with teammates
- Two modes:
  - **Local Drawing Mode**: Simple drawing tools (color, brush size)
  - **Team Whiteboard Mode (WBO)**: Real-time collaborative whiteboard

**Access:** Go to any project → **"Collaboration"** tab → **"Team Whiteboard (WBO)"**

## How to Use

### Solution Board

1. **Click "Solution Board"** in the navigation menu
2. **View the Information Section**:
   - About This Board
   - How to Use
   - Tips & Best Practices
3. **Share the Link**:
   - Click "Share Link"
   - Copy the URL
   - Share with teammates
4. **Start Drawing**:
   - Use the embedded whiteboard
   - Click "Open Fullscreen" for full-screen mode
   - Everyone drawing simultaneously can see changes in real-time

### Project Whiteboards

1. **Navigate to a project** in the Projects section
2. **Find the Collaboration section**
3. **Toggle between modes**:
   - 📝 **Local Drawing**: Quick sketches (stored locally)
   - 🤝 **Team Whiteboard (WBO)**: Real-time collaboration
4. **Share Team Board**:
   - Click "Share Link"
   - Copy the generated URL
   - Send to teammates
5. **Collaborate**:
   - Multiple people can draw simultaneously
   - Changes sync in real-time
   - No login required for team members

## Configuration

### Adding/Changing WBO Server

If you want to use a self-hosted WBO server instead of wbo.ophir.dev:

**File:** `src/config/content.config.ts`

```typescript
collaboration: {
  solutionBoardId: 'impact-platform-main',
  enableTeamBoards: true,
  wboServerUrl: 'https://your-wbo-server.com', // Change this URL
  shareableLinks: true,
  autoSaveInterval: 30000,
}
```

### Room IDs

- **Solution Board**: Fixed ID `impact-platform-main` (same for everyone)
- **Project Boards**: Auto-generated per project, stored in browser localStorage

## Technical Details

### WBO Integration

- **Service**: Whiteboard Online (https://wbo.ophir.dev)
- **Type**: Embedded iframe
- **Features**:
  - Real-time synchronization
  - No login required
  - Persistent (until cleared)
  - Cross-browser compatible
  - Mobile-friendly

### Local Drawing (Canvas)

- **Technology**: HTML5 Canvas API
- **Features**:
  - Adjustable brush color
  - Variable brush size (1-20px)
  - Download as PNG
  - Local storage only

### Components

1. **SolutionBoard.tsx** (`src/components/SolutionBoard.tsx`)

   - Platform-wide whiteboard
   - Info cards and sharing UI
   - Full-screen mode support

2. **Whiteboard.tsx** (`src/components/Whiteboard.tsx`)
   - Project-specific whiteboard
   - Dual mode (local + WBO)
   - Share link generation
   - Room management

## Workflow Examples

### Example 1: Team Brainstorming

1. Create a project
2. Go to Collaboration → Team Whiteboard (WBO)
3. Click "Share Link"
4. Copy and send URL to teammates
5. Everyone draws and collaborates in real-time
6. Click "Open Fullscreen" for full-screen drawing

### Example 2: Solution-wide Problem Solving

1. Click "Solution Board" in navigation
2. Share the board URL with all platform users
3. Everyone contributes ideas/diagrams
4. Discuss and iterate together
5. Use screenshots to document final ideas

### Example 3: Quick Local Sketch

1. Go to project Collaboration
2. Stay in "Local Drawing" mode
3. Use color picker and brush size
4. Download the final sketch as PNG
5. Share the PNG with others

## URLs & Room Sharing

### Solution Board URL Format

```
https://wbo.ophir.dev/?lang=en#impact-platform-main
```

### Project Board URL Format

```
https://wbo.ophir.dev/?lang=en#impact-{projectId}-{timestamp}
```

**Note:** Project board IDs are unique and stored in browser localStorage for consistency within a project.

## Best Practices

### For Effective Collaboration

1. **Clear Communication**

   - Label drawings clearly
   - Use text annotations when possible
   - Organize content spatially

2. **Structured Layouts**

   - Use different areas for different topics
   - Color-code by priority or category
   - Leave space for others' ideas

3. **Documentation**

   - Take screenshots for records
   - Export important diagrams
   - Share screenshots in chat

4. **Time Management**
   - Set clear agenda for whiteboard sessions
   - Time-box brainstorming sessions
   - Summarize outcomes

### For Sharing

1. **Copy the exact URL** (includes the room ID)
2. **Share via**:

   - Email
   - Chat/Messaging
   - QR code (generate from URL)
   - Direct link in project materials

3. **Accessing Shared Boards**
   - Recipients can open link directly
   - No account needed
   - Works on desktop, tablet, mobile

## Troubleshooting

### Whiteboard Not Loading

1. Check internet connection
2. Clear browser cache
3. Try a different browser
4. Ensure JavaScript is enabled
5. Try the "Open Fullscreen" option

### Can't See Others' Drawings

1. Refresh the page
2. Check room ID matches (in URL)
3. Verify everyone is on same board
4. Try reloading the whiteboard

### Lost Drawing

1. Local drawings: Clear cache will erase
2. WBO boards: Persistent unless manually cleared
3. Always screenshot important work
4. Consider exporting for backups

### Sharing Issues

1. Copy the full URL including the room ID
2. Verify the URL includes the # symbol
3. Test the link in incognito mode
4. Ensure no firewall blocking

## Self-Hosting WBO

If you want to host WBO on your own server:

1. **Clone WBO Repository**: https://github.com/lovasoa/whitebophir
2. **Deploy** according to instructions
3. **Update config**:
   ```typescript
   wboServerUrl: "https://your-domain.com";
   ```
4. **Test** by accessing the board

## Future Enhancements

Potential features to add:

- Whiteboard history/versioning
- Permission control (read-only, edit)
- Integration with project files
- Whiteboard snapshots in project history
- Automated saving to project storage
- Video sync during whiteboard sessions
- Shape and template tools

## Support & Resources

- **WBO Official**: https://wbo.ophir.dev/
- **WBO GitHub**: https://github.com/lovasoa/whitebophir
- **Our Whiteboard Component**: `src/components/Whiteboard.tsx`
- **Solution Board Component**: `src/components/SolutionBoard.tsx`

## Security Notes

⚠️ **Important Considerations:**

1. **No Password Protection**: WBO boards accessible via URL

   - Use private URLs only
   - Don't share sensitive information
   - Room IDs are simple (not cryptographically secure)

2. **No User Authentication**: Anyone with the URL can access

   - Consider using URL shorteners with access controls
   - Use for public collaboration or trusted teams only

3. **Data Persistence**: Boards remain until manually cleared
   - Don't rely on auto-deletion
   - Clear sensitive boards manually
   - Archive important boards as images

## Configuration Reference

```typescript
collaboration: {
  // Unique ID for platform-wide solution board
  solutionBoardId: 'impact-platform-main',

  // Enable per-project whiteboards
  enableTeamBoards: true,

  // WBO server URL (can self-host)
  wboServerUrl: 'https://wbo.ophir.dev',

  // Allow sharing via links
  shareableLinks: true,

  // Auto-save interval (milliseconds)
  autoSaveInterval: 30000,
}
```

---

**Last Updated:** December 2025
**Version:** 1.0

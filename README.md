# CoopMart Landing Page

A modern, interactive landing page for CoopMart featuring advanced 3D effects and animations.

## Features

### 🎯 Enhanced 3D Interactions

#### CoopMart Logo 3D
- **Advanced Mouse Parallax**: The logo responds to mouse movement with sophisticated 3D transformations
- **Multi-axis Rotation**: Smooth rotation on X, Y, and Z axes based on cursor position
- **Depth Movement**: The logo moves in 3D space creating a sense of depth
- **Hover Effects**: Scale animation when hovering over the logo area
- **Enhanced Floating Animation**: Subtle floating motion with improved physics

#### QR Code with Point Cloud Morph Effect
- **Particle Dispersion**: The QR code transforms into thousands of particles that disperse when the mouse approaches
- **Interactive Repulsion**: Particles are pushed away from the cursor position
- **Smooth Return**: Particles smoothly return to their original positions when the mouse moves away
- **4-Step Process Display**: Educational text positioned around the QR code showing the payment process:
  1. **Scan QR** - Scan the QR code at the Smart Booth
  2. **Check bill** - The bill instantly appears on the app
  3. **Select payment** - Choose bank, e-wallet, or membership points
  4. **Get e-receipt** - Receive an e-receipt, skip the line, and leave right away

### 🎨 Technical Implementation

#### Point Cloud Morph Effect
- **Vertex Sampling**: Converts 3D model geometry into particle points
- **Dynamic Particle Count**: Automatically generates 2000+ particles for smooth effects
- **GPU-Optimized**: Efficient particle rendering using Three.js PointsMaterial
- **Real-time Interaction**: Mouse position mapped to 3D world coordinates for accurate particle repulsion

#### Mouse Parallax System
- **Multi-dimensional Movement**: Rotation, position, and scale changes based on mouse position
- **Smooth Interpolation**: Uses lerp functions for fluid, natural movement
- **Performance Optimized**: Efficient frame updates with proper cleanup

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## Dependencies

- **Next.js 14** - React framework
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework

## 3D Models

The application uses two main 3D models:
- `coopmart-logo-3d.glb` - The main CoopMart logo with enhanced parallax
- `qr.glb` - QR code model with point cloud morph effect

## Performance Notes

- The point cloud effect is optimized for smooth 60fps performance
- Particle count is automatically adjusted based on device capabilities
- Mouse interactions use efficient event handling with proper cleanup

## Browser Compatibility

- Modern browsers with WebGL support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with WebGL support 
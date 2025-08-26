# 3D Models Directory

Place your 3D model assets here for the Co.op Mart Smart Booth landing page.

## Recommended Structure:

```
models/
├── logo/
│   ├── coopmart-logo-3d.glb
│   └── coopmart-logo-3d.gltf
├── smart-booth/
│   ├── kiosk.glb
│   ├── payment-station.glb
│   └── textures/
├── payment-tech/
│   ├── card-terminal.glb
│   ├── qr-scanner.glb
│   └── smartphone.glb
├── shopping/
│   ├── cart.glb
│   ├── products.glb
│   └── textures/
└── animations/
    ├── payment-flow.glb
    └── scanning.glb
```

## File Formats:
- **GLB/GLTF**: Preferred format for web (better compression, includes textures)
- **FBX**: Alternative format (larger file size)
- **OBJ**: Basic format (requires separate texture files)

## Model Requirements:
- **Polygon Count**: < 50,000 triangles per model
- **File Size**: < 10MB per model
- **Textures**: 1024x1024 or 2048x2048 max
- **Optimization**: Use Draco compression if possible

## Usage in Components:
```typescript
// Example usage with @react-three/drei
import { useGLTF } from '@react-three/drei'

function Model() {
  const { scene } = useGLTF('/assets/models/logo/coopmart-logo-3d.glb')
  
  return (
    <primitive 
      object={scene} 
      scale={[1, 1, 1]} 
      position={[0, 0, 0]} 
    />
  )
}
```

## Integration Steps:
1. Place your 3D models in the appropriate subdirectory
2. Install @react-three/drei: `npm install @react-three/drei`
3. Import and use models in your components
4. Optimize models for web performance 